import MarkdownIt, { type MarkdownIt as MarkdownItInstance } from 'markdown-it';
import * as markdownItEmoji from 'markdown-it-emoji';
import markdownItTaskLists from 'markdown-it-task-lists';
import { load as yamlLoad } from 'js-yaml';
import Prism from 'prismjs';

// Register extra Prism languages (dependency order matters).
import 'prismjs/components/prism-bash.js';
import 'prismjs/components/prism-c.js';
import 'prismjs/components/prism-cpp.js';
import 'prismjs/components/prism-csharp.js';
import 'prismjs/components/prism-diff.js';
import 'prismjs/components/prism-docker.js';
import 'prismjs/components/prism-go.js';
import 'prismjs/components/prism-graphql.js';
import 'prismjs/components/prism-java.js';
import 'prismjs/components/prism-json.js';
import 'prismjs/components/prism-jsx.js';
import 'prismjs/components/prism-kotlin.js';
import 'prismjs/components/prism-lua.js';
import 'prismjs/components/prism-markdown.js';
import 'prismjs/components/prism-markup-templating.js';
import 'prismjs/components/prism-php.js';
import 'prismjs/components/prism-python.js';
import 'prismjs/components/prism-r.js';
import 'prismjs/components/prism-ruby.js';
import 'prismjs/components/prism-rust.js';
import 'prismjs/components/prism-scala.js';
import 'prismjs/components/prism-sql.js';
import 'prismjs/components/prism-swift.js';
import 'prismjs/components/prism-toml.js';
import 'prismjs/components/prism-typescript.js';
import 'prismjs/components/prism-tsx.js';
import 'prismjs/components/prism-yaml.js';

import { markdownItKatex } from './markdown-it-katex.js';
import { markdownItWikilink } from './markdown-it-wikilink.js';
import {
  resolveConfig,
  type MarkdownPreviewConfig,
  type ResolvedMarkdownPreviewConfig,
} from './types.js';

export const MERMAID_CLASS = 'rmpe-mermaid';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function highlight(code: string, lang: string): string {
  const language = (lang ?? '').trim().toLowerCase();
  if (language === 'mermaid') {
    // Rendered client-side by the <MarkdownPreview> component.
    return `<pre class="${MERMAID_CLASS}"><code>${escapeHtml(code)}</code></pre>`;
  }
  const grammar = Prism.languages[language];
  if (grammar) {
    try {
      return Prism.highlight(code, grammar, language);
    } catch {
      // Fall through to escaped output.
    }
  }
  return escapeHtml(code);
}

function createMarkdownIt(
  config: ResolvedMarkdownPreviewConfig,
): MarkdownItInstance {
  const md = new MarkdownIt({
    html: config.enableRawHtml,
    breaks: config.breakOnSingleNewLine,
    linkify: config.enableLinkify,
    typographer: config.enableTypographer,
    highlight,
  });
  if (config.enableEmoji) {
    md.use(markdownItEmoji.full);
  }
  if (config.enableTaskLists) {
    md.use(markdownItTaskLists, { enabled: true, label: true });
  }
  if (config.mathRenderingOption === 'KaTeX') {
    md.use(markdownItKatex);
  }
  if (config.enableWikiLink) {
    md.use(markdownItWikilink);
  }
  return md;
}

const FRONT_MATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

function renderFrontMatterTable(raw: string): string {
  let data: unknown;
  try {
    data = yamlLoad(raw);
  } catch {
    return `<pre class="rmpe-front-matter"><code>${escapeHtml(raw)}</code></pre>\n`;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return `<pre class="rmpe-front-matter"><code>${escapeHtml(raw)}</code></pre>\n`;
  }
  const rows = Object.entries(data as Record<string, unknown>)
    .map(([key, value]) => {
      const rendered =
        value !== null && typeof value === 'object'
          ? escapeHtml(JSON.stringify(value))
          : escapeHtml(String(value ?? ''));
      return `<tr><td>${escapeHtml(key)}</td><td>${rendered}</td></tr>`;
    })
    .join('');
  return `<table class="rmpe-front-matter"><tbody>${rows}</tbody></table>\n`;
}

/**
 * Split YAML front matter off the document. Returns the remaining body and
 * the front matter rendered according to `frontMatterRenderingOption`.
 */
function extractFrontMatter(
  markdown: string,
  config: ResolvedMarkdownPreviewConfig,
): { body: string; frontMatterHtml: string } {
  const match = FRONT_MATTER_RE.exec(markdown);
  if (!match || config.frontMatterRenderingOption === 'none') {
    return {
      body: match ? markdown.slice(match[0].length) : markdown,
      frontMatterHtml: '',
    };
  }
  const raw = match[1];
  const frontMatterHtml =
    config.frontMatterRenderingOption === 'table'
      ? renderFrontMatterTable(raw)
      : `<pre class="rmpe-front-matter"><code class="language-yaml">${escapeHtml(
          `---\n${raw}\n---`,
        )}</code></pre>\n`;
  return { body: markdown.slice(match[0].length), frontMatterHtml };
}

/**
 * Render a markdown string to an HTML fragment.
 *
 * Pure string-in/string-out: safe to use in Node.js and during SSR.
 * Mermaid code blocks are emitted as `<pre class="rmpe-mermaid">` placeholders
 * and turned into diagrams client-side by the `<MarkdownPreview>` component
 * (or manually via mermaid).
 */
export function renderMarkdownToHtml(
  markdown: string,
  config?: MarkdownPreviewConfig,
): string {
  const resolved = resolveConfig(config);
  const md = createMarkdownIt(resolved);
  const { body, frontMatterHtml } = extractFrontMatter(
    markdown ?? '',
    resolved,
  );
  return frontMatterHtml + md.render(body);
}
