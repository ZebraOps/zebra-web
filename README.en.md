# ZebraWeb — ZebraOps website and system documentation

English | [中文](./README.md)

ZebraWeb is the public face of ZebraOps, an AI-native intelligent operations platform: a static
multi-page bilingual site with four standalone Rollup HTML entries (`index.html`, `docs.html`,
`brand.html`, `services.html`). It has no backend, no runtime data fetching, and no client-side
router, and is open-sourced under Apache-2.0 at `https://github.com/ZebraOps/zebra-web`.

> Distinctive Clarity, Masterful Operations.

<!-- zebra-platform-map: identical in all 11 repos; change one, change them all -->
> **ZebraOps platform map (11 public repos, Apache-2.0).** Website <https://zops.org.cn> · Docs <https://zops.org.cn/docs> · One-command full demo: [zebraops](https://github.com/ZebraOps/zebraops) (source: [ZebraDemo](https://github.com/ZebraOps/zebra-demo))

| Repo / Service | Responsibility | Port |
| --- | --- | --- |
| [ZebraGateway](https://github.com/ZebraOps/zebra-gateway) | Single entry: JWT auth, dynamic routes, allowlist, access log | 4121 |
| [ZebraRBAC](https://github.com/ZebraOps/zebra-rbac) | Users, departments, roles, permission points, menu tree | 4122 |
| [ZebraCICD](https://github.com/ZebraOps/zebra-cicd) | Applications, builds, releases, K8s clusters and hosts | 4123 |
| [ZebraRAG](https://github.com/ZebraOps/zebra-rag) | Knowledge base, chunking, retrieval, evaluation | 4124 |
| [ZebraAgent](https://github.com/ZebraOps/zebra-agent) | Agent control plane, MCP tool surface, XiaoMa assistant | 4125 / 4126 |
| [ZebraAlert](https://github.com/ZebraOps/zebra-alert) | Alert ingest, normalize, noise control, on-call, incidents | 4127 |
| [ZebraJob](https://github.com/ZebraOps/zebra-job) | Scheduler kernel, multi-step orchestration, approvals, retries | 4128 |
| [ZebraAdmin](https://github.com/ZebraOps/zebra-admin) | Web console (React, the only frontend) | 4120 |
| [**ZebraWeb**](https://github.com/ZebraOps/zebra-web) | Public website & system docs (static multi-page, bilingual) | — |
| [ZebraDemo](https://github.com/ZebraOps/zebra-demo) | One-command demo stack source (13 containers, seed, acceptance) | 8080 (demo) |
| [zebraops](https://github.com/ZebraOps/zebraops) | Project front door, operations & governance docs, synced demo stack | — |

[![ci](https://github.com/ZebraOps/zebra-web/actions/workflows/ci.yml/badge.svg)](https://github.com/ZebraOps/zebra-web/actions/workflows/ci.yml)

## 🛠️ Stack

| Piece | Choice |
|---|---|
| UI | React 18.3, hand-written components |
| Build | Vite 6 with `@vitejs/plugin-react` (Fast Refresh) |
| Icons | `lucide-react` |
| Styling | Plain CSS managed with custom properties on `:root`; one global stylesheet per page, no Tailwind or CSS-in-JS |
| Routing | None — four standalone HTML entries (`index.html`, `docs.html`, `brand.html`, `services.html`) with in-page anchors |
| CI | GitHub Actions (`.github/workflows/ci.yml`): `npm ci && npm run build`, `dist/` artifact integrity check, and auto-deploy to Cloudflare Workers on `push` to `main` when `CLOUDFLARE_API_TOKEN` is set |

All four entries share one header component (`src/site-header.jsx`): identical menu items, mobile drawer, language switch and contact CTA. The language choice persists in `localStorage` (`zebra-lang`) and applies to every page; the English docs bundle is loaded on demand. `vite.config.js` declares four Rollup HTML inputs, so a single build produces `dist/index.html`, `dist/docs.html`, `dist/brand.html` and `dist/services.html` — standalone static HTML entries rather than client-side SPA routes.

## 🚀 Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173 (bound to 0.0.0.0)
npm run build      # emits dist/
npm run preview    # serves the build on http://localhost:4173
```

Both dev and preview bind `0.0.0.0`; `server.allowedHosts` permits `*.zops.org.cn` and `*.trycloudflare.com`
for local preview tunnels. On Windows, `serve-local.cmd` hosts `dist/` with Python's static
server (http://127.0.0.1:5180 by default). There are no test or lint scripts.

## 🧩 Pages

| Page | Source | Content |
|---|---|---|
| Home | `index.html` → `src/main.jsx` | Positioning, full service architecture diagram and measured numbers, capability index, real UI screenshots, how it works, open source & services, contact (~6 screens) |
| Brand story | `brand.html` → `src/brand.jsx` | Twelve years on the front line, the name, mission / vision / value proposition, values and beliefs |
| System docs | `docs.html` → `src/docs.jsx` | 15 chapters with a Chinese/English toggle, from architecture and permissions to the demo stack and known limits |
| Services | `services.html` → `src/services.jsx` | Open Core commercial support and professional SRE / AI-ops consulting catalog |

Home sections, by anchor: `#hero` (service architecture diagram + measured numbers), `#capabilities` (index list), `#screens` (real admin screenshots), `#how` (AI copy + collect → understand → decide → act + environments), `#opensource`, `#contact`. The brand story (`/brand.html`) and commercial support catalog (`/services.html`) live on their own pages, linked from the top nav.

The docs page covers: overview, architecture and services, identity and permissions, the write-operation loop,
the AI tool surface, knowledge base and retrieval, alerting and response, release and infrastructure, audit and
replay, the one-command demo stack, deployment, the design system, the repository map and known boundaries,
plus related docs and how to get involved.

## 🎨 Design system

The palette is a tinted black / white / gray base with **safety orange `#F97316`** used only as an accent:
AI labels, metric arrows, the active chapter in the docs nav, and the favicon. Colors live as CSS custom
properties on `:root`; borders are translucent hairlines rather than solid gray. Type is DM Sans / DM Mono /
Noto Sans SC.

| Token | Value | Use |
|---|---|---|
| `--ink` | `#141311` | Body text, text on light surfaces |
| `--surface` | `#FDFDFB` | Light surfaces (tinted white, never pure `#FFF`) |
| `--night` | `#08090B` | Dark-section backgrounds (brand near-black) |
| `--muted` | `#7C7C77` | Secondary text, hierarchy |
| `--accent` | `#F97316` | Safety-orange accent |

Logo rules: the metallic wordmark (`logo-on-light.png`, used in the light footer) must never sit on a near-black background — contrast
fails. On dark surfaces, the site header (`src/site-header.jsx` + `src/style.css`) renders `mark-on-dark.png` (safety-orange mask) + `wordmark-on-dark.png` (while `logo-on-dark.png` is also provided as a full reversed lockup), and small badges use `symbol-on-dark.png`. Never stretch, rotate, skew or recolor a lockup, and keep clear space of at
least 0.25× its height. Brand originals and rules live in `logo/`; the site loads cropped derivatives from
`public/brand/`. The favicon is a safety-orange rounded plate with a white Z.

Motion respects `prefers-reduced-motion`: when a user asks for reduced motion, animations and smooth scrolling
are turned off.

Copy is not in external locale JSON files: strings live in `src/copy.jsx` (shared by the home and brand pages), `src/services.jsx`, `src/docs*.jsx`, and inline bilingual labels in `src/site-footer.jsx` / `src/arch.jsx`, and must be edited in Chinese/English pairs. Several entries are positional array tuples, so reordering an element breaks rendering (see `CLAUDE.md`). Contact email: `iamnumachen@gmail.com` (bottom CTA and footer; search globally if changing).

## 🖼️ Assets

`public/brand/` holds the web-sized logo, mark, wordmark, and symbol derivatives; `public/shots/` holds **4** real admin-console
screenshots in JPG + WebP pairs (`dashboard` platform status / `alerts` alert center / `publish` release tasks / `knowledge` knowledge search) rendered in `#screens` with a click-to-zoom lightbox. `logo/`
is the untouched brand kit, including `logo/README-品牌规范.md`.

## 📁 Directory Structure

```text
zebra-web/
├── index.html              # Home entry
├── docs.html               # System documentation entry
├── brand.html              # Brand story entry
├── services.html           # Commercial support & services entry
├── vite.config.js          # Four-entry Rollup build config
├── wrangler.toml           # Cloudflare Workers static assets config
├── serve-local.cmd         # Local Python static server for dist/ on Windows
├── public/
│   ├── brand/              # Web logo / mark / wordmark / symbol derivatives
│   ├── shots/              # 4 real console screenshot pairs (JPG + WebP)
│   ├── 404.html            # Static 404 fallback page
│   ├── robots.txt          # Crawler directives
│   ├── sitemap.xml         # XML sitemap
│   ├── _headers            # Edge response & cache headers
│   ├── apple-touch-icon.png# iOS / Safari touch icon
│   └── favicon*            # Safety-orange plate + white Z (svg / ico / 32 / 256)
├── docs/                   # Brand strategy & design notes (BRAND-STRATEGY / BRAND / DESIGN-legacy)
├── logo/                   # Brand kit originals & guidelines
└── src/
    ├── main.jsx            # Home UI
    ├── arch.jsx            # Hero full-service architecture SVG (inline bilingual labels)
    ├── copy.jsx            # Bilingual copy (shared by home & brand)
    ├── lang.js             # Language state & localStorage (zebra-lang) helper
    ├── site-header.jsx     # Shared top navigation (reused across all 4 pages)
    ├── site-footer.jsx     # Shared footer (inline bilingual labels & contact)
    ├── style.css           # Global styles
    ├── docs.jsx            # Docs shell + 15 Chinese chapters
    ├── docs-en.jsx         # 15 English chapters (loaded on demand)
    ├── doc-ui.jsx          # Shared docs primitives (headings / tables / code / callouts)
    ├── docs.css            # Docs styles
    ├── brand.jsx           # Brand story page
    ├── brand.css           # Brand story styles
    ├── services.jsx        # Technical services & commercial support page
    └── services.css        # Services styles
```

## 🌐 Deployment

`npm run build` emits a plain static bundle in `dist/`. Because navigation is anchor-based and there is no client-side router, no SPA history-fallback rule is needed — all four HTML entries (`index.html`, `docs.html`, `brand.html`, `services.html`) must be directly addressable.

Production runs on **Cloudflare Workers static assets** + custom domains, with three domains bound to the same Worker:

| Domain | Role |
|---|---|
| `zops.org.cn` | Primary apex domain |
| `www.zops.org.cn` | Primary `www` alias |
| `web.zops.org.cn` | Legacy entry retained for link compatibility |

```bash
npm run build
CLOUDFLARE_API_TOKEN=… CLOUDFLARE_ACCOUNT_ID=… npx wrangler deploy
```

In CI (`.github/workflows/ci.yml`), every `push` and `pull_request` runs `npm ci && npm run build` and verifies `dist/` artifact integrity (`index.html`, `docs.html`, `brand.html`, `404.html`, `robots.txt`, `sitemap.xml`, `_headers`); pushes to `main` automatically run `npx --yes wrangler@4 deploy` whenever the `CLOUDFLARE_API_TOKEN` secret is configured (cleanly skipped when unset).

`wrangler.toml` points `[assets]` at `./dist` and binds all three domains via `[[routes]] … custom_domain = true` — Cloudflare provisions DNS records and TLS certificates automatically with no manual CNAME management.

> Why Cloudflare Workers instead of Cloudflare Pages: the CLI no longer targets legacy Pages (prompting migration to Workers deployment), and Workers + `[assets]` serves static bundles on the same edge line with simpler custom-domain binding. Never expose a local Vite dev server to the public internet via a tunnel for production traffic.

## 📌 Known limitations

- **Screenshots are static files** (`public/shots/`): when the console UI changes, screenshots must be recaptured manually — there is no automated screenshot pipeline.
- **The docs page and per-service READMEs are separate texts** maintained in sync by hand: measured counts (routes, tools, verification rules, dated `2026-12`) must be updated together alongside releases.
- **No full-text search index**: searching within the docs relies on the chapter sidebar and browser find (`Ctrl+F`).
- **No third-party analytics**: no GA or tracking scripts are embedded; traffic is observed solely from Cloudflare Workers edge metrics.

## 📄 License

Apache License 2.0. See [`LICENSE`](LICENSE); attribution notices are in [`NOTICE`](NOTICE).

## 🔗 Related repositories

ZebraOps is open-sourced across 11 public repositories under the GitHub [`ZebraOps`](https://github.com/ZebraOps) organization (Apache-2.0); see [`zebraops`](https://github.com/ZebraOps/zebraops) for the full map. This repository holds the public website, brand story, system documentation and services catalog, with no backend business logic.
