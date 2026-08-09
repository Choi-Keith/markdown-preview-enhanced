# Simple examples

Two zero-build-step examples that load `@caizk/markdown-preview-enhanced`
directly from a CDN. Just open the HTML files in a browser (after the package
is published to npm).

- [`umd.html`](./umd.html) — classic `<script>` tags (UMD build, global
  `ReactMarkdownPreviewEnhanced`)
- [`esm-cdn.html`](./esm-cdn.html) — native ES modules with an import map
  (esm.sh)

Each file contains comments explaining how to point it at your local `dist/`
build instead of the CDN, which is useful for testing before publish.

## 简单示例

两个无需构建步骤的示例，直接从 CDN 加载 `@caizk/markdown-preview-enhanced`，
包发布到 npm 后用浏览器打开 HTML 文件即可。

- [`umd.html`](./umd.html) —— 传统 `<script>` 标签方式（UMD 构建，全局变量
  `ReactMarkdownPreviewEnhanced`）
- [`esm-cdn.html`](./esm-cdn.html) —— 原生 ES Module + import map（esm.sh）

每个文件里都有注释说明如何把 CDN 地址换成本地 `dist/` 构建产物，方便发布前
本地测试。
