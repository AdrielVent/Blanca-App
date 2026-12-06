# Healthcare Career Readiness v0.1

A fictional public demo for Blanca’s review. Students can compare two behavioral health careers and save one preset question for a sample career event. Caregivers can read the sample event details and a conversation prompt in English or Spanish. The two student views use English.

The demo has no accounts, registration, submissions, tracking, backend, or student records. The only persisted values are the preset question ID and caregiver language in the browser storage key `healthcare-career-readiness:v1`. Clear demo data resets both and removes that key. When storage is unavailable, changes last until reload or close.

Future scope includes grade 9–12 roadmaps, portfolios, scholarships, calendars, official degree maps, real RSVPs, installs, and account permissions.

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/docs/>. Direct links use `#/student`, `#/careers`, and `#/family`.

## Maintain the demo

- Edit bilingual copy, careers, preset questions, and sample event details in [docs/content.js](docs/content.js).
- Edit colors and shared spacing in the CSS custom properties at the top of [docs/styles.css](docs/styles.css).
- Update navigation, rendering, and storage behavior in [docs/app.js](docs/app.js).
- Review facts against [SOURCES.md](SOURCES.md) when changing career copy. Keep private reference materials outside the repository.

## Publish after review

1. Commit and push the reviewed files to the intended branch of `AdrielVent/Blanca-App`. Its GitHub default branch setting is `main`. Use the branch that actually contains the reviewed files.
2. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose that branch and **/docs**, then select **Save**.
4. Open the actual site URL shown in Pages after deployment succeeds.

On the published site, directly open and reload all three routes. Check that the stylesheet and scripts load without errors. Save a question, reload Student Home, remove it, and reload again. Verify both caregiver languages and the event disclosure. Check keyboard focus, 200% zoom, and a 320 CSS px viewport.

To roll back a bad update, revert its commit on the publishing branch and push the revert. After Pages rebuilds, repeat the smoke checks. To take a first release offline, unpublish it from Pages settings.
