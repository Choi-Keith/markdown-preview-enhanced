import type { MarkdownIt, StateInline } from 'markdown-it';

function linkTargetToHref(target: string): string {
  return `#/page/${encodeURIComponent(target)}`;
}

/**
 * Inline rule for `[[target]]` and `[[target|label]]`.
 */
function wikilink(state: StateInline, silent: boolean): boolean {
  const start = state.pos;
  if (
    state.src.charCodeAt(start) !== 0x5b /* [ */ ||
    state.src.charCodeAt(start + 1) !== 0x5b
  ) {
    return false;
  }
  const end = state.src.indexOf(']]', start + 2);
  if (end === -1) {
    return false;
  }
  const raw = state.src.slice(start + 2, end);
  const pipe = raw.indexOf('|');
  const target = (pipe === -1 ? raw : raw.slice(0, pipe)).trim();
  const label = (pipe === -1 ? raw : raw.slice(pipe + 1)).trim();
  if (!target || !label) {
    return false;
  }
  if (!silent) {
    const token = state.push('wikilink', '', 0);
    token.content = label;
    token.attrSet('data-target', target);
    token.attrSet('href', linkTargetToHref(target));
  }
  state.pos = end + 2;
  return true;
}

/**
 * markdown-it plugin for `[[wiki link]]` syntax. Renders
 * `<a class="rmpe-wikilink" href="#/page/{target}" data-target="{target}">`.
 * The href is inert by default; intercept clicks in your app to route.
 */
export function markdownItWikilink(md: MarkdownIt): void {
  md.inline.ruler.push('wikilink', wikilink);
  md.renderer.rules.wikilink = (tokens, idx, _options, _env, self) =>
    `<a class="rmpe-wikilink"${self.renderAttrs(tokens[idx])}>${md.utils.escapeHtml(
      tokens[idx].content,
    )}</a>`;
}
