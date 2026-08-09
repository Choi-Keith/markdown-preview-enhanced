# Changelog

## 1.0.0

- chore: update version to 1.0.0 in package.json
- feat: add Chinese README for markdown preview component

## 0.1.0

Initial release.

`@caizk/markdown-preview-enhanced` is a rewrite of
[vscode-markdown-preview-enhanced](https://github.com/shd101wyy/vscode-markdown-preview-enhanced)
(by Yiyi Wang) as a standalone React component for the web:

- `<MarkdownPreview>` React component + `renderMarkdownToHtml()` pure renderer
- GFM tables, strikethrough and task lists
- KaTeX math (`$...$` / `$$...$$`, SSR safe)
- Mermaid diagrams (lazy-loaded in the ESM build)
- Prism syntax highlighting with light/dark token themes
- Emoji shortcodes, wiki links, YAML front matter (table / code block)
- `github-light` / `github-dark` preview themes via CSS custom properties
- ESM, UMD and CDN distributions
