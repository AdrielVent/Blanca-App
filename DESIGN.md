# Healthcare Career Readiness — visual and interaction rules

## v0.6 — content-first educational reference site (2026-12-22)

The previous version had working HTML but a generic hero and a weak visual focus. Replace that with an original, accessible school-to-career diagram that explains two actual career routes; the map is HTML, not decorative art or an image. An academic masthead, visible text navigation, a compact planning rail, route-specific green and blue, and a resource directory replace the previous template-like home page. Headings use Trebuchet MS with Arial fallback; no downloaded fonts, ornamental badges, giant banners, gradient backgrounds or new frameworks. The palette and layout are design decisions, not approved institutional branding.

Historical source examples (original GitHub revisions, not copied):
- [MDN learning-area school homepage, May 2017, HTML](https://github.com/mdn/learning-area/blob/ecf742752d51454d923b1df6f29475f8077138e7/css/styling-text/typesetting-a-homepage-finished/index.html) and [CSS](https://github.com/mdn/learning-area/blob/ecf742752d51454d923b1df6f29475f8077138e7/css/styling-text/typesetting-a-homepage-finished/style.css): useful separation of page structure, navigation and type.
- [U.S. Web Design Standards 1.0, 2017](https://github.com/uswds/uswds/tree/v1.0.0): use a consistent header, plainly named links and accessible native controls.
- [NC State Libraries Jekyll Academic, 2016](https://www.lib.ncsu.edu/projects/jekyll-academic): academic sites benefit from portable, content-oriented static pages.

Developer discussions (community opinions, not empirical tests or proof of authorship):
- [r/webdesign, audience and reference-led design](https://www.reddit.com/r/webdesign/comments/1tab7tz/built_10_websites_for_clients_in_4_months_heres/): choose a student-specific use case before designing.
- [r/UXDesign, generic generated UI visual habits](https://www.reddit.com/r/UXDesign/comments/1tvt03p/aigenerated_ui_proves_people_value_design_but_not/): avoid meaningless decoration and repetitive styling.
- [r/webdesign, critique of soulless websites](https://www.reddit.com/r/webdesign/comments/1vep7h8/i_think_our_website_looks_soulless/): make a genuine explanatory diagram rather than ornamental abstract graphics.

The diagram reuses the already sourced illustrative content, not an approved school degree map. All existing six pages, local selections, language options, source links and redirects remain. No third-party Reddit connector or executable package was installed. Not user-tested, not verified in iPhone Safari, not an official student portal.

## v0.5 — traditional multi-page student resource

Reference direction: 2010–2018 institutional and editorial sites, not a nostalgia parody. Keep genuine HTML documents, text links, native form controls, visible navigation, a restrained school-resource masthead, thin rules, white reading surfaces, Georgia and Arial, and a single forest-green action color. Blue distinguishes the mental health route with text labels; color never stands alone. No gradient, glass, ornamental cards, icons, dashboards full of metrics, artificial progress percentages, advertising, follower counts or copied platform branding.

- Home offers guided exploration and direct browsing, not compulsory signup.
- My plan presents school stage and interest in two reversible steps; the output is a plain suggested next step, not a validated aptitude test. No personal data is requested.
- Pathway routes use semantic ordered lists styled as transit-like tracks; desktop reads left to right and phones top to bottom. Show alternate paths and explicit curriculum uncertainty.
- The career articles retain direct BLS links. Resources are real official links arranged by purpose; no fake opportunities or deadlines.
- The Family page is bilingual, other pages English. All static pages render without JavaScript. Retain the old bookmarks and storage key when JS runs.
- Use native buttons/links, real focus, and clear reset; do not make a decorative element clickable. Do not add a backend to this prototype.
- Maintain six unique page headings, descriptive links, consistent current-page indicators, 320px reflow and a readable desktop measure.

### Mobbin references (inspected 2026-12-22)

These are current web screens, not historical screenshots or templates. Only interaction ideas were used; no assets or code copied.

- [Meetup interest selection](https://mobbin.com/screens/8c0cbd2e-93d3-4931-9bb3-f371179beed7): a focused question and obvious continuation action. Use native choices instead of chips and progress decoration.
- [Skillshare interest selection](https://mobbin.com/screens/fb609585-e968-4931-aafb-9add214ee398): clearly labeled learning interests. Replace photographic tile grid with readable native choices.
- [Kit topic selection](https://mobbin.com/screens/c3a863dc-03ce-480e-bfbe-2fb16c570944): visible forward/back progression. Adapt the sequence, not the visual style.
- [Upwork search and results](https://mobbin.com/screens/a01e24c8-02c2-41ae-b007-8441fb370933): useful distinction between main results and supporting rail; no commercial controls or rankings in this prototype.

Historical design, competitive and academic citations: [RESEARCH.md](RESEARCH.md).

### Previous v0.4 design (retained for historical reference)

## v0.4 — a small, traditional resource website

Treat this as a school-age career resource rather than a dashboard or a marketing landing page. It is not an official school website. The content should determine the layout.

- One warm paper background, charcoal text, a deep green accent, and thin rules. Georgia headings and Arial body text are locally available; no custom font downloads. No decorative icon set, gradient, glass, shadows, badges, illustrations, giant hero artwork, or animation. Use square-edged controls and ordinary underlined links.
- A real masthead and text navigation stay at the top on every viewport; the current route has a visible underline and heavier text. All four links remain visible without menus, bottom tabs or a fixed sidebar.
- Home leads with both career names and their plain-language descriptions, followed by one exploration action. Family/event and saved question sit in a complementary column, which follows the career content on narrow screens. No decorative section numbers.
- Careers uses two distinct articles with identical subheadings, adjacent on large screens and in reading order on small screens. Preserve each original BLS link. The question form uses native radio buttons and a single submit control.
- Family uses a clear language switch and a native details disclosure. Saved has an honest empty state and a real remove action. Preserve language, source links, prototype disclaimers, hash routes, browser storage key, and reset behavior.
- Keep layout and content in understandable HTML, CSS and vanilla JavaScript; no added runtime libraries or build step. The HTML document itself contains a useful no-JavaScript career-source fallback. Interactive views still require JavaScript.
- No backend, tracking, student records, real registrations, account roles or mentor messaging. No private reference materials in the public repository. No fake institution logo, real-world endorsement, or invented statistics.
- Original illustration direction for later: one student-created illustration per meaningful pathway, explaining a work setting or task; provide text equivalents. No borrowed app art.

### Discussion and design rationale (reviewed December 21, 2026)

Community discussions are qualitative design feedback, not proof of AI authorship. Patterns are adapted independently; no source code or visual assets were copied.

| Reference | Date | Applied to this site |
| --- | --- | --- |
| [Hacker News — Web Design in 4 minutes](https://news.ycombinator.com/item?id=12166687) | 2016-07-26 | Lightweight site, deliberate typography, limited JavaScript. |
| [Reddit r/web_design — HTML + CSS only?](https://www.reddit.com/r/web_design/comments/lci2ku/) | 2021-02-04 | Keep plain HTML/CSS and a little JS instead of adopting a framework for a small resource. |
| [Reddit r/webdev — Very simple personal site](https://www.reddit.com/r/webdev/comments/et6lb1/) | 2020-01-24 | Consistent CSS variables and small, maintainable source files. |
| [UX Stack Exchange — Visual navigation on mobile](https://ux.stackexchange.com/questions/75653/design-tips-and-best-practices-for-visual-navigation-on-mobile) | 2015-03-31 | Short text navigation rather than decorative menus and icons. |
| [Reddit r/agency — Homogenous AI-generated websites](https://www.reddit.com/r/agency/comments/1skbxo0/an_entitled_rant_about_homogenous_aigenerated/) | 2026-04-13 | Avoid generic rounded cards, soft shadows and gradient marketing heroes. |
| [Reddit r/webdev — AI Look and Feel](https://www.reddit.com/r/webdev/comments/1yi3b4q/ai_look_and_feel/) | 2026-12-11 | Make hierarchy and layout content-specific instead of just changing colors. |
| [A List Apart — Separation: The Web Designer’s Dilemma](https://alistapart.com/article/separationdilemma/) | 2004-05-14 | Separate semantic content from presentation. |
| [A List Apart — Responsive Web Design](https://alistapart.com/article/responsive-web-design/) | 2010-05-25 | Fluid reading widths and layouts adapted to narrow screens. |
| [GOV.UK — Writing for user interfaces](https://www.gov.uk/service-manual/design/writing-for-user-interfaces) | 2017-10-10 | Direct wording, clear destinations, and understandable interface content. |
| [Adriel’s portfolio design system](https://github.com/AdrielVent/adriel-portfolio/blob/main/DESIGN.md) | Reviewed 2026-12-21 | Restrained editorial hierarchy, ruled content, different layouts for different reading tasks. |

## References

Earlier v0.3 references retained for context; these are references, not copied source or assets:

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

