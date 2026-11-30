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

Single-page static marketing site for ZebraOps (an AI-ops product). No backend, no data fetching, no router, no state management library.

- `src/main.jsx` (295 lines) — the entire UI. `App` plus small local components (`ZebraMark`, `Logo`, `SectionLabel`, `DashboardMock`). Entry point renders directly via `createRoot`; there is no separate `App.jsx`. Note `DashboardMock` is defined but never rendered — the hero visual uses `visual-core` — and most of its `dash-*` classes have no styles.
- `src/style.css` (15 lines, but each line is one long minified rule set per section) — one global stylesheet. No CSS modules, no Tailwind, no preprocessor. Keep edits in the same compact one-line-per-section format.
- `docs.html` + `src/docs.jsx` — 独立的系统文档页（13 章），走 Vite 多入口（`vite.config.js` 的 `rollupOptions.input`），样式在 `src/docs.css`；它复用 `style.css` 的字体与四色令牌。改文档内容只需改 `docs.jsx` 里的 JSX 与数据数组，不要动 `main.jsx`。
- `index.html` — root shell, loads Google Fonts (DM Sans, DM Mono, Noto Sans SC) a second time via a `<link>` that duplicates the `@import` at the top of `style.css`.

### Bilingual copy is the content layer

All text lives in the `copy` object at the top of `src/main.jsx`, with parallel `zh` and `en` keys. `App` holds `lang` state and switches between them; there is no i18n library and no locale files. Editing page content means editing both `copy.zh` and `copy.en`.

Two non-obvious conventions:

- Several copy entries are **positional array tuples**, not named objects, and are destructured by index in JSX. Adding or reordering an element breaks rendering:
  - `features`: `[number, title, description, altLangTitle, altLangDescription, IconComponent]` — note strings 4–5 are the *other* language, selected at `main.jsx:229` with a `lang === "zh"` ternary.
  - `stages`: `[number, englishLabel, title, description, IconComponent]`
  - `useCases`: `[title, description, IconComponent]`
  - `metrics`: `[title, subtitle]`
- `copy.en.features` stores its alternative-language text in the opposite slots from `copy.zh.features`, matching the ternary above.

Navigation is in-page anchors only: nav buttons map by index onto `navIds = ["capabilities", "solutions", "architecture", "about"]` and call `scrollIntoView`. Section IDs are spread across the page (`hero`, `capabilities`, `about`, `architecture`, `solutions`, `contact`), and the nav label order is assumed to line up with them — reordering sections requires updating `navIds`.

### Design system

Black-and-white editorial/technical aesthetic, driven by classes rather than components: `dark-section` (brand Obsidian `#08090B`), `section-light`, `section-gray`, plus `.page-width` for consistent gutters. Tokens (`--black`, `--muted`, `--line`, `--mono`) are CSS custom properties on `:root`. Icons come from `lucide-react`; typographic "labels" are DM Mono uppercase small-caps. Fonts are referenced by name in CSS rules, not remapped to variables.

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

The files in `logo/svg/` are PNG artwork embedded in SVG containers, **not** path-level vectors — they do not scale losslessly, so don't reach for them expecting crisp vector output. The original PNGs are 1593×751 with large empty margins (actual artwork ≈ 1489×270); re-derive any new web asset by cropping to the alpha bounding box, as the `public/brand/` files were. The favicons in `public/` (`favicon.ico`, `favicon.svg`, `favicon-32/256.png`, `apple-touch-icon.png`) are generated from the white `symbol-on-dark.png` on a safety-orange `#f97316` rounded plate with a dark (`#0a0a0a`) Z — the browser tab uses the brand's accent color (orange plate + dark Z).

### Real screenshots

`public/shots/{tasks,projects,users}.jpg` are screenshots of the real admin console (dev/demo data), used by the `#screens` section defined near the end of `main.jsx` and in `shots` arrays inside `copy.zh` / `copy.en` as 4-tuples `[title, desc, src, tag]`. Keep them 2400px wide, ~16:10; do not substitute mockups — the section headline explicitly claims these are real screens. The gateway-log page was deliberately excluded (31.53% error rate, internal API paths).

### Demo-only UI

The AI Operations Console section is a static mockup — hardcoded numbers, an inline SVG chart with fabricated curves, and a canned AI response with a fixed 94% confidence. There is no API, telemetry, or agent behind them. If you change them, keep them clearly illustrative; do not present them as live data.

The contact target is `iamnumachen@gmail.com` in `main.jsx` (closing CTA + footer). It appears in `copy`-independent JSX, so a global replace is the correct edit.
