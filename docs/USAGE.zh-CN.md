# 使用文档

[English](./USAGE.md)

本文档介绍安装方式、所有引入方式、完整 API、主题定制、SSR 注意事项与常见问题。

## 目录

- [安装](#安装)
- [引入方式](#引入方式)
  - [ESM（打包器）](#esm打包器)
  - [UMD + CDN `<script>`](#umd--cdn-script)
  - [ESM + CDN（import map）](#esm--cdnimport-map)
- [样式表](#样式表)
- [API 参考](#api-参考)
  - [`<MarkdownPreview>`](#markdownpreview)
  - [`renderMarkdownToHtml`](#rendermarkdowntohtml)
  - [`MarkdownPreviewConfig`](#markdownpreviewconfig)
- [主题定制](#主题定制)
- [Mermaid 图表](#mermaid-图表)
- [服务端渲染（SSR）](#服务端渲染ssr)
- [安全性](#安全性)
- [与原 VS Code 插件的差异](#与原-vs-code-插件的差异)
- [常见问题](#常见问题)

## 安装

```sh
npm install @caizk/markdown-preview-enhanced
```

`react`（>= 17）是 peer dependency，需要你的应用中已安装。

## 引入方式

### ESM（打包器）

适用于 Vite、webpack、Rollup、Next.js 等的标准方式：

```tsx
import { MarkdownPreview } from '@caizk/markdown-preview-enhanced';
import '@caizk/markdown-preview-enhanced/styles.css';
import '@caizk/markdown-preview-enhanced/katex.css';
```

### UMD + CDN `<script>`

无需构建步骤。先加载 React UMD（本包 UMD 依赖全局 `window.React`），再加载
本包，全局变量为 `ReactMarkdownPreviewEnhanced`：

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

也可以使用 jsDelivr：把 `https://unpkg.com/` 换成
`https://cdn.jsdelivr.net/npm/` 即可。

完整页面见 [`examples/simple/umd.html`](../examples/simple/umd.html)。

> 注意：UMD 构建内嵌了 mermaid，体积较大（压缩后约 3.8 MB）。在打包器项目中
> 请使用 ESM 构建，它会按需懒加载 mermaid。

### ESM + CDN（import map）

现代浏览器可以直接用 import map 从 CDN 引入：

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

完整页面见 [`examples/simple/esm-cdn.html`](../examples/simple/esm-cdn.html)。

## 样式表

完整渲染需要两个样式表：

| 导入路径                                     | 内容                                  |
| -------------------------------------------- | ------------------------------------- |
| `@caizk/markdown-preview-enhanced/styles.css` | 预览主题（亮/暗）+ Prism 代码高亮配色 |
| `@caizk/markdown-preview-enhanced/katex.css`  | KaTeX 样式表（字体文件随包发布）      |

通过 CDN 引入时使用 `dist/styles.css` 和 `dist/katex.min.css`——
`katex.min.css` 中的字体路径相对于 CSS 文件解析，因此 CDN 字体开箱即用。

## API 参考

### `<MarkdownPreview>`

```tsx
interface MarkdownPreviewProps {
  markdown: string;
  config?: MarkdownPreviewConfig;
  className?: string;
  style?: React.CSSProperties;
}
```

把 `markdown` 渲染为带主题的 `<div class="rmpe ...">`。渲染基于
`markdown` + `JSON.stringify(config)` 做了 memo 化，内容变化时高效重渲染。

### `renderMarkdownToHtml`

```ts
function renderMarkdownToHtml(
  markdown: string,
  config?: MarkdownPreviewConfig,
): string;
```

纯字符串 → HTML 的渲染函数，不依赖 DOM，可在 Node.js、SSR 和测试中安全使用。
mermaid 代码块会输出为 `<pre class="rmpe-mermaid">` 占位符。不使用 React 时，
可以这样手动升级成图表：

```js
import mermaid from 'mermaid';
import { renderMarkdownToHtml } from '@caizk/markdown-preview-enhanced';

container.innerHTML = renderMarkdownToHtml(md);
mermaid.initialize({ startOnLoad: false, theme: 'default' });
await mermaid.run({ nodes: container.querySelectorAll('pre.rmpe-mermaid') });
```

### `MarkdownPreviewConfig`

所有字段均为可选，注释中为默认值：

```ts
interface MarkdownPreviewConfig {
  /** 预览颜色主题。默认 'github-light' */
  previewTheme?: 'github-light' | 'github-dark';

  /** 代码高亮配色；'auto' 跟随 previewTheme。默认 'auto' */
  codeBlockTheme?: 'light' | 'dark' | 'auto';

  /** mermaid 主题。默认 'default' */
  mermaidTheme?: 'default' | 'dark' | 'forest' | 'neutral';

  /** 'KaTeX' 渲染 $...$/$$...$$；'None' 保留原文。默认 'KaTeX' */
  mathRenderingOption?: 'KaTeX' | 'None';

  /** GFM 风格的单换行转行。默认 true */
  breakOnSingleNewLine?: boolean;

  /** 自动识别 URL 文本为链接。默认 true */
  enableLinkify?: boolean;

  /** 智能引号等排版转换。默认 false */
  enableTypographer?: boolean;

  /** :emoji: 短代码。默认 true */
  enableEmoji?: boolean;

  /** - [x] 任务列表。默认 true */
  enableTaskLists?: boolean;

  /** [[wiki 链接]] → <a class="rmpe-wikilink">。默认 true */
  enableWikiLink?: boolean;

  /** YAML front matter：隐藏 / 表格 / 代码块。默认 'none' */
  frontMatterRenderingOption?: 'none' | 'table' | 'code block';

  /** 允许 markdown 中的原始 HTML。⚠ 仅限可信内容。默认 false */
  enableRawHtml?: boolean;
}
```

## 主题定制

根元素的 class 形如：

```
rmpe rmpe-theme-light|rmpe-theme-dark rmpe-code-light|rmpe-code-dark [className]
```

所有颜色都是定义在 `.rmpe` 上的 CSS 自定义属性，可以在你自己的样式表里覆盖：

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

完整的变量列表（`--rmpe-fg`、`--rmpe-border`、`--rmpe-token-keyword` 等）
见 `src/styles/preview.css`。

## Mermaid 图表

````markdown
```mermaid
graph TD; A-->B;
```
````

mermaid 代码块会在浏览器中渲染为图表：

- ESM 构建：首次出现图表时通过动态 `import()` 懒加载 `mermaid`（它是本包的
  常规依赖，打包器会自动解析）。
- UMD 构建：mermaid 已打包在内。
- 图表解析失败时保留原始代码块，并在控制台输出错误。
- 通过 `config.mermaidTheme` 选择图表主题。

## 服务端渲染（SSR）

`renderMarkdownToHtml` 不访问 `window`/`document`，KaTeX 也在服务端渲染为
HTML 字符串，因此 SSR 安全。`<MarkdownPreview>` 组件只在 `useEffect` 中操作
DOM，兼容 Next.js / Remix 的 SSR；mermaid 图表在水合（hydration）后于客户端
完成渲染。

## 安全性

- markdown 中的原始 HTML **默认被转义**（`enableRawHtml: false`）。只对可信
  内容开启该选项——本包没有内置 HTML 消毒器。如果必须渲染不可信内容中的原始
  HTML，请配合 [DOMPurify](https://github.com/cure53/DOMPurify) 等工具对输出
  做消毒。
- wiki 链接渲染为惰性的 `#/page/{target}` 锚点并带 `data-target` 属性，请在
  应用中拦截点击事件自行实现路由。

## 与原 VS Code 插件的差异

不包含以下依赖 VS Code 或 Node.js 的功能：代码块执行、pandoc/prince/ebook/
PDF 导出、图片上传、backlinks 与 graph 视图、编辑器与预览滚动同步、reveal.js
幻灯片、`pandoc` / `markdown_yo` 解析器。

## 常见问题

- **数学公式显示为原始 `$...$`**——确认 `mathRenderingOption` 为 `'KaTeX'`，
  且定界符前后没有空格或数字（遵循 pandoc 风格规则；`$5 and $10` 会被有意
  保留为普通文本）。
- **mermaid 图表仍是代码块**——打开控制台查看，图语法错误会打印在那里。同时
  确认浏览器版本较新（mermaid v11 需要 ES2020+）。
- **KaTeX 字体 404**——请从本包导入 `katex.css`（CDN 用 `dist/katex.min.css`），
  字体文件随包发布在 `dist/fonts/` 下。
- **UMD：`ReactMarkdownPreviewEnhanced` 未定义**——React UMD 的 script 必须
  先于本包加载。
