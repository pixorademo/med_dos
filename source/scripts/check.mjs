/**
 * Browser checks on the built site: `npm run build && npm run check`.
 * Every page in both languages at four widths: errors, broken images, sideways scrolling, headings, small touch
 * targets and an axe accessibility scan. Then links and anchors, the menu, the language switch and the inquiry form.
 * Needs a Chromium: `npx playwright install chromium`, or set CHROMIUM_PATH to an installed one.
 * It serves dist/ itself. Use the same BASE_PATH as the build.
 */
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";

if (!existsSync("dist/index.html")) throw new Error("dist/ is missing: run `npm run build` first");
const axePath = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const slugs = ["", "about/", "capabilities/", "business-model/", "partnerships/", "contact/"];
const pages = ["", "en/"].flatMap((lang) => slugs.map((s) => lang + s));
const widths = [390, 768, 1024, 1440];

const server = await preview({ preview: { port: 0, host: "127.0.0.1" }, logLevel: "silent" });
const root = server.resolvedUrls.local[0];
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
            return r.width && r.height < 44 && !stretched;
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
    // evaluate() runs outside the page's Content Security Policy, so axe loads without weakening it.
    await page.evaluate((await import("node:fs")).readFileSync(axePath, "utf8"));
    const { violations } = await page.evaluate(() => window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"] }));
    expect(!violations.length, `${at}: axe: ${violations.map((v) => `${v.id} (${v.nodes[0].target})`).join(", ")}`);
  });
}

async function checkMenu() {
  await open("en/", { width: 390, name: "menu" }, async (page) => {
    const toggle = page.locator('header button[aria-controls="mobile-nav"]');
    const drawer = page.locator("#mobile-nav");
    await toggle.click();
    expect(await drawer.isVisible(), "menu: does not open");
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

async function checkForm() {
  await open("en/capabilities/", { name: "form" }, async (page) => {
    await page.locator("#next a").click();
    const topic = (v) => page.locator(`input[name="topic"][value="${v}"]`);
    expect(await topic("partnership").isChecked(), "form: partnership link selects its topic");
    await topic("institutional").check();
    await page.getByRole("button", { name: "Send inquiry" }).click();
    expect((await page.locator('[aria-invalid="true"]').count()) === 3, "form: three required fields");
    expect(await page.locator("#inquiry-name").evaluate((e) => e === document.activeElement), "form: focus goes to the first error");
    await page.fill("#inquiry-name", "Test");
    await page.fill("#inquiry-email", "wrong");
    await page.fill("#inquiry-message", "Hello");
    await page.keyboard.press("Tab");
    await page.getByRole("button", { name: "Send inquiry" }).click();
    expect((await page.locator("#inquiry-email-error").count()) === 1, "form: rejects a malformed email");
    await page.locator('header a[hreflang="ar"]').click();
    await page.waitForURL((u) => !u.pathname.includes("/en/"));
    expect((await topic("institutional").isChecked()) && (await page.inputValue("#inquiry-message")) === "Hello", "form: keeps its values across a language switch");
    await page.fill("#inquiry-email", "a@example.com");
    // Any POST is answered here, so nothing leaves the machine even when the build has a contact endpoint.
    await page.route("**/*", (r) => (r.request().method() === "POST" ? r.fulfill({ status: 500 }) : r.continue()));
    await page.locator("#inquiry-form button").click();
    const status = page.locator('#inquiry-form [role="status"] p');
    await status.waitFor();
    expect((await page.inputValue("#inquiry-message")) === "Hello", "form: a message that was not sent is kept");
  });
}

async function checkNoScript() {
  await open("en/", { name: "without JavaScript", javaScriptEnabled: false }, async (page) => {
    expect(await page.getByRole("heading", { level: 1 }).isVisible(), "without JavaScript: the page is readable");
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
  const jobs = [...pages.flatMap((p) => widths.map((w) => () => checkPage(p, w))), checkMenu, checkForm, checkNoScript];
  await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await jobs.shift()(); }));
  await checkLinks();
} finally {
  await browser.close();
  await server.close();
}
failures.forEach((f) => console.error(`✗ ${f}`));
console.log(`${passed} checks passed, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
