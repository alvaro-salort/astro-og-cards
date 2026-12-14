<div align="center">

# astro-og-cards

**Zero-browser, 100% offline Open Graph image generator for Astro.**

Turn every Astro page into a crisp `1200×630` social card at build time using [Satori](https://github.com/vercel/satori) and [resvg](https://github.com/thx/resvg-js) — **12 built-in themes**, bundled fonts, zero Chromium, zero network calls.

[![CI](https://github.com/alvaro-salort/astro-og-cards/actions/workflows/ci.yml/badge.svg)](https://github.com/alvaro-salort/astro-og-cards/actions/workflows/ci.yml)
[![Astro](https://img.shields.io/badge/Astro-5%20%7C%206%20%7C%207-FF5D01?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![Themes](https://img.shields.io/badge/Themes-12%20built--in-2563EB?style=flat-square)](#-theme-gallery)
[![Headless Browser](https://img.shields.io/badge/Headless%20Browser-None-16A34A?style=flat-square)](#-why-astro-og-cards)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict%20ESM-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License](https://img.shields.io/github/license/alvaro-salort/astro-og-cards?style=flat-square&color=111111)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/alvaro-salort/astro-og-cards?style=flat-square&color=F59E0B)](https://github.com/alvaro-salort/astro-og-cards/stargazers)

<br />

<table>
  <tr>
    <td width="50%"><img src="docs/themes/aurora-dark.png" alt="Aurora dark theme" /></td>
    <td width="50%"><img src="docs/themes/bento-light.png" alt="Bento light theme" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/themes/blueprint-light.png" alt="Blueprint light theme" /></td>
    <td width="50%"><img src="docs/themes/swiss-light.png" alt="Swiss grid theme" /></td>
  </tr>
</table>

[Quick Start](#-quick-start) · [Theme Gallery](#-theme-gallery) · [Options](#-options) · [How It Works](#-how-it-works) · [Contributing](#-contributing)

</div>

---

## Why `astro-og-cards`?

Most Open Graph image generators force a painful trade-off: spin up a 300 MB headless browser in CI, pay for a hosted screenshot API, or hand-code fragile SVG templates and download fonts over the network during every build.

**`astro-og-cards` skips all of that:**

- **Zero headless browsers** — No Puppeteer, no Playwright, no Chromium, no native Cairo C++ toolchain. Renders JSX-like layout nodes directly to SVG via `satori` and rasterizes fast PNGs with `@resvg/resvg-js`.
- **100% offline & deterministic** — `Inter` and `JetBrains Mono` (`.woff`) ship inside the package. Your builds never fetch external fonts or hit third-party APIs.
- **12 handcrafted themes out of the box** — 7 themes with full Light & Dark mode support, plus 5 bold fixed-palette editorial and product layouts.
- **Zero duplicate frontmatter** — Hooks into `astro:build:done` and reads `<title>`, `og:title`, `description`, `og:description`, `keywords`, and `article:published_time` straight from your built HTML, with optional per-route overrides.
- **Drop-in `<OgHead />` component** — One line in your `<head>` emits complete Open Graph and `summary_large_image` Twitter Card tags pointing at `<site>/og/<route>.png`.
- **Resilient & fast** — Concurrent build-time rendering in milliseconds. If a single route fails, it logs a warning and the rest of your Astro build succeeds.

---

## Quick Start

### 1. Install

```bash
npm install astro-og-cards
```

### 2. Add the integration to `astro.config.mjs`

```js
import { defineConfig } from 'astro/config';
import { astroOgCards } from 'astro-og-cards';

export default defineConfig({
  site: 'https://example.com',
  integrations: [
    astroOgCards({
      theme: 'bento',
      mode: 'dark',
      siteLabel: 'example.com',
    }),
  ],
});
```

### 3. Drop `<OgHead />` into your layout

```astro
---
import OgHead from 'astro-og-cards/component.astro';
const { title, description } = Astro.props;
---
<head>
  <OgHead title={title} description={description} />
</head>
```

Run `astro build` and every page gets a production-ready `1200×630` PNG inside `dist/og/`.

---

## Theme Gallery

### Adaptive Themes (Light & Dark Mode)

These 7 themes respond automatically to `mode: 'light' | 'dark'`.

<table>
  <thead>
    <tr>
      <th width="16%">Theme</th>
      <th width="42%">Light Mode</th>
      <th width="42%">Dark Mode</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>blueprint</code><br /><sub>Dual drafting grid, corner registration marks, CAD schematic</sub></td>
      <td><img src="docs/themes/blueprint-light.png" alt="blueprint light" /></td>
      <td><img src="docs/themes/blueprint-dark.png" alt="blueprint dark" /></td>
    </tr>
    <tr>
      <td><code>bento</code><br /><sub>Modular hero card, gradient feature tile, tactile CTA bar</sub></td>
      <td><img src="docs/themes/bento-light.png" alt="bento light" /></td>
      <td><img src="docs/themes/bento-dark.png" alt="bento dark" /></td>
    </tr>
    <tr>
      <td><code>swiss</code><br /><sub>Asymmetric Swiss grid, vermilion block, stark rules</sub></td>
      <td><img src="docs/themes/swiss-light.png" alt="swiss light" /></td>
      <td><img src="docs/themes/swiss-dark.png" alt="swiss dark" /></td>
    </tr>
    <tr>
      <td><code>aurora</code><br /><sub>Luminous radial aurora mesh, frosted glass frame, gradient hairline</sub></td>
      <td><img src="docs/themes/aurora-light.png" alt="aurora light" /></td>
      <td><img src="docs/themes/aurora-dark.png" alt="aurora dark" /></td>
    </tr>
    <tr>
      <td><code>terminal</code><br /><sub>Monospace console, faint scanlines, shell prompt</sub></td>
      <td><img src="docs/themes/terminal-light.png" alt="terminal light" /></td>
      <td><img src="docs/themes/terminal-dark.png" alt="terminal dark" /></td>
    </tr>
    <tr>
      <td><code>editorial</code><br /><sub>Full-height ink bar, uppercase kicker, publication date</sub></td>
      <td><img src="docs/themes/editorial-light.png" alt="editorial light" /></td>
      <td><img src="docs/themes/editorial-dark.png" alt="editorial dark" /></td>
    </tr>
    <tr>
      <td><code>minimal</code><br /><sub>Centered typography, thin hairline rule, generous whitespace</sub></td>
      <td><img src="docs/themes/minimal-light.png" alt="minimal light" /></td>
      <td><img src="docs/themes/minimal-dark.png" alt="minimal dark" /></td>
    </tr>
  </tbody>
</table>

### Signature Fixed-Palette Themes

These 5 themes come with curated, art-directed colour palettes designed for product launches, newsletters, and marketing pages.

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/themes/headline-light.png" alt="headline theme" /><br />
      <strong><code>headline</code></strong> — Warm paper, ruled masthead, marker highlight
    </td>
    <td width="50%" align="center">
      <img src="docs/themes/spotlight-light.png" alt="spotlight theme" /><br />
      <strong><code>spotlight</code></strong> — Vibrant gradient field with stacked sticker mark
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/themes/glyph-light.png" alt="glyph theme" /><br />
      <strong><code>glyph</code></strong> — Near-black canvas, concentric rings, acid accent dot
    </td>
    <td width="50%" align="center">
      <img src="docs/themes/cta-light.png" alt="cta theme" /><br />
      <strong><code>cta</code></strong> — Deep navy, off-canvas rings, high-visibility lime pill
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img src="docs/themes/device-light.png" alt="device theme" width="50%" /><br />
      <strong><code>device</code></strong> — Pure CSS/div phone frame with embedded bar chart
    </td>
  </tr>
</table>

---

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `theme` | `'terminal' \| 'editorial' \| 'minimal' \| 'spotlight' \| 'glyph' \| 'cta' \| 'device' \| 'headline' \| 'blueprint' \| 'bento' \| 'swiss' \| 'aurora'` | `'minimal'` | Built-in card layout |
| `mode` | `'light' \| 'dark'` | `'light'` | Colour scheme for mode-aware themes |
| `siteLabel` | `string` | – | Corner domain/brand label; also stripped from titles formatted as `Title \| siteLabel` |
| `include` | `string[]` | `['/**']` | Route globs to render (`*` = one segment, `**` = any depth) |
| `exclude` | `string[]` | `['/404', '/404/**']` | Route globs to skip |
| `cards` | `Record<string, Partial<Omit<OgCard, 'route'>>>` | `{}` | Explicit per-route metadata overrides |

### Per-Route Overrides

Metadata is extracted automatically from your built HTML, and you can override any route in `astro.config.mjs`:

```js
astroOgCards({
  theme: 'headline',
  siteLabel: 'astrogcards.dev',
  include: ['/', '/blog/**'],
  exclude: ['/404', '/drafts/**'],
  cards: {
    '/': {
      title: 'Ship the smallest thing',
      highlight: 'that works',
    },
    '/blog/hello-world/': {
      description: 'A Markdown post with custom CTA and tags',
      cta: 'Read in 4 min',
      tags: ['astro', 'satori', 'og-image'],
      date: '2026-12-13',
    },
  },
});
```

**Theme-specific fields:**
- `cta` — displayed by `cta`, `device`, `headline`, `bento`, and `aurora`
- `highlight` — displayed by `headline`
- `date` — displayed by `editorial`, `blueprint`, `bento`, `swiss`, and `aurora`

---

## How It Works

```text
astro build
   └── astro:build:done
         ├── Scans built HTML pages (skips endpoints & excluded routes)
         ├── Extracts title, description, tags & date (+ merges `cards` overrides)
         ├── Renders JSX-like OgNode tree → SVG via Satori (bundled WOFF fonts)
         └── Rasterizes SVG → 1200×630 PNG via @resvg/resvg-js → dist/og/<route>.png
```

### Route-to-File Mapping

| Page Route | Generated Image |
| --- | --- |
| `/` | `dist/og/index.png` |
| `/about/` | `dist/og/about.png` |
| `/blog/my-post/` | `dist/og/blog/my-post.png` |

Stale images from previous builds in `dist/og/` are cleaned automatically before rendering.

> **Note on `astro dev`:** Cards are generated once during `astro build`. In dev mode, `<OgHead />` points to `/og/<route>.png`, which becomes available after running `astro build` (or `astro preview`). Avoid rendering `<OgHead />` on routes skipped by `exclude` (such as `/404`).

---

## Local Development & Playground

```bash
# Install dependencies
npm install

# Build TypeScript and run all 26 unit & integration tests
npm test

# Regenerate all 24 theme preview PNGs in docs/themes/
npm run build && node scripts/themes.mjs

# Build the Astro playground with a chosen theme & mode
OG_THEME=blueprint OG_MODE=dark npm run play:build
```

---

## Contributing

New themes are self-contained pure functions in `src/templates/`! To add one:

1. Create `src/templates/<your-theme>.ts` exporting an `OgTemplate` function (`(card, options) => OgNode`).
2. Add your theme name to `OgTheme` in `src/types.ts` and register it in `src/renderer.ts`.
3. Add it to `test/smoke.test.mjs` and `scripts/themes.mjs`, then run:
   ```bash
   npm test
   node scripts/themes.mjs
   ```
4. Open a pull request with your generated previews!

---

## Requirements

- **Astro** `5.x`, `6.x`, or `7.x`
- **Node.js** `18+` (tested on Node `20` and `22`)

---

## License

[MIT](LICENSE) © Alvaro Salort.

Bundled fonts (`Inter` and `JetBrains Mono`) are licensed under the SIL Open Font License 1.1; full license texts are included in [`fonts/`](fonts/).
