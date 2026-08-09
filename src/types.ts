/**
 * Configuration for the markdown renderer and the `<MarkdownPreview>` component.
 *
 * Option names follow vscode-markdown-preview-enhanced where applicable.
 */
export interface MarkdownPreviewConfig {
  /**
   * Preview color theme.
   * @default 'github-light'
   */
  previewTheme?: 'github-light' | 'github-dark';

  /**
   * Code block (token) color scheme.
   * 'auto' follows `previewTheme`.
   * @default 'auto'
   */
  codeBlockTheme?: 'light' | 'dark' | 'auto';

  /**
   * Mermaid diagram theme.
   * @default 'default'
   */
  mermaidTheme?: 'default' | 'dark' | 'forest' | 'neutral';

  /**
   * Math rendering option. 'KaTeX' renders `$...$` / `$$...$$` with KaTeX,
   * 'None' leaves math source untouched.
   * @default 'KaTeX'
   */
  mathRenderingOption?: 'KaTeX' | 'None';

  /**
   * Convert a single newline in the markdown source into a line break
   * (GitHub Flavored Markdown behavior).
   * @default true
   */
  breakOnSingleNewLine?: boolean;

  /**
   * Convert URL-like text into links.
   * @default true
   */
  enableLinkify?: boolean;

  /**
   * Enable smartypants / typographer transforms.
   * @default false
   */
  enableTypographer?: boolean;

  /**
   * Enable `:emoji:` shortcode syntax.
   * @default true
   */
  enableEmoji?: boolean;

  /**
   * Enable GitHub style task lists (`- [x] done`).
   * @default true
   */
  enableTaskLists?: boolean;

  /**
   * Enable `[[wiki link]]` syntax. Wiki links render as
   * `<a class="rmpe-wikilink">` anchors.
   * @default true
   */
  enableWikiLink?: boolean;

  /**
   * How to render YAML front matter.
   *  - 'none': hide it
   *  - 'table': render as a table
   *  - 'code block': render as a fenced code block
   * @default 'none'
   */
  frontMatterRenderingOption?: 'none' | 'table' | 'code block';

  /**
   * Allow raw HTML embedded in markdown.
   * ⚠️ Only enable this for trusted content — it bypasses HTML escaping.
   * @default false
   */
  enableRawHtml?: boolean;
}

/** Resolved config with every field set. */
export type ResolvedMarkdownPreviewConfig = Required<MarkdownPreviewConfig>;

export const defaultConfig: ResolvedMarkdownPreviewConfig = {
  previewTheme: 'github-light',
  codeBlockTheme: 'auto',
  mermaidTheme: 'default',
  mathRenderingOption: 'KaTeX',
  breakOnSingleNewLine: true,
  enableLinkify: true,
  enableTypographer: false,
  enableEmoji: true,
  enableTaskLists: true,
  enableWikiLink: true,
  frontMatterRenderingOption: 'none',
  enableRawHtml: false,
};

export function resolveConfig(
  config?: MarkdownPreviewConfig,
): ResolvedMarkdownPreviewConfig {
  return { ...defaultConfig, ...(config ?? {}) };
}
