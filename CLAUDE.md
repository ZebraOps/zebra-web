# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Requires Node.js 18+.

```bash
npm install       # first run (node_modules is not committed)
npm run dev       # Vite dev server on 0.0.0.0:5173
npm run build     # production build to dist/
npm run preview   # serve the built dist/ on 0.0.0.0
```

There are no test or lint scripts, and no test framework or linter is installed — do not invent commands for them. `vite.config.js` wires `@vitejs/plugin-react`, so dev runs with Fast Refresh; ports are 5173 (dev) and 4173 (preview), both bound to 0.0.0.0.

## Architecture

Static marketing site for ZebraOps (an AI-ops product) with three independent HTML entries: home, brand story, and system docs. No backend, no data fetching, no router, no state management library.

- `src/main.jsx` (≈260 lines) — home-page UI: `App` plus local components (`ZebraMark`, `Logo`, `SectionLabel`, `DashboardMock`); renders directly via `createRoot`, no separate `App.jsx`. Home has five sections: `#hero`, `#capabilities`, `#how` (AI console + four-stage flow + environment tags), `#opensource` (with `#services` inside), `#contact`. `DashboardMock` is defined but never rendered, and most `dash-*` classes have no styles.
- `src/style.css` — home-page global stylesheet; each section is one long minified rule line. No CSS modules, no Tailwind, no preprocessor. Keep edits in the same compact one-line-per-section format.
- `docs.html` + `src/docs.jsx` — 独立的系统文档页（15 章，中英双语；英文内容在 `src/docs-en.jsx`，共用小组件在 `src/doc-ui.jsx`），样式在 `src/docs.css`；页头中/EN 切换会同步更新 `<title>` 与 `<html lang>`。
- `brand.html` + `src/brand.jsx`（样式 `src/brand.css`）— 独立的品牌故事页，复用 `style.css` 的 `section.brand` 版式与 token；顶部导航「品牌故事」直达。
- 三个入口都配在 `vite.config.js` 的 `rollupOptions.input`，一次 `npm run build` 产出 `dist/index.html`、`dist/docs.html`、`dist/brand.html`。
- `index.html` — root shell, loads Google Fonts (DM Sans, DM Mono, Noto Sans SC) a second time via a `<link>` that duplicates the `@import` at the top of `style.css`.

### Bilingual copy is the content layer

All text lives in the `copy` object in `src/copy.jsx`, with parallel `zh` and `en` keys; both the home and brand pages import it and each holds its own `lang` state. There is no i18n library and no locale files. Editing page content means editing both `copy.zh` and `copy.en`.

Two non-obvious conventions:

- Several copy entries are **positional array tuples**, not named objects, and are destructured by index in JSX. Adding or reordering an element breaks rendering:
  - `features`: `[number, title, description, altLangTitle, altLangDescription, IconComponent]` — note strings 4–5 are the *other* language, selected with a `lang === "zh"` ternary.
  - `stages`: `[number, englishLabel, title, description, IconComponent]`
  - `useCases`: `[title, description, IconComponent]`
  - `metrics`: `[title, subtitle]`
- `copy.en.features` stores its alternative-language text in the opposite slots from `copy.zh.features`, matching the ternary above.

Navigation is one shared component (`src/site-header.jsx`) used by all three entries; it switches between in-page scrolling (home mode) and `/#…` links (subpages), highlights the active page, and owns the mobile drawer. Home anchors are `hero`, `capabilities`, `how`, `opensource`, `services`, `contact` — reordering sections requires updating the shared nav.

### Design system

Black-and-white editorial/technical aesthetic with a safety-orange accent, driven by classes rather than components: `dark-section` (brand Obsidian `#08090B`), `section-light`, `section-gray`, plus `.page-width` for consistent gutters. Tokens (`--ink`, `--surface`, `--night`, `--muted`, `--accent`, hairline tokens, `--mono`) are CSS custom properties on `:root`. Icons come from `lucide-react`; typographic "labels" are DM Mono uppercase small-caps. Fonts are referenced by name in CSS rules, not remapped to variables.

Responsive breakpoints are hard-coded at `max-width: 900px`, `700px`, and `380px` at the end of the stylesheet; the 700px block carries most of the mobile layout.

### Brand assets

`logo/` is the untouched brand kit: originals, app icons, favicons, and the usage rules in `logo/README-品牌规范.md` (brand colors, clear space, background rules). The site does not load those files directly; it uses cropped, web-sized derivatives in `public/brand/`:

| Asset | Use |
| --- | --- |
| `logo-on-dark.png` | Horizontal wordmark in solid white — every lockup placed on a dark background (header, dark sections) |
| `logo-on-light.png` | Horizontal wordmark, metallic/black — light backgrounds (footer) |
| `symbol-on-dark.png` | Solid white Z monogram — small marks on dark backgrounds (hero `core-center`, console avatar, closing watermark) |
| `symbol.png` | Metallic Z monogram — decorative/large use only; its dark body disappears at small sizes and on dark backgrounds |

Non-negotiable brand rules: never place the metallic wordmark on pure black (`#08090B`) — contrast fails, use the reversed white version; never stretch, rotate, skew, or recolor a lockup; keep clear space of at least 0.25× the logo height. `.zebra-mark` is a plain `<img>` now, so size it by `width` with `height:auto` to preserve the aspect ratio.

The files in `logo/svg/` are PNG artwork embedded in SVG containers, **not** path-level vectors — they do not scale losslessly, so don't reach for them expecting crisp vector output. The original PNGs are 1593×751 with large empty margins (actual artwork ≈ 1489×270); re-derive any new web asset by cropping to the alpha bounding box, as the `public/brand/` files were. The favicons in `public/` (`favicon.ico`, `favicon.svg`, `favicon-32/256.png`, `apple-touch-icon.png`) are generated from the white `symbol-on-dark.png` on a safety-orange `#f97316` rounded plate — the browser tab uses the brand's accent color (orange plate + white Z).

### Screenshots (currently unreferenced)

`public/shots/{tasks,projects,users}.jpg` are real admin-console screenshots (dev/demo data) kept as a backup set. The current pages do not reference them (the old `#screens` section was removed); if reused, keep them 2400px wide, ~16:10 and clearly labeled as real demo screens. The gateway-log page was deliberately excluded (31.53% error rate, internal API paths).

### Demo-only UI

The AI Operations Console section is a static mockup — hardcoded numbers, an inline SVG chart with fabricated curves, and a canned AI response with a fixed 94% confidence. There is no API, telemetry, or agent behind them. If you change them, keep them clearly illustrative; do not present them as live data.

The contact target is `iamnumachen@gmail.com` in `main.jsx` (closing CTA + footer). It appears in `copy`-independent JSX, so a global replace is the correct edit.
