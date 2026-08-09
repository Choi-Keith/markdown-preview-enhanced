# Agent Instructions for @caizk/markdown-preview-enhanced

This file provides context for AI coding agents working in this repository.

## Project Overview

A React npm package that renders markdown previews in the browser — a rewrite
of [vscode-markdown-preview-enhanced](https://github.com/shd101wyy/vscode-markdown-preview-enhanced)
(original author: Yiyi Wang) as a standalone web component. It does NOT depend
on crossnote; the rendering pipeline is reimplemented with markdown-it, KaTeX,
mermaid and Prism.

## Architecture

- `src/types.ts` — `MarkdownPreviewConfig`, defaults, `resolveConfig`
- `src/render.ts` — `renderMarkdownToHtml()` pure string→HTML renderer
  (markdown-it pipeline, Prism highlight, mermaid placeholders, front matter).
  SSR safe: no DOM access.
- `src/markdown-it-katex.ts` — `$...$` / `$$...$$` KaTeX plugin (renders at
  render time via `katex.renderToString`)
- `src/markdown-it-wikilink.ts` — `[[wiki link]]` inline rule
- `src/MarkdownPreview.tsx` — the React component (memoized render +
  client-side mermaid upgrade via dynamic `import('mermaid')`)
- `src/styles/preview.css` — both preview themes as CSS custom properties
  scoped to `.rmpe` plus Prism token colors
- `scripts/build.mjs` — esbuild: `dist/index.esm.js` (ESM, react/mermaid
  external), `dist/index.umd.js` (IIFE, global `ReactMarkdownPreviewEnhanced`,
  expects `window.React`), `dist/styles.css`, `dist/katex.min.css` + fonts,
  then `tsc` for declarations into `dist/`
- `examples/simple` — zero-build CDN HTML pages (UMD + ESM import map)
- `examples/complex` — Vite + React + TS live-editor app (`file:../..` dep)

## Key Conventions

- Package manager: **npm** (package-lock.json). Examples have their own
  lockfiles.
- Prettier: single quotes, semicolons, 2-space indent (`prettier.config.js`)
- TypeScript `strict: true`

## Commands

- Build: `npm run build`
- Test: `npm test` (builds first, then `node --test` on `test/*.test.mjs`
  against the ESM bundle in `dist/`)
- Lint/format check: `npm run check:all`; fix: `npm run fix:all`
- Complex example: `cd examples/complex && npm install && npm run dev`

## Adding a new config option

1. Add the field to `MarkdownPreviewConfig` in `src/types.ts` (with JSDoc
   default) and to `defaultConfig`.
2. Wire it into `createMarkdownIt` / `renderMarkdownToHtml` in `src/render.ts`
   (or the component if it is a client-side concern like mermaid).
3. Add a test in `test/render.test.mjs`.
4. Document it in `docs/USAGE.md`, `docs/USAGE.zh-CN.md`, the README config
   table, and the CHANGELOG.

## Gotchas

- Prism language components have load-order dependencies (e.g.
  `prism-php` needs `prism-markup-templating` first, `prism-cpp` needs
  `prism-c`). Add new languages in dependency order in `src/render.ts`.
- `markdown-it-emoji` v3: use `import * as markdownItEmoji` then
  `markdownItEmoji.full` (the @types package uses `export =`).
- Keep `renderMarkdownToHtml` DOM-free so SSR keeps working.
- The UMD build intentionally expects a global `React`; do not bundle react.
