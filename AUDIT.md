# Quality audit, 20 December 2026

## Tested
- Production build and type check; packaged project installed and built from a clean copy.
- 12 pages (six per language) at 1440, 768 and 390px; overflow also at 320, 360, 1024, 1280 and 1920px.
- axe-core accessibility rules (WCAG 2.2 A and AA, best practice) on every page at three widths.
- Console, failed requests and React development warnings.
- Every internal link and anchor, logo link, language switch, mobile menu, keyboard focus.
- Contact form: required fields, invalid email, not connected, and success and failure against a local test server.
- Both translation files for missing entries and stray text in the other language.
- Company facts against the company profile PDF.

Automated browser tests ran in Chromium only. Safari, Firefox, physical devices and screen readers were not tested.

## Found and fixed
| Area | Issue | Fix |
|---|---|---|
| Security | React Router 6 had published advisories, one rated high | Updated to version 7; `npm audit` reports none |
| Runtime | Unknown `/en/` addresses caused React errors | The page is rendered afresh in English |
| Runtime | React warning on an image attribute | Attribute corrected |
| Accessibility | Focus stayed on the old link after a page change | Focus moves to the new page content |
| SEO | No favicon, `robots.txt` or link-preview image | Added, using the unmodified logo |
| SEO | Open Graph data lacked site name, address and image | Added (address and image need `SITE_URL`) |
| SEO | "Not found" page could be indexed | Marked `noindex` |
| Layout | English hero title broke onto four lines on desktop | Text column widened slightly |
| Code | Unused data file and export; Node version not declared | Removed; version declared |

## Checked, no issue
Arabic default, RTL and LTR, overflow, image proportions, heading order, alternative text, form labels, target sizes,
contrast (hero text at least 12.8:1), color tokens, company date, NUPCO timeline, outsourced 3PL warehousing, contact information.

## Open: needs the company or an external service
1. Contact form delivery address (`VITE_CONTACT_ENDPOINT`).
2. Website address (`SITE_URL`).
3. Brand guidelines file. Colors come from the earlier project; fonts and spacing are unconfirmed.
4. Vector logo. The supplied image is cropped through the Arabic letters, and falls below 180px on phones and on scroll.
5. Verified phone, email and address. None are in the profile, so none are shown.
6. Company approval of the Arabic and English text, including "enter or expand in the Saudi market", which came from the brief.
7. Privacy notice, if required, since the form collects personal details.
