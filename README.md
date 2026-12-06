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

## Run locally

```powershell
npm run build
node site-host/server.mjs
```

Then open `http://localhost:8080/` (or `http://<computer-name>.local:8080/`
from another device on the same Wi-Fi). On Windows you can also run
`site-host/Start Self Learning Sites.bat`.

## Host on the web (Hostinger)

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
