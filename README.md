# @caizk/markdown-preview-enhanced

A React markdown preview component with KaTeX math, mermaid diagrams, syntax
highlighting, GFM, emoji, task lists, wiki links and YAML front matter.

> This package is a rewrite of
> [vscode-markdown-preview-enhanced](https://github.com/shd101wyy/vscode-markdown-preview-enhanced)
> as a standalone React component for the web. The original VS Code extension
> and the underlying [crossnote](https://github.com/shd101wyy/crossnote)
> library are by **Yiyi Wang** ([@shd101wyy](https://github.com/shd101wyy)).
> Licensed under the NCSA license, same as the original project.

## Features

- GitHub Flavored Markdown: tables, strikethrough, task lists, autolinks
- Math rendering with KaTeX (`$...$` and `$$...$$`)
- Mermaid diagrams (flowcharts, sequence diagrams, ...) rendered client-side
- Syntax highlighting with Prism (30+ languages, light/dark themes)
- `:emoji:` shortcodes, `[[wiki links]]`, YAML front matter (table/code block)
- Two built-in preview themes: `github-light` and `github-dark`
- ESM, UMD and CDN builds; works with Vite, webpack, Next.js (client), or a
  plain HTML page

## Install

```sh
npm install @caizk/markdown-preview-enhanced
# or
yarn add @caizk/markdown-preview-enhanced
pnpm add @caizk/markdown-preview-enhanced
```

## Quick start (ESM)

```tsx
import { MarkdownPreview } from '@caizk/markdown-preview-enhanced';
import '@caizk/markdown-preview-enhanced/styles.css';
import '@caizk/markdown-preview-enhanced/katex.css'; // KaTeX stylesheet + fonts

export function App() {
  return (
    <MarkdownPreview
      markdown={'# Hello :tada:\n\n$e^{i\\pi} + 1 = 0$'}
      config={{ previewTheme: 'github-light', mermaidTheme: 'default' }}
    />
  );
}
```

## Quick start (UMD via CDN)

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/@caizk/markdown-preview-enhanced@0.1.0/dist/styles.css"
/>
<link
  rel="stylesheet"
  href="https://unpkg.com/@caizk/markdown-preview-enhanced@0.1.0/dist/katex.min.css"
/>
<div id="root"></div>
<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@caizk/markdown-preview-enhanced@0.1.0/dist/index.umd.js"></script>
<script>
  const { MarkdownPreview } = window.ReactMarkdownPreviewEnhanced;
  ReactDOM.createRoot(document.getElementById('root')).render(
    React.createElement(MarkdownPreview, { markdown: '# Hello :tada:' }),
  );
</script>
```

An import-map / native-ESM version is in
[`examples/simple/esm-cdn.html`](./examples/simple/esm-cdn.html).

## Examples

- [`examples/simple`](./examples/simple) — zero-build HTML pages (UMD script
  tags and ESM import map)
- [`examples/complex`](./examples/complex) — full Vite + React + TypeScript
  app with a live editor and theme switches

## API

### `<MarkdownPreview>`

| Prop        | Type                    | Default | Description                       |
| ----------- | ----------------------- | ------- | --------------------------------- |
| `markdown`  | `string`                | —       | Markdown source to render         |
| `config`    | `MarkdownPreviewConfig` | `{}`    | Rendering options (see below)     |
| `className` | `string`                | —       | Extra class on the root element   |
| `style`     | `CSSProperties`         | —       | Inline styles on the root element |

### `renderMarkdownToHtml(markdown, config?)`

Pure string → HTML function (no DOM, SSR safe). Mermaid blocks are emitted as
`<pre class="rmpe-mermaid">` placeholders; the `<MarkdownPreview>` component
upgrades them to diagrams in the browser.

### `MarkdownPreviewConfig`

| Option                      | Type                                     | Default         |
| --------------------------- | ---------------------------------------- | --------------- |
| `previewTheme`              | `'github-light' \| 'github-dark'`        | `'github-light'` |
| `codeBlockTheme`            | `'light' \| 'dark' \| 'auto'`            | `'auto'`        |
| `mermaidTheme`              | `'default' \| 'dark' \| 'forest' \| 'neutral'` | `'default'` |
| `mathRenderingOption`       | `'KaTeX' \| 'None'`                      | `'KaTeX'`       |
| `breakOnSingleNewLine`      | `boolean`                                | `true`          |
| `enableLinkify`             | `boolean`                                | `true`          |
| `enableTypographer`         | `boolean`                                | `false`         |
| `enableEmoji`               | `boolean`                                | `true`          |
| `enableTaskLists`           | `boolean`                                | `true`          |
| `enableWikiLink`            | `boolean`                                | `true`          |
| `frontMatterRenderingOption`| `'none' \| 'table' \| 'code block'`      | `'none'`        |
| `enableRawHtml`             | `boolean`                                | `false`         |

Full documentation: [`docs/USAGE.md`](./docs/USAGE.md)
([中文文档](./docs/USAGE.zh-CN.md)).

## Differences from the VS Code extension

This package reimplements the preview pipeline for the browser. Features that
depend on VS Code or Node.js are **not** included: code chunk execution,
pandoc/prince/ebook/PDF export, image upload, backlinks/graph view, scroll
synchronization, and reveal.js presentations.

## License

[NCSA](./LICENSE.md) — same as the original project, copyright Yiyi Wang.


