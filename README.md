# Healthcare Career Readiness v0.4

A fictional public demo for Blanca’s review. Students can compare two behavioral health careers and save one preset question for a sample career event. Caregivers can read the sample event details and a conversation prompt in English or Spanish. The two student views use English.

The demo has no accounts, registration, submissions, tracking, backend, or student records. The only persisted values are the preset question ID and caregiver language in the browser storage key `healthcare-career-readiness:v1`. Clear demo data resets both and removes that key. When storage is unavailable, changes last until reload or close.

Future scope includes grade 9–12 roadmaps, portfolios, scholarships, calendars, official degree maps, real RSVPs, installs, and account permissions.

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/docs/>. Direct links use `#/student`, `#/careers`, `#/family`, and `#/saved`. The original three route URLs remain unchanged.

## Website redesign (v0.4)

This version replaces the application-style shell with a traditional resource website: a masthead, four visible text links, an editorial reading area, and a modest companion column. The home page previews both actual career profiles. Careers, Family and Saved have their own distinct reading layouts. No framework, external fonts, added dependencies or build step. The HTML document offers links to both BLS profiles even if JavaScript is unavailable; the interactive demo still requires JavaScript.

The four hash routes, original career text, single saved question, browser storage key, clear-data control and bilingual family view remain unchanged. See [DESIGN.md](DESIGN.md#v04--a-small-traditional-resource-website) for sources, forum discussions and design constraints.

## Field guide update (v0.3)

Home now uses an editorial reading layout: one career comparison action, a short ordered guide, then separate event and saved-question sections. The saved question appears only once on Home. Careers uses ruled articles; Family uses a disclosure link and Saved retains the same single-question controls. The original four routes, storage key, language scope, fictional content and no-account model are unchanged. See [DESIGN.md](DESIGN.md) for design rules and review gates.

## Navigation update (v0.2)

Home now presents a small discovery feed; Careers, Family and Saved are direct destinations. The navigation uses labeled bottom tabs on mobile, a sidebar on wider screens, and non-fixed navigation on short viewports. The Saved destination uses the existing single preset question, not a new account or data store. Student views and Saved remain English; Family retains English/Spanish support.

Design references: [YouTube Help — mobile navigation](https://support.google.com/youtube/answer/2398242?co=GENIE.Platform%3DAndroid&hl=en), [YouTube Help — desktop navigation](https://support.google.com/youtube/answer/2398242?co=GENIE.Platform%3DDesktop&hl=en), [W3C — Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), and [W3C — Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum). These are navigation and accessibility references, not clinical sources.

## Maintain the demo

- Edit bilingual copy, careers, preset questions, and sample event details in [docs/content.js](docs/content.js).
- Edit colors and shared spacing in the CSS custom properties at the top of [docs/styles.css](docs/styles.css).
- Update navigation, rendering, and storage behavior in [docs/app.js](docs/app.js).
- Review facts against [SOURCES.md](SOURCES.md) when changing career copy. Keep private reference materials outside the repository.

## Test

```sh
node tests/demo-smoke.cjs
```

For the optional browser smoke test, run the local server above and install Playwright in a separate development environment (not a site runtime dependency). Run `node tests/browser-smoke.cjs` with Playwright available to Node. Set `DEMO_URL` to test another server, `CHROMIUM_EXECUTABLE` for a custom Chromium binary, and optionally `SCREENSHOT_DIR` to an existing directory to capture screenshots. The test exercises 1440, 768, 390 and 320 CSS px, persistence, language, route history and a no-JavaScript fallback. It does not replace manual accessibility or real-device testing.

## Publish after review

1. Commit and push the reviewed files to the intended branch of `AdrielVent/Blanca-App`. Its GitHub default branch setting is `main`. Use the branch that actually contains the reviewed files.
2. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose that branch and **/docs**, then select **Save**.
4. Open the actual site URL shown in Pages after deployment succeeds.

On the published site, directly open and reload all four routes. Check that the stylesheet and scripts load without errors. Save a question, reload Student Home and Saved, remove it from either destination, and reload again. Verify all four navigation links, active indicators, browser back/forward, and the empty Saved state. Verify both caregiver languages and the event disclosure. Check keyboard focus, 200% zoom, and a 320 CSS px viewport.

To roll back a bad update, revert its commit on the publishing branch and push the revert. After Pages rebuilds, repeat the smoke checks. To take a first release offline, unpublish it from Pages settings.

