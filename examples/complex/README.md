# Complex example (Vite + React + TypeScript)

A full Vite application demonstrating `@caizk/markdown-preview-enhanced`:

- live markdown editor with split-pane preview
- preview theme switch (github-light / github-dark)
- mermaid theme switch
- code block theme switch
- `breakOnSingleNewLine` toggle
- sample content covering GFM tables, task lists, KaTeX math, mermaid
  flowchart + sequence diagram, highlighted TypeScript code, emoji,
  wiki links and YAML front matter

## Run

```sh
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

`npm run build` produces a production bundle in `dist/`.

The package is referenced as `"@caizk/markdown-preview-enhanced": "file:../.."`,
so run `npm run build` in the repository root first to produce `dist/`.

---

# 复杂示例（Vite + React + TypeScript）

一个完整的 Vite 应用，演示 `@caizk/markdown-preview-enhanced` 的各项能力：

- 左右分栏的 Markdown 实时编辑预览
- 预览主题切换（github-light / github-dark）
- mermaid 主题切换
- 代码高亮主题切换
- `breakOnSingleNewLine` 开关
- 示例内容覆盖 GFM 表格、任务列表、KaTeX 数学公式、mermaid 流程图与时序图、
  TypeScript 代码高亮、emoji、wiki 链接和 YAML front matter

## 运行

```sh
npm install
npm run dev
```

然后打开 Vite 输出的地址（通常是 http://localhost:5173）。

`npm run build` 会在 `dist/` 生成生产构建。

示例通过 `"@caizk/markdown-preview-enhanced": "file:../.."` 引用本包，
请先在仓库根目录运行 `npm run build` 生成 `dist/`。
