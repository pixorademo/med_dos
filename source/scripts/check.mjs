/**
 * Browser checks on the built site: `npm run build && npm run check`.
 * Every page in both languages at four widths: errors, broken images, sideways scrolling, headings, small touch
 * targets and an axe accessibility scan. Then links and anchors, the menu, the language switch, Back, keyboard focus,
 * the not-found page, printing, and the inquiry form (also on a slow connection and without JavaScript).
 * Needs a Chromium: `npx playwright install chromium`, or set CHROMIUM_PATH to an installed one.
 * It serves dist/ itself the way GitHub Pages does: under the build's own BASE_PATH, with 404.html for unknown addresses.
 */
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";

if (!existsSync("dist/index.html")) throw new Error("dist/ is missing: run `npm run build` first");
const axeSource = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const slugs = ["", "about/", "capabilities/", "business-model/", "partnerships/", "contact/"];
const pages = ["", "en/"].flatMap((lang) => slugs.map((s) => lang + s));
const widths = [390, 768, 1024, 1440];

const base = readFileSync("dist/index.html", "utf8").match(/src="(\/(?:[^"]*\/)?)assets\//)[1];
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file = path.startsWith(base) ? join("dist", normalize("/" + path.slice(base.length))) : "";
  if (file && (path.endsWith("/") || path === base)) file = join(file, "index.html");
  const found = extname(file) && existsSync(file);
  if (!found) file = "dist/404.html";
  res.writeHead(found ? 200 : 404, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const root = `http://127.0.0.1:${server.address().port}${base}`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });

const failures = [];
let passed = 0;
const expect = (ok, what) => (ok ? passed++ : failures.push(what));

/** Opens a page in a fresh context and hands it to `run`. A crash in one check does not stop the others. */
async function open(path, { width = 1440, name = path, ...context } = {}, run) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, bypassCSP: false, ...context });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  try {
    await page.goto(root + path, { waitUntil: "networkidle" });
    await run(page, errors);
  } catch (e) {
    failures.push(`${name}: ${e.message.split("\n")[0]}`);
  } finally {
    await ctx.close();
  }
}

/** Accessibility scan of the page as it is now. evaluate() runs outside the page's CSP, so axe loads without weakening it. */
async function scan(page, at) {
  await page.evaluate(axeSource);
  const { violations } = await page.evaluate(() => window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"] }));
  expect(!violations.length, `${at}: axe: ${violations.map((v) => `${v.id} (${v.nodes[0].target})`).join(", ")}`);
}

const focusInside = (page, selector) => page.evaluate((s) => !!document.activeElement?.closest(s), selector);

const links = new Set();
const titles = new Map();

async function checkPage(path, width) {
  const at = `/${path} @${width}`;
  await open(path, { width, name: at }, async (page, errors) => {
    const facts = await page.evaluate(async () => {
      const imgs = [...document.images];
      imgs.forEach((i) => (i.loading = "eager"));
      await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
      const levels = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => +h.tagName[1]);
      return {
        title: document.title,
        lang: document.documentElement.lang,
        dir: document.documentElement.dir,
        overflow: [...document.querySelectorAll("body *")]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            return r.width && !e.closest(".sr-only") && (r.left < -1 || r.right > document.documentElement.clientWidth + 1);
          })
          .map((e) => e.tagName)
          .slice(0, 3),
        broken: imgs.filter((i) => !i.naturalWidth).map((i) => i.src),
        blurry: imgs.filter((i) => i.srcset && i.naturalWidth && i.currentSrc.match(/-(\d+)-/)?.[1] < i.clientWidth).map((i) => i.currentSrc),
        h1: levels.filter((l) => l === 1).length,
        skipped: levels.some((l, i) => i && l > levels[i - 1] + 1),
        small: [...document.querySelectorAll("main a, main button, header a, header button, footer a")]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            const stretched = getComputedStyle(e, "::after").position === "absolute";
            return r.width && (r.height < 44 || r.width < 24) && !stretched;
          })
          .map((e) => e.textContent.trim()),
        links: [...document.querySelectorAll("a[href]")].map((a) => a.href),
      };
    });
    expect(!errors.length, `${at}: console errors: ${errors[0]}`);
    expect(facts.lang === (path.startsWith("en/") ? "en" : "ar") && facts.dir === (facts.lang === "ar" ? "rtl" : "ltr"), `${at}: wrong lang or dir`);
    expect(!facts.overflow.length, `${at}: sticks out sideways: ${facts.overflow}`);
    expect(!facts.broken.length, `${at}: broken images: ${facts.broken}`);
    expect(!facts.blurry.length, `${at}: image file smaller than its box: ${facts.blurry}`);
    expect(facts.h1 === 1 && !facts.skipped, `${at}: heading order`);
    expect(!facts.small.length, `${at}: touch targets under 44px: ${facts.small}`);
    facts.links.forEach((l) => links.add(l));
    titles.set(path, facts.title);
    await scan(page, at);
  });
}

async function checkMenu() {
  await open("en/", { width: 390, name: "menu" }, async (page) => {
    const toggle = page.locator('header button[aria-controls="mobile-nav"]');
    const drawer = page.locator("#mobile-nav");
    await toggle.click();
    expect(await drawer.isVisible(), "menu: does not open");
    await scan(page, "menu open");
    await page.keyboard.press("Escape");
    expect(!(await drawer.isVisible()) && (await toggle.evaluate((e) => e === document.activeElement)), "menu: Escape closes and returns focus");
    await toggle.click();
    await page.mouse.click(200, 850);
    expect(!(await drawer.isVisible()), "menu: a tap outside closes it");
    await toggle.click();
    await drawer.getByRole("link", { name: "About us" }).click();
    await page.waitForURL("**/en/about/");
    expect(!(await drawer.isVisible()), "menu: closes on navigation");
    await page.locator('header a[hreflang="ar"]').click();
    await page.waitForURL((u) => !u.pathname.includes("/en/"));
    // Fails by timing out if the direction never flips.
    await page.waitForFunction(() => document.documentElement.dir === "rtl", null, { timeout: 5000 });
    expect(page.url().endsWith("/about/"), "language switch: stays on the same page");
  });
}

const topicOf = (page) => page.evaluate(() => document.querySelector('input[name="topic"]:checked')?.value ?? "");
const fillForm = async (page) => {
  await page.fill("#inquiry-name", "Test");
  await page.fill("#inquiry-email", "a@example.com");
  await page.fill("#inquiry-message", "Hello");
};

async function checkForm() {
  await open("en/contact/", { name: "form" }, async (page) => {
    const send = page.locator('#inquiry-form button[type="submit"]');
    expect((await topicOf(page)) === "", "form: a direct visitor starts with no topic chosen for them");
    await send.click();
    expect((await page.locator('[aria-invalid="true"]').count()) === 4, "form: four required answers");
    expect(await focusInside(page, 'input[name="topic"]'), "form: focus goes to the first error");
    await scan(page, "form with errors");
    await page.check('input[value="institutional"]');
    await fillForm(page);
    await page.fill("#inquiry-email", "wrong");
    await send.click();
    expect((await page.locator("#inquiry-email-error").count()) === 1, "form: rejects a malformed email");
    await page.locator('header a[hreflang="ar"]').click();
    await page.waitForFunction(() => document.documentElement.dir === "rtl", null, { timeout: 5000 });
    expect((await topicOf(page)) === "institutional" && (await page.inputValue("#inquiry-message")) === "Hello", "form: keeps its values across a language switch");
  });
  for (const [from, link, topic] of [
    ["en/capabilities/", "#next a", "partnership"],
    ["en/capabilities/", "#institutional a", "institutional"],
    ["business-model/", 'section[aria-labelledby="nupco-title"] a', "institutional"],
  ]) {
    await open(from, { name: `topic from ${from}` }, async (page) => {
      await page.locator(link).click({ timeout: 3000 });
      await page.waitForSelector("#inquiry-form");
      expect((await topicOf(page)) === topic, `form: the link on /${from} selects "${topic}"`);
      expect((await page.locator("#inquiry-message-hint").count()) === (topic === "partnership" ? 1 : 0), "form: partnership shows what to include, other topics do not");
    });
  }
}

/** The result must be on screen wherever the button was when it was pressed. */
async function checkFormResult() {
  for (const height of [768, 900]) {
    await open("contact/", { name: "form result", viewport: { width: 1440, height } }, async (page) => {
      // Any POST is answered here, so nothing leaves the machine even when the build has a contact endpoint.
      await page.route("**/*", (r) => (r.request().method() === "POST" ? r.fulfill({ status: 500 }) : r.continue()));
      await page.check('input[value="other"]');
      await fillForm(page);
      const send = page.locator('#inquiry-form button[type="submit"]');
      await send.evaluate((e) => e.scrollIntoView({ block: "end", behavior: "instant" }));
      const box = await send.boundingBox();
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      const status = page.locator('#inquiry-form [role="status"] p');
      await status.waitFor();
      await page.waitForTimeout(700);
      const r = await status.boundingBox();
      expect(r.y >= 0 && r.y + r.height <= height, `form: the result is off screen in a ${height}px window`);
      expect((await page.inputValue("#inquiry-message")) === "Hello", "form: a message that was not sent is kept");
      await scan(page, "form with a result");
    });
  }
}

/** Typing before the script arrives is kept, and the fields can never end up in the address. */
async function checkSlowForm() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  let release;
  const held = new Promise((r) => (release = r));
  await page.route("**/*.js", async (r) => { await held; await r.continue(); });
  try {
    await page.goto(`${root}en/contact/`, { waitUntil: "commit" });
    await page.waitForSelector("#inquiry-message");
    await page.check('input[value="business"]');
    await fillForm(page);
    await page.press("#inquiry-name", "Enter");
    await page.waitForTimeout(300);
    expect(!page.url().includes("?"), "slow form: Enter puts the fields in the address");
    release();
    await page.waitForFunction(() => !document.querySelector('#inquiry-form button[type="submit"]').disabled && sessionStorage.length, null, { timeout: 5000 });
    expect((await page.inputValue("#inquiry-name")) === "Test" && (await page.inputValue("#inquiry-message")) === "Hello" && (await topicOf(page)) === "business", "slow form: text typed before the script loads is lost");
  } catch (e) {
    failures.push(`slow form: ${e.message.split("\n")[0]}`);
  } finally {
    release();
    await ctx.close();
  }
}

async function checkBackAndFocus() {
  for (const width of [390, 1440]) {
    await open("en/", { width, name: `Back @${width}` }, async (page) => {
      const y = () => page.evaluate(() => Math.round(scrollY));
      await page.evaluate(() => scrollTo({ top: 1500, behavior: "instant" }));
      await page.waitForTimeout(200);
      const before = await y();
      const row = await page.locator("#capabilities li a").evaluateAll((as) => {
        const li = as.map((a) => a.closest("li").getBoundingClientRect()).find((r) => r.top > 120 && r.bottom < innerHeight);
        return { x: li.left + li.width / 2, y: li.top + li.height / 2 };
      });
      await page.mouse.click(row.x, row.y);
      await page.waitForURL("**/capabilities/#*");
      await page.waitForTimeout(400);
      const detail = await y();
      await page.goBack();
      await page.waitForSelector("#hero-title");
      await page.waitForTimeout(400);
      expect(Math.abs((await y()) - before) < 5, `Back @${width}: returns to ${await y()}, not ${before}`);
      await page.goForward();
      await page.waitForSelector("#institutional");
      await page.waitForTimeout(400);
      expect(Math.abs((await y()) - detail) < 5, `Forward @${width}: returns to ${await y()}, not ${detail}`);
    });
  }
  await open("en/", { name: "focus" }, async (page) => {
    await page.locator("#hero-title ~ div a").nth(1).press("Enter");
    await page.waitForTimeout(200);
    await page.keyboard.press("Tab");
    expect(await focusInside(page, "#partnerships"), "focus: does not follow an in-page link");
  });
}

async function checkNotFound() {
  for (const [path, lang, home] of [["nope/", "ar", ""], ["en/nope", "en", "en/"]]) {
    await open(path, { name: `404 ${path}` }, async (page) => {
      const seen = await page.evaluate(() => ({ lang: document.documentElement.lang, h1: document.querySelectorAll("h1").length, links: [...document.querySelectorAll("main a")].map((a) => a.href) }));
      expect(seen.lang === lang && seen.h1 === 1 && seen.links.length === 1 && seen.links[0] === root + home, `404: /${path}: ${JSON.stringify(seen)}`);
    });
  }
  // The static page, as seen until the site's script arrives. The script is blocked, not disabled, so axe can still run.
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.route("**/*.js", (r) => r.abort());
  await page.goto(`${root}en/nope`);
  expect((await page.locator("main a").count()) === 2, "static 404: needs a way home in both languages");
  await scan(page, "static 404");
  await ctx.close();
}

async function checkPrint() {
  await open("en/business-model/", { name: "print" }, async (page) => {
    await page.emulateMedia({ media: "print" });
    const pale = await page.evaluate(() =>
      [...document.querySelectorAll("main h1, main h2, main h3, main p, main li, main a")]
        .filter((e) => e.getClientRects().length && /^rgba?\(255, 255, 255/.test(getComputedStyle(e).color))
        .map((e) => e.textContent.trim().slice(0, 30)));
    expect(!pale.length, `print: white text on paper: ${pale}`);
  });
}

async function checkNoScript() {
  await open("en/contact/", { name: "without JavaScript", javaScriptEnabled: false }, async (page) => {
    expect(await page.getByRole("heading", { level: 1 }).isVisible(), "without JavaScript: the page is readable");
    expect(await page.locator('#inquiry-form button[type="submit"]').isDisabled(), "without JavaScript: the form must not look usable");
  });
}

async function checkLinks() {
  const anchors = new Map();
  for (const link of links) {
    const url = new URL(link);
    if (!link.startsWith(root)) {
      failures.push(`link leaves the site: ${link}`);
      continue;
    }
    const file = url.origin + url.pathname;
    if (!anchors.has(file)) {
      const res = await fetch(file);
      const html = await res.text();
      const known = pages.some((p) => root + p === file);
      anchors.set(file, known && res.ok ? new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) : null);
    }
    const ids = anchors.get(file);
    expect(ids && (!url.hash || ids.has(url.hash.slice(1))), `broken link: ${link}`);
  }
  expect(new Set(titles.values()).size === pages.length, "page titles are not unique");
}

try {
  const jobs = [...pages.flatMap((p) => widths.map((w) => () => checkPage(p, w))), checkMenu, checkForm, checkFormResult, checkSlowForm, checkBackAndFocus, checkNotFound, checkPrint, checkNoScript];
  await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await jobs.shift()(); }));
  await checkLinks();
} finally {
  await browser.close();
  server.closeAllConnections();
  server.close();
}
failures.forEach((f) => console.error(`✗ ${f}`));
console.log(`${passed} checks passed, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
