# Healthcare Career Readiness — v0.6

A fictional review prototype, not an official Hofstra or NYC Public Schools portal. It explores a student-friendly behavioral and mental health career resource based on the project coordinator's feedback.

## Use the demo

- **Home:** follow an original two-route career map, choose guided exploration or browse independently; access planning and official career resources.
- **Careers:** compare two sourced career profiles and save a career or question.
- **Pathways:** follow illustrative education/training routes. Save a pathway for later. The routes do not prescribe courses, degree credit, admissions or licensure.
- **Resources:** curated official career and college information and a glossary.
- **Family:** choose English or Spanish, read sample event details and a conversation prompt.
- **My plan:** a two-question fictional profile (grade/stage and interest) produces a transparent suggested next step. Edit the choices or remove saved careers/questions.

All six are actual HTML documents with real hyperlinks and directly loadable URLs. The four original hash bookmarks redirect to the appropriate page when JavaScript is available. Static pages and sources are readable without JavaScript; saving and language switching require it. No accounts, backend, registration, analytics, tracking, student records, private text fields or external scripts. The demo keeps only allowlisted selections under the existing browser storage key `healthcare-career-readiness:v1`. Clear demo data removes that key. Browser data is not secure or shared across devices.

## Run locally

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/docs/>. Edit individual page HTML for content and navigation. The shared stylesheet is `docs/styles.css`. Browser-only state, onboarding, language switching and legacy redirects are in `docs/app.js`; bilingual event copy and preset questions are in `docs/content.js`. The current career profiles are written directly into `docs/careers.html`.

## Test

```sh
node tests/demo-smoke.cjs
```

For optional Chromium browser tests, serve the repository and have Playwright available to Node in a development environment (not a site dependency). Run `node tests/browser-smoke.cjs`. Set `DEMO_URL` to an alternate static site URL, `CHROMIUM_EXECUTABLE` for a custom Chromium binary, and optionally `SCREENSHOT_DIR` to an existing directory. Check on actual iPhone Safari and with keyboard/screen reader accommodations before institutional review.

## Deployment

GitHub Pages remains the existing production demo host: `main`, `/docs`, no build step. [Open the demo](https://adrielvent.github.io/Blanca-App/). The optional root `vercel.json` describes an equivalent no-build static deployment, not an active Vercel project. Do not connect unrelated databases or create real student accounts. See [RESEARCH.md](RESEARCH.md) for infrastructure and student privacy review conditions.

## Research and review

- [DESIGN.md](DESIGN.md): current visual direction, inspected Mobbin references, historic references and implementation rules.
- [RESEARCH.md](RESEARCH.md): primary-source competitive, academic, technical and privacy research.
- [SOURCES.md](SOURCES.md): content sources.

Next steps require project coordinator review: validate partner-specific degree maps and salary data, test with appropriate institutional approval, establish the exact audience, and agree on any school-portal integration. Scholarship eligibility, career portfolio uploads, real mentorship, events and accounts are not implemented or confirmed.
