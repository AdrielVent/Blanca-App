# Design system: healthcare career field guide

This is a fictional review prototype, not an official school portal. It should help a student discover a healthcare role and take one useful next step. The initial student audience is grades 11–12; the current demo includes only two sample careers, a fictional event and one preset question.

## Rules

- Use the existing navy, teal, white, tint and line tokens. No gradients, glass, neon, decorative shadows, icon tiles or AI-generated stock art. Headings use a local serif; body and controls use the system sans. Reserve the accent for action, focus and information grouping.
- Home is a reading guide: one primary action followed by a sample event and a single saved-question section. Do not duplicate the saved state. Do not invent progress scores or a personalized recommendation engine.
- Careers uses titled articles with the same three headings in the same order. Keep the primary source link with each role. Family uses its own bilingual copy and a native details disclosure. Saved has an honest empty state and a real remove action.
- Shared navigation keeps all four URLs and uses text plus familiar icons. The active state has a rule and weight in addition to color. Preserve keyboard focus, 44px targets, short viewport behavior and 320 CSS px reflow.
- Do not add a backend, tracking, student records, real registrations, account roles or mentor messaging to this public demo. Never put private source materials in the public repo. Preserve the existing storage key and reset behavior.
- Original illustration direction for later: one student-drawn illustration per meaningful pathway, explaining a work setting or task; provide text equivalents. No borrowed app art, logos or institutional endorsement.

## References

Historical revisions independently dated before 2022; these are references, not copied source or assets:

- [Tufte CSS, 2018-08-11](https://github.com/edwardtufte/tufte-css/tree/58d3cf8250b4898e57ba563a90391a5f4b1ed500): text-led pages, figures and captions.
- [GOV.UK Frontend, 2021-12-22](https://github.com/alphagov/govuk-frontend/tree/de237af1f61e008be7fecd790bcd8e361b3a6960): restrained public-service controls and plain labels.
- [USWDS, 2021-12-29](https://github.com/uswds/uswds/tree/941870f6417840036c230bc2a1b50952bfd73574): institutional design system and token consistency.
- [Kolibri, 2021-12-29](https://github.com/learningequality/kolibri/tree/ae2733c8ba91bc7be22b67134381448294745dce): educational software reference.
- [Portfolio design system](https://github.com/AdrielVent/adriel-portfolio/blob/main/DESIGN.md): editorial typography and separate layouts for distinct content.
- [Vnua Connect](https://github.com/AdrielVent/Vnua-Connect/blob/main/README.md): original visual direction, accessibility and explicit next steps.

Mobbin returned candidate education dashboard screens but the preview images could not be inspected in the coding environment. No specific visual claim or copied screen is used here.

## Review checklist before merging

1. Open and reload each route; verify navigation and browser back/forward.
2. Save each preset question, verify Home displays it once, verify Saved, remove from Home and Saved, verify reload and reset.
3. Switch Family English/Spanish, open details, switch language while open, reload and reset.
4. Test no storage, corrupt storage, keyboard-only, focus, 320px width, 200% zoom, short landscape viewport and no horizontal overflow. Test real iPhone Safari and desktop.
5. Confirm content with the project coordinator before adding institutional degree maps, real scholarships, pathways, events or mentor features. Student testing requires appropriate institutional approval.

No real-user testing or institutional approval is claimed.
