import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderMarkdownToHtml, MarkdownPreview } from '../dist/index.esm.js';

test('exports are present', () => {
  assert.equal(typeof renderMarkdownToHtml, 'function');
  assert.equal(typeof MarkdownPreview, 'function');
});

test('renders GFM tables and strikethrough', () => {
  const html = renderMarkdownToHtml('| a | b |\n|---|---|\n| 1 | 2 |\n\n~~del~~');
  assert.match(html, /<table>/);
  assert.match(html, /<td>1<\/td>/);
  assert.match(html, /<s>del<\/s>/);
});

test('renders KaTeX math by default', () => {
  const inline = renderMarkdownToHtml('Euler: $e^{i\\pi}+1=0$');
  assert.match(inline, /class="katex"/);
  const block = renderMarkdownToHtml('$$\n\\int_0^1 x\\,dx\n$$');
  assert.match(block, /rmpe-math-block/);
});

test('mathRenderingOption None leaves math untouched', () => {
  const html = renderMarkdownToHtml('$x$', {
    mathRenderingOption: 'None',
  });
  assert.doesNotMatch(html, /katex/);
});

test('breakOnSingleNewLine toggles <br>', () => {
  assert.match(
    renderMarkdownToHtml('a\nb', { breakOnSingleNewLine: true }),
    /a<br>\nb/,
  );
  assert.doesNotMatch(
    renderMarkdownToHtml('a\nb', { breakOnSingleNewLine: false }),
    /<br>/,
  );
});

test('renders task lists and emoji', () => {
  const html = renderMarkdownToHtml('- [x] done\n- [ ] todo :smile:');
  assert.match(html, /type="checkbox"/);
  assert.match(html, /checked/);
  assert.match(html, /😄/);
});

test('renders wiki links', () => {
  const html = renderMarkdownToHtml('See [[Notes|my notes]].');
  assert.match(html, /class="rmpe-wikilink"/);
  assert.match(html, /data-target="Notes"/);
  assert.match(html, />my notes</);
});

test('front matter: none / table / code block', () => {
  const md = '---\ntitle: Hello\n---\n\n# Body';
  const none = renderMarkdownToHtml(md);
  assert.doesNotMatch(none, /title/);
  assert.match(none, /<h1>Body<\/h1>/);

  const table = renderMarkdownToHtml(md, {
    frontMatterRenderingOption: 'table',
  });
  assert.match(table, /class="rmpe-front-matter"/);
  assert.match(table, /<td>title<\/td><td>Hello<\/td>/);

  const code = renderMarkdownToHtml(md, {
    frontMatterRenderingOption: 'code block',
  });
  assert.match(code, /language-yaml/);
});

test('mermaid code blocks become placeholders', () => {
  const html = renderMarkdownToHtml('```mermaid\ngraph TD; A-->B;\n```');
  assert.match(html, /<pre class="rmpe-mermaid">/);
  assert.match(html, /A--&gt;B/);
});

test('code blocks are highlighted with Prism', () => {
  const html = renderMarkdownToHtml('```js\nconst x = 1;\n```');
  assert.match(html, /language-js/);
  assert.match(html, /class="token keyword"/);
});

test('raw HTML is escaped by default, allowed with enableRawHtml', () => {
  assert.match(
    renderMarkdownToHtml('<b>bold</b>'),
    /&lt;b&gt;/,
  );
  assert.match(
    renderMarkdownToHtml('<b>bold</b>', { enableRawHtml: true }),
    /<b>bold<\/b>/,
  );
});
