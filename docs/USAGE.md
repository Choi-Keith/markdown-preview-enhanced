# Usage Guide

[中文版](./USAGE.zh-CN.md)

This document covers installation, every way to import the package, the full
API, theming, SSR notes and troubleshooting.

## Table of contents

- [Installation](#installation)
- [Import methods](#import-methods)
  - [ESM (bundler)](#esm-bundler)
  - [UMD via CDN `<script>`](#umd-via-cdn-script)
  - [ESM via CDN (import map)](#esm-via-cdn-import-map)
- [Stylesheets](#stylesheets)
- [API reference](#api-reference)
  - [`<MarkdownPreview>`](#markdownpreview)
  - [`renderMarkdownToHtml`](#rendermarkdowntohtml)
  - [`MarkdownPreviewConfig`](#markdownpreviewconfig)
- [Theming](#theming)
- [Mermaid](#mermaid)
- [Server-side rendering (SSR)](#server-side-rendering-ssr)
- [Security](#security)
- [Differences from the VS Code extension](#differences-from-the-vs-code-extension)
- [Troubleshooting](#troubleshooting)

## Installation

```sh
npm install @caizk/markdown-preview-enhanced
```

`react` (>= 17) is a peer dependency and must be installed in your app.

## Import methods

### ESM (bundler)

The standard way for Vite, webpack, Rollup, Next.js, etc.

```tsx
import { MarkdownPreview } from '@caizk/markdown-preview-enhanced';
import '@caizk/markdown-preview-enhanced/styles.css';
import '@caizk/markdown-preview-enhanced/katex.css';
```

### UMD via CDN `<script>`

No build step. Load React UMD first — the bundle expects `window.React` — then
the package, which registers the global `ReactMarkdownPreviewEnhanced`:

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/@caizk/markdown-preview-enhanced@0.1.0/dist/styles.css"
/>
<link
  rel="stylesheet"
  href="https://unpkg.com/@caizk/markdown-preview-enhanced@0.1.0/dist/katex.min.css"
/>
<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@caizk/markdown-preview-enhanced@0.1.0/dist/index.umd.js"></script>
<script>
  const { MarkdownPreview, renderMarkdownToHtml } =
    window.ReactMarkdownPreviewEnhanced;
</script>
```

jsDelivr works too: replace `https://unpkg.com/` with
`https://cdn.jsdelivr.net/npm/`.

Full page: [`examples/simple/umd.html`](../examples/simple/umd.html).

> Note: the UMD build bundles mermaid and is large (~3.8 MB min). Prefer the
> ESM build in bundler apps — it lazy-loads mermaid on demand.

### ESM via CDN (import map)

Modern browsers can import the package straight from a CDN:

```html
<script type="importmap">
  {
    "imports": {
      "react": "https://esm.sh/react@18",
      "react-dom/client": "https://esm.sh/react-dom@18/client",
      "@caizk/markdown-preview-enhanced": "https://esm.sh/@caizk/markdown-preview-enhanced@0.1.0?external=react"
    }
  }
</script>
<script type="module">
  import { MarkdownPreview } from '@caizk/markdown-preview-enhanced';
</script>
```

Full page: [`examples/simple/esm-cdn.html`](../examples/simple/esm-cdn.html).

## Stylesheets

Two stylesheets are needed for full rendering:

| Import                                       | Content                                          |
| -------------------------------------------- | ------------------------------------------------ |
| `@caizk/markdown-preview-enhanced/styles.css` | Preview themes (light/dark) + Prism token colors |
| `@caizk/markdown-preview-enhanced/katex.css`  | KaTeX stylesheet (fonts ship in the package)     |

From a CDN, use `dist/styles.css` and `dist/katex.min.css` — the font paths in
`katex.min.css` resolve relative to the CSS file, so CDN fonts work out of the
box.

## API reference

### `<MarkdownPreview>`

```tsx
interface MarkdownPreviewProps {
  markdown: string;
  config?: MarkdownPreviewConfig;
  className?: string;
  style?: React.CSSProperties;
}
```

Renders `markdown` into a themed `<div class="rmpe ...">`. Re-renders
efficiently when `markdown` changes (rendering is memoized on
`markdown` + `JSON.stringify(config)`).

### `renderMarkdownToHtml`

```ts
function renderMarkdownToHtml(
  markdown: string,
  config?: MarkdownPreviewConfig,
): string;
```

Pure string → HTML renderer with no DOM dependency — safe in Node.js, SSR and
tests. Mermaid fences become `<pre class="rmpe-mermaid">` placeholders. To
upgrade them to diagrams without React:

```js
import mermaid from 'mermaid';
import { renderMarkdownToHtml } from '@caizk/markdown-preview-enhanced';

container.innerHTML = renderMarkdownToHtml(md);
mermaid.initialize({ startOnLoad: false, theme: 'default' });
await mermaid.run({ nodes: container.querySelectorAll('pre.rmpe-mermaid') });
```

### `MarkdownPreviewConfig`

All fields optional; defaults shown:

```ts
interface MarkdownPreviewConfig {
  /** Preview color theme. Default: 'github-light' */
  previewTheme?: 'github-light' | 'github-dark';

  /** Code token colors; 'auto' follows previewTheme. Default: 'auto' */
  codeBlockTheme?: 'light' | 'dark' | 'auto';

  /** Mermaid theme. Default: 'default' */
  mermaidTheme?: 'default' | 'dark' | 'forest' | 'neutral';

  /** 'KaTeX' renders $...$/$$...$$; 'None' leaves math as text. Default: 'KaTeX' */
  mathRenderingOption?: 'KaTeX' | 'None';

  /** GFM-style single-newline line breaks. Default: true */
  breakOnSingleNewLine?: boolean;

  /** Auto-link bare URLs. Default: true */
  enableLinkify?: boolean;

  /** Smart quotes / typographer. Default: false */
  enableTypographer?: boolean;

  /** :emoji: shortcodes. Default: true */
  enableEmoji?: boolean;

  /** - [x] task lists. Default: true */
  enableTaskLists?: boolean;

  /** [[wiki link]] → <a class="rmpe-wikilink">. Default: true */
  enableWikiLink?: boolean;

  /** YAML front matter: hidden, a table, or a code block. Default: 'none' */
  frontMatterRenderingOption?: 'none' | 'table' | 'code block';

  /** Allow raw HTML in markdown. ⚠ trusted content only. Default: false */
  enableRawHtml?: boolean;
}
```

## Theming

The root element gets these classes:

```
rmpe rmpe-theme-light|rmpe-theme-dark rmpe-code-light|rmpe-code-dark [className]
```

All colors are CSS custom properties scoped to `.rmpe`. Override any of them
from your own stylesheet:

```css
.my-preview {
  --rmpe-bg: #fafafa;
  --rmpe-link: #d73a49;
  --rmpe-pre-bg: #f0f0f0;
}
```

```tsx
<MarkdownPreview className="my-preview" markdown={md} />
```

See `src/styles/preview.css` for the full list of variables
(`--rmpe-fg`, `--rmpe-border`, `--rmpe-token-keyword`, ...).

## Mermaid

````markdown
```mermaid
graph TD; A-->B;
```
````

Mermaid code fences render as diagrams in the browser:

- ESM build: `mermaid` is loaded lazily with a dynamic `import()` the first
  time a diagram appears. Keep `mermaid` installed (it is a regular dependency
  of this package, so your bundler resolves it automatically).
- UMD build: mermaid is bundled in.
- If a diagram fails to parse, the original code block stays visible and the
  error is logged to the console.
- Choose the diagram theme with `config.mermaidTheme`.

## Server-side rendering (SSR)

`renderMarkdownToHtml` is SSR safe (no `window`/`document` access; KaTeX is
rendered to HTML strings server-side). The `<MarkdownPreview>` component only
touches the DOM inside `useEffect`, so it works with Next.js / Remix SSR; the
mermaid upgrade runs on the client after hydration.

## Security

- Raw HTML in markdown is **escaped by default** (`enableRawHtml: false`).
  Only enable it for trusted content — there is no built-in sanitizer. If you
  must render untrusted markdown with raw HTML, sanitize the output with
  [DOMPurify](https://github.com/cure53/DOMPurify) or similar.
- Wiki links render as inert `#/page/{target}` anchors with a `data-target`
  attribute; intercept clicks in your app to implement routing.

## Differences from the VS Code extension

Not included (they require VS Code or Node.js): code chunk execution,
pandoc/prince/ebook/PDF export, image upload helpers, backlinks and graph
view, editor ↔ preview scroll sync, reveal.js presentations, `pandoc` /
`markdown_yo` parsers.

## Troubleshooting

- **Math shows as raw `$...$`** — check `mathRenderingOption` is `'KaTeX'`,
  and that the delimiters are not preceded/followed by whitespace/digits
  (pandoc-style rules; `$5 and $10` is intentionally left as text).
- **Mermaid diagram stays a code block** — open the console; syntax errors in
  the diagram are logged. Also confirm you are on a recent browser (mermaid
  v11 requires ES2020+).
- **KaTeX fonts 404** — make sure you import `katex.css` from this package
  (or `dist/katex.min.css` via CDN); it ships the font files under `dist/fonts/`.
- **UMD: `ReactMarkdownPreviewEnhanced` is undefined** — the React UMD script
  must load before this package's script.
