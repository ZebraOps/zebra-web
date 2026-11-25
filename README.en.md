# ZebraWeb — ZebraOps website and system documentation

English | [中文](./README.md)

**Part of [ZebraOps](https://github.com/ZebraOps/zebraops).**

ZebraWeb is the public face of ZebraOps, an AI-native intelligent operations platform: a single-page marketing site plus a separate system-documentation page. It is a standalone static site — no backend, no data fetching, no router.

> Distinctive Clarity, Masterful Operations.

## 🛠️ Stack

| Piece | Choice |
|---|---|
| UI | React 18.3, hand-written components |
| Build | Vite 6 with `@vitejs/plugin-react` (Fast Refresh) |
| Icons | `lucide-react` |
| Styling | Plain CSS with custom properties: one global stylesheet, no Tailwind or CSS-in-JS |
| Routing | None — in-page anchors only; docs is a second HTML entry |

`vite.config.js` declares two Rollup inputs, so a single build produces `dist/index.html` and `dist/docs.html`.

## 🚀 Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # emits dist/
npm run preview    # serves the build on http://localhost:4173
```

Both dev and preview bind `0.0.0.0`; `server.allowedHosts` permits `*.zops.org.cn` and `*.trycloudflare.com` so the site can be reached through a tunnel. There are no test or lint scripts in this repository.

## 🧩 Pages

| Page | Source | Content |
|---|---|---|
| Home | `index.html` → `src/main.jsx` | Positioning, capability cards, real console screenshots, architecture, solutions, contact |
| System docs | `docs.html` → `src/docs.jsx` | 14 chapters, from architecture and permissions to the demo stack and known limits |

Home sections, by anchor: `#hero`, `#capabilities`, `#screens`, `#about` (AI), `#architecture` (collect → understand → decide → act), `#solutions`, `#brand`, `#contact`.

The docs page covers: what this is, architecture and services, identity and permissions, the write-operation loop, the AI tool surface, knowledge base and retrieval, **07 alerting and response**, release and infrastructure, audit and replay, the one-command demo stack, deployment, the design system, the repository map and known boundaries.

## 🎨 Design constraints

The site uses exactly four colors:

| Token | Value | Use |
|---|---|---|
| Black | `#0A0A0A` | Primary visual weight, headers, dark sections |
| White | `#FFFFFF` | Content surfaces, space, minimalism |
| Gray | `#777777` | Secondary text, hierarchy, interface detail |
| Dark gray | `#202020` | Product panels, data surfaces, cards |

Black and white carry the contrast; gray and dark gray only add depth. No accent hue, gradient palette or illustration color is introduced.

Logo rules: the metallic wordmark (`logo-on-light.png`) must never sit on a near-black background — contrast fails; use the reversed white version (`logo-on-dark.png`) there. The white monogram (`symbol-on-dark.png`) is for small marks on dark surfaces. Never stretch, rotate, skew or recolor a lockup, and keep clear space of at least 0.25× its height. Brand originals and rules live in `logo/`; the site loads cropped derivatives from `public/brand/`.

Copy is not in locale files: all strings live in the `copy.zh` / `copy.en` objects at the top of `src/main.jsx` and must be edited in pairs. Several entries are positional array tuples, so reordering an element breaks rendering.

## 📸 Screenshots

`public/shots/*.jpg` are real screenshots of a running ZebraOps console — release tasks, project management and user permissions — taken against demo data (`example.com` addresses, sample projects), with no internal hosts, tokens or customer data. Replace them with 2400 px-wide, roughly 16:10 images of the same names.

## 🌐 Deployment

`dist/` is plain static output; any static server, Nginx or CDN can host it. Because navigation is anchor-based and there is no client-side router, no history-fallback rule is needed.

The public instance is `web.zops.org.cn`: Cloudflare Tunnel to port 5173, behind Cloudflare Access.

## 📌 Known limitations

- **The docs page is static**: it describes the platform, it does not query it. Numbers that change often (tool counts, rule counts) are dated in the text.
- **Deployment is behind Cloudflare Access** — there is no public, unauthenticated entry point.
- **Bilingual coverage is partial**: the marketing and docs pages are bilingual, but section anchors and a few diagram captions are Chinese-only.

## 📄 License

Apache License 2.0. See [`LICENSE`](LICENSE); attribution notices are in [`NOTICE`](NOTICE).

---

Part of [ZebraOps](https://github.com/ZebraOps/zebraops).

## 🔗 Related Repositories

The platform is split across repos in the private `zebra-ops` GitLab group; see [`../zebra-ops`](../zebra-ops) for the full map. This repo is the marketing site and holds no business logic.
