# ZebraWeb — ZebraOps website and system documentation

English | [中文](./README.md)

ZebraWeb is the public face of ZebraOps, an AI-native intelligent operations platform: a single-page
bilingual marketing site plus a separate system-documentation page. It is a standalone static site —
no backend, no data fetching, no client-side router — and lives in its own repository,
`gitlab.com/zebra-ops/zebra-web`, inside the private `zebra-ops` GitLab group.

> Distinctive Clarity, Masterful Operations.

<!-- zebra-platform-map: identical in all 10 repos; change one, change them all -->
> **One service of the ZebraOps platform.** Website <https://web.zops.org.cn> · Docs <https://web.zops.org.cn/docs.html> · One-command full demo: [ZebraDemo](https://gitlab.com/zebra-ops/zebraops)

| Service | Responsibility | Port |
| --- | --- | --- |
| [ZebraGateway](https://gitlab.com/zebra-ops/zebra-gateway) | Single entry: JWT auth, dynamic routes, allowlist, access log | 4121 |
| [ZebraRBAC](https://gitlab.com/zebra-ops/zebra-rbac) | Users, departments, roles, permission points, menu tree | 4122 |
| [ZebraCICD](https://gitlab.com/zebra-ops/zebra-cicd) | Applications, builds, releases, K8s clusters and hosts | 4123 |
| [ZebraRAG](https://gitlab.com/zebra-ops/zebra-rag) | Knowledge base, chunking, retrieval, evaluation | 4124 |
| [ZebraAgent](https://gitlab.com/zebra-ops/zebra-agent) | Agent, MCP tool surface, XiaoMa assistant | 4125 |
| [ZebraAlert](https://gitlab.com/zebra-ops/zebraalert) | Alert ingest, normalize, noise control, on-call, incidents | 4127 |
| [ZebraJob](https://gitlab.com/zebra-ops/zebrajob) | Scheduler kernel, multi-step orchestration, approvals, retries | 4128 |
| [ZebraAdmin](https://gitlab.com/zebra-ops/zebra-admin) | Web console (React, the only frontend) | 4120 |
| [**ZebraWeb**](https://gitlab.com/zebra-ops/zebraweb) | Website (static single page, bilingual) | 5173 |
| [ZebraDemo](https://gitlab.com/zebra-ops/zebraops) | Demo stack orchestration + project overview | 8080 |

[![ci](https://github.com/ZebraOps/zebra-web/actions/workflows/ci.yml/badge.svg)](https://github.com/ZebraOps/zebra-web/actions/workflows/ci.yml)

## 🛠️ Stack

| Piece | Choice |
|---|---|
| UI | React 18.3, hand-written components |
| Build | Vite 6 with `@vitejs/plugin-react` (Fast Refresh) |
| Icons | `lucide-react` |
| Styling | Plain CSS managed with custom properties on `:root`; one global stylesheet per page, no Tailwind or CSS-in-JS |
| Routing | None — in-page anchors only; the docs page is a second HTML entry |
| CI | GitLab CI on `node:20-alpine`: `npm ci && npm run build` (npmmirror registry) |

All three entries share one header component (`src/site-header.jsx`): identical menu items, mobile drawer, language switch and contact CTA. The language choice persists in `localStorage` (`zebra-lang`) and applies to every page; the English docs bundle is loaded on demand. `vite.config.js` declares three Rollup inputs, so a single build produces `dist/index.html`, `dist/docs.html` and `dist/brand.html`. The docs and brand pages are separate HTML entries, not client-side routes.

## 🚀 Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173 (bound to 0.0.0.0)
npm run build      # emits dist/
npm run preview    # serves the build on http://localhost:4173
```

Both dev and preview bind `0.0.0.0`; `server.allowedHosts` permits `*.zops.org.cn` and `*.trycloudflare.com`
so the site can be reached through a tunnel. On Windows, `serve-local.cmd` hosts `dist/` with Python's static
server (http://127.0.0.1:5180 by default). There are no test or lint scripts.

## 🧩 Pages

| Page | Source | Content |
|---|---|---|
| Home | `index.html` → `src/main.jsx` | Positioning, a real admin screenshot and measured numbers, a capability index, a real-UI section, how it works, open source, contact (~6 screens) |
| Brand story | `brand.html` → `src/brand.jsx` | Twelve years on the front line, the name, mission / vision / value proposition, values and beliefs |
| System docs | `docs.html` → `src/docs.jsx` | 15 chapters with a Chinese/English toggle, from architecture and permissions to the demo stack and known limits |

Home sections, by anchor: `#hero` (real screenshot + measured numbers), `#capabilities` (index list), `#screens` (real admin screenshots), `#how` (AI copy + collect → understand → decide → act + environments), `#opensource`, `#contact`. The brand story lives on its own page, `/brand.html`, linked from the top nav.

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

Logo rules: the metallic wordmark (`logo-on-light.png`) must never sit on a near-black background — contrast
fails; use the reversed white version (`logo-on-dark.png`) there. The white monogram (`symbol-on-dark.png`) is
for small marks on dark surfaces. Never stretch, rotate, skew or recolor a lockup, and keep clear space of at
least 0.25× its height. Brand originals and rules live in `logo/`; the site loads cropped derivatives from
`public/brand/`. The favicon is a safety-orange rounded plate with a white Z.

Motion respects `prefers-reduced-motion`: when a user asks for reduced motion, animations and smooth scrolling
are turned off.

Copy is not in locale files: all strings live in the `copy.zh` / `copy.en` objects in `src/copy.jsx` (shared by the
home and brand pages) and must be edited in pairs. Several entries are positional array tuples, so reordering an element breaks
rendering (see `CLAUDE.md`).

## 🖼️ Assets

`public/brand/` holds the web-sized logo and symbol derivatives; `public/shots/` holds the real admin-console
screenshots used by the hero and the `#screens` section (`tasks-detail.jpg` is a crop of the task table). `logo/`
is the untouched brand kit, including `logo/README-品牌规范.md`.

## 🌐 Deployment

`dist/` is plain static output; any static server, Nginx or CDN can host it. Because navigation is anchor-based
and there is no client-side router, no history-fallback rule is needed — all three HTML entries must simply be
reachable. The public instance is `web.zops.org.cn`: Cloudflare Tunnel to port 5173, behind Cloudflare Access.

## 📌 Known limitations

- **The docs page is static**: it describes the platform, it does not query it. Numbers that change often
  (tool counts, rule counts) are dated in the text.
- **Deployment is behind Cloudflare Access** — there is no public, unauthenticated entry point.
- **Bilingual coverage is partial**: the marketing and docs pages are bilingual, but section anchors and a few
  diagram captions are Chinese-only.

## 📄 License

Apache License 2.0. See [`LICENSE`](LICENSE); attribution notices are in [`NOTICE`](NOTICE).

## 🔗 Related repositories

The platform is split across repositories in the private `zebra-ops` GitLab group; see [`../zebra-ops`](../zebra-ops)
for the full map. This repository is the website, the brand story page and the system documentation page and holds no business logic.
