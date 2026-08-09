import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import { renderMarkdownToHtml, MERMAID_CLASS } from './render.js';
import { resolveConfig, type MarkdownPreviewConfig } from './types.js';

export interface MarkdownPreviewProps {
  /** The markdown source to render. */
  markdown: string;
  /** Rendering options. See {@link MarkdownPreviewConfig}. */
  config?: MarkdownPreviewConfig;
  /** Extra class name(s) appended to the root element. */
  className?: string;
  /** Inline styles for the root element. */
  style?: CSSProperties;
}

/**
 * Convert `<pre class="rmpe-mermaid">` placeholders inside `container`
 * into mermaid diagrams. Failures leave the original code block in place.
 */
async function renderMermaidDiagrams(
  container: HTMLElement,
  theme: 'default' | 'dark' | 'forest' | 'neutral',
): Promise<void> {
  const nodes = Array.from(
    container.querySelectorAll<HTMLElement>(`pre.${MERMAID_CLASS}`),
  );
  if (nodes.length === 0) {
    return;
  }
  const mermaid = (await import('mermaid')).default;
  mermaid.initialize({ startOnLoad: false, theme });
  try {
    await mermaid.run({ nodes, suppressErrors: true });
  } catch (error) {
    console.error('[@caizk/markdown-preview-enhanced] mermaid failed:', error);
  }
}

/**
 * A markdown preview component with GFM, KaTeX math, mermaid diagrams,
 * syntax highlighting, emoji, task lists and wiki links.
 *
 * Remember to include the stylesheet:
 * `import '@caizk/markdown-preview-enhanced/styles.css';`
 * plus KaTeX's stylesheet (see README).
 */
export function MarkdownPreview({
  markdown,
  config,
  className,
  style,
}: MarkdownPreviewProps) {
  const resolved = resolveConfig(config);
  const containerRef = useRef<HTMLDivElement>(null);

  const html = useMemo(
    () => renderMarkdownToHtml(markdown, resolved),
    // `resolved` is rebuilt every render; depend on the scalar inputs instead.
    [markdown, JSON.stringify(config)],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    renderMermaidDiagrams(container, resolved.mermaidTheme);
  }, [html, resolved.mermaidTheme]);

  const codeTheme =
    resolved.codeBlockTheme === 'auto'
      ? resolved.previewTheme === 'github-dark'
        ? 'dark'
        : 'light'
      : resolved.codeBlockTheme;

  const classes = [
    'rmpe',
    resolved.previewTheme === 'github-dark'
      ? 'rmpe-theme-dark'
      : 'rmpe-theme-light',
    `rmpe-code-${codeTheme}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={containerRef}
      className={classes}
      style={style}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default MarkdownPreview;
