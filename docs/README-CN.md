---

# @caizk/markdown-preview-enhanced（中文）

一个 React Markdown 预览组件，支持 KaTeX 数学公式、mermaid 图表、代码语法
高亮、GFM、emoji、任务列表、wiki 链接和 YAML front matter。

> 本包基于
> [vscode-markdown-preview-enhanced](https://github.com/shd101wyy/vscode-markdown-preview-enhanced)
> 改造而来，将其重写为可在 Web 中独立使用的 React 组件。原 VS Code 插件及底层
> [crossnote](https://github.com/shd101wyy/crossnote) 库的作者是
> **Yiyi Wang**（[@shd101wyy](https://github.com/shd101wyy)）。许可证与原项目
> 一致，为 NCSA。

## 安装

```sh
npm install @caizk/markdown-preview-enhanced
```

## 快速开始

```tsx
import { MarkdownPreview } from '@caizk/markdown-preview-enhanced';
import '@caizk/markdown-preview-enhanced/styles.css';
import '@caizk/markdown-preview-enhanced/katex.css';

export function App() {
  return <MarkdownPreview markdown={'# 你好 :tada:\n\n$e^{i\\pi}+1=0$'} />;
}
```

也支持 UMD/CDN（`<script>` 标签）和 import map（原生 ESM）两种免构建引入
方式，见上文英文部分及 [`examples/simple`](./examples/simple)。

## 示例

- [`examples/simple`](./examples/simple) —— 零构建 HTML 页面（UMD 与 ESM
  import map 两种方式）
- [`examples/complex`](./examples/complex) —— 完整的 Vite + React + TS 应用，
  含实时编辑器与主题切换

## 文档

完整使用文档：[`docs/USAGE.zh-CN.md`](./docs/USAGE.zh-CN.md)
（[English](./docs/USAGE.md)）。

## 与原 VS Code 插件的差异

本包面向浏览器重写了预览管线，不包含依赖 VS Code 或 Node.js 的功能：代码块
执行、pandoc/prince/ebook/PDF 导出、图片上传、backlinks/graph 视图、滚动同步
和 reveal.js 幻灯片。

## 许可证

[NCSA](./LICENSE.md)，与原项目一致，版权属于 Yiyi Wang。