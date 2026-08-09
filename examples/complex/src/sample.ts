export const sampleMarkdown = `---
title: Complex example
author: @caizk/markdown-preview-enhanced
tags: [markdown, react]
---

# Complex example :sparkles:

A live editor on the left, the rendered preview on the right. Tweak the
options above and edit the markdown to see everything update.

## Text formatting

**Bold**, *italic*, ~~strikethrough~~, \`inline code\`, and a
[link](https://github.com). Single newlines become line breaks
(breakOnSingleNewLine), so this sentence
is on its own line.

> A blockquote with a wiki link to [[Getting Started|the getting-started
> guide]] and an emoji :memo:.

## Task list

- [x] Render GFM tables
- [x] Render KaTeX math
- [x] Render mermaid diagrams
- [ ] Take over the world

## Table

| Feature | Config key | Default |
| ------- | ---------- | ------- |
| KaTeX math | \`mathRenderingOption\` | \`KaTeX\` |
| Mermaid theme | \`mermaidTheme\` | \`default\` |
| Line breaks | \`breakOnSingleNewLine\` | \`true\` |

## Math

Inline math like $e^{i\\pi} + 1 = 0$ and display math:

$$
f(x) = \\int_{-\\infty}^{\\infty} e^{-x^2} \\,dx = \\sqrt{\\pi}
$$

## Code

\`\`\`ts
interface User {
  id: number;
  name: string;
}

export function greet(user: User): string {
  return \`Hello, \${user.name}!\`;
}
\`\`\`

## Mermaid

\`\`\`mermaid
graph LR
  A[Markdown] --> B(markdown-it)
  B --> C{KaTeX?}
  C -->|yes| D[MathML/HTML]
  C -->|no| E[Plain HTML]
\`\`\`

\`\`\`mermaid
sequenceDiagram
  participant U as User
  participant E as Editor
  participant P as Preview
  U->>E: type markdown
  E->>P: onChange(markdown)
  P->>P: renderMarkdownToHtml()
  P-->>U: live preview
\`\`\`
`;
