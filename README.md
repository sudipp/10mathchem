# 10mathchem

Self-learning websites for 10th-grade math and chemistry, built from class
notes and worksheets and served on the home network.

| Folder | What it is |
|--------|------------|
| [chemistry-self-learning](chemistry-self-learning/) | Chemistry site: lessons, periodic table, worksheet help (VSEPR, covalent, Type I–III ionic naming, and the nomenclature flowchart) |
| [math-self-learning](math-self-learning/) | Math site organized by unit (Unit 3: Conic Sections, Unit 4: Polynomial Functions), lessons, videos, homework help |
| [math-videos](math-videos/) | Tooling that renders the narrated lesson videos |
| [site-host](site-host/) | Hub page, root files (`public/`: robots.txt, sitemap.xml, llms.txt, about/contact/terms, .htaccess) and the local Node server on port 8080 |

Source class notes and worksheets in `Chemistry/` and `Math/` are kept locally
only. These folders are ignored by Git and are not included in the remote
repository. Existing local copies are preserved; a fresh clone will not contain
them. The self-learning sites remain tracked.

## Chemistry: Semester 1 final review (Chapters 1–5)

Open `/chemistry/#/review` (the **Final review** button on the chemistry site)
for a detailed, no-time-limit review of the Honors Chemistry semester 1 final, aimed at a 95% score. It is built from
the teacher's own review sheets, worksheets, class notes and reference sheets:
a **Visual** tab per chapter (diagrams, one-line rules and worked pictures, also
on one page as the Visual summary), tagged notes (Must know / Likely / Extra),
worked examples, auto-checked
practice for every chapter, rapid-recall memory cards, a one-page cheat sheet,
two cumulative practice exams, two 40-question mixed-format exams (multiple choice,
true/false, fill in the blank, short answer you self-grade, numerical; the second is
balanced across all five chapters like a semester final), and a
progress dashboard that finds weak topics.
Answers, marks, cards, mistake logs and the study stopwatch save in the current
browser. Printing includes the notes, all practice and an answer key.

Content is plain data in `chemistry-self-learning/src/review/chapters/ch1.js` to
`ch5.js`, built with the helpers in `src/review/build.js` and graded by
`src/review/check.js`. The Visual tab is drawn by `src/review/VisualsA.jsx` and
`VisualsB.jsx` from the plain facts in `src/review/visualData.js`, which
`tools/visuals.test.mjs` checks against the same engines the practice uses. Practice items marked `set: 'A'` or `'B'` form the two
practice exams. Run all guide tests (the answer checker, the content contract
and per-chapter answer-key checks) with
`npm run test:review --prefix chemistry-self-learning`.

For a single-file offline copy, open
`chemistry-self-learning/public/chemistry-mastery-guide.html`.
`npm run build:review --prefix chemistry-self-learning` regenerates it and a
local copy at `Chemistry/chemistry-mastery-guide.html`; the chemistry
production build regenerates it automatically.

## Run locally

```powershell
npm run build
node site-host/server.mjs
```

Then open `http://localhost:8080/` (or `http://<computer-name>.local:8080/`
from another device on the same Wi-Fi). On Windows you can also run
`site-host/Start Self Learning Sites.bat`.

## Host on the web

`npm run build` in the repository root builds both sites and combines them into
one static folder, `dist/`: `index.html` is the hub, plus `chemistry/`, `math/`
and everything in `site-host/public/`. Any static host can serve that folder.

Hostinger Node.js Web App settings:

| Setting | Value |
|---------|-------|
| Framework preset | Vite (or Other) |
| Branch | `main` |
| Node version | 22.x or 24.x |
| Root directory | `./` (repository root) |
| Package manager | npm |
| Build command | `npm run build` |
| Output directory | `dist` |
| Entry file | leave empty |

Every push to `main` redeploys the site.

## Agent-readiness

- `robots.txt` declares the crawl policy, a `Content-Signal` (search=yes,
  ai-input=yes, ai-train=no) and the sitemap.
- `sitemap.xml` lists every page; update it when adding a page.
- `llms.txt` summarises the site for AI agents; update it when lessons change.
- Each root page has an `index.md`, served when an agent sends
  `Accept: text/markdown` (rules in `.htaccess`, mirrored by `server.mjs`).
- Every response has a `Link` header pointing at `/llms.txt`.
- The hub has JSON-LD (Organization, WebSite, WebPage, Course) and registers
  WebMCP tools (`list_lessons`, `open_page`) when the browser supports them.
