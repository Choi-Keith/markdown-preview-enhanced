import type { MarkdownIt, StateBlock, StateInline } from 'markdown-it';
import katex from 'katex';

function isValidDelim(state: StateInline, pos: number) {
  const prevChar = pos > 0 ? state.src.charCodeAt(pos - 1) : -1;
  const nextChar = pos + 1 <= state.posMax ? state.src.charCodeAt(pos + 1) : -1;
  let canOpen = true;
  let canClose = true;

  // Pandoc-style rules: an opening `$` must not be followed by whitespace;
  // a closing `$` must not be preceded by whitespace or followed by a digit
  // (so prices like `$5 and $10` are left alone).
  if (prevChar === 0x20 /* space */ || prevChar === 0x09 /* tab */) {
    canClose = false;
  }
  if (nextChar >= 0x30 /* 0 */ && nextChar <= 0x39 /* 9 */) {
    canClose = false;
  }
  if (nextChar === 0x20 || nextChar === 0x09 || nextChar === -1) {
    canOpen = false;
  }
  return { canOpen, canClose };
}

function mathInline(state: StateInline, silent: boolean): boolean {
  if (state.src[state.pos] !== '$') {
    return false;
  }
  let res = isValidDelim(state, state.pos);
  if (!res.canOpen) {
    if (!silent) {
      state.pending += '$';
    }
    state.pos += 1;
    return true;
  }

  // Look for the closing `$`, honoring escapes and skipping empty matches.
  const start = state.pos + 1;
  let match = start;
  while ((match = state.src.indexOf('$', match)) !== -1) {
    // Skip escaped `\$`.
    let pos = match - 1;
    while (state.src[pos] === '\\') {
      pos -= 1;
    }
    if ((match - pos) % 2 === 1) {
      break;
    }
    match += 1;
  }
  if (match === -1) {
    if (!silent) {
      state.pending += '$';
    }
    state.pos = start;
    return true;
  }
  if (match - start === 0) {
    // `$$` — let the next run handle it.
    if (!silent) {
      state.pending += '$$';
    }
    state.pos = start + 1;
    return true;
  }

  res = isValidDelim(state, match);
  if (!res.canClose) {
    if (!silent) {
      state.pending += '$';
    }
    state.pos = start;
    return true;
  }

  if (!silent) {
    const token = state.push('math_inline', 'math', 0);
    token.markup = '$';
    token.content = state.src.slice(start, match);
  }
  state.pos = match + 1;
  return true;
}

function mathBlock(
  state: StateBlock,
  start: number,
  end: number,
  silent: boolean,
): boolean {
  const startPos = state.bMarks[start] + state.tShift[start];
  const max = state.eMarks[start];
  if (startPos + 2 > max) {
    return false;
  }
  if (state.src.slice(startPos, startPos + 2) !== '$$') {
    return false;
  }

  let firstLine = state.src.slice(startPos + 2, max);
  if (silent) {
    return true;
  }

  let lastLine = '';
  let next = start;
  let found = firstLine.trimEnd().endsWith('$$') && firstLine.trim() !== '$$';
  if (found) {
    firstLine = firstLine.trimEnd().slice(0, -2);
  }

  while (!found) {
    next += 1;
    if (next >= end) {
      break;
    }
    const lineStart = state.bMarks[next] + state.tShift[next];
    const lineMax = state.eMarks[next];
    if (lineStart < lineMax && state.tShift[next] < state.blkIndent) {
      // non-empty line with negative indent — stop the block
      break;
    }
    const line = state.src.slice(lineStart, lineMax);
    if (line.trimEnd().endsWith('$$')) {
      lastLine = line.trimEnd().slice(0, -2);
      found = true;
    }
  }

  if (!found) {
    return false;
  }

  const nextLine = next + 1;
  state.line = nextLine;

  const token = state.push('math_block', 'math', 0);
  token.block = true;
  token.content =
    (firstLine ? firstLine + '\n' : '') +
    state.getLines(start + 1, next, state.tShift[start], true) +
    (lastLine || '');
  token.map = [start, state.line];
  token.markup = '$$';
  return true;
}

function renderKatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      output: 'html',
    });
  } catch (error) {
    return `<span class="rmpe-math-error">${escapeHtml(String(error))}</span>`;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * markdown-it plugin that renders `$...$` and `$$...$$` math with KaTeX
 * at render time (no DOM required, SSR safe).
 */
export function markdownItKatex(md: MarkdownIt): void {
  md.inline.ruler.after('escape', 'math_inline', mathInline);
  md.block.ruler.after('blockquote', 'math_block', mathBlock, {
    alt: ['paragraph', 'reference', 'blockquote', 'list'],
  });
  md.renderer.rules.math_inline = (tokens, idx) =>
    renderKatex(tokens[idx].content, false);
  md.renderer.rules.math_block = (tokens, idx) =>
    `<p class="rmpe-math-block">${renderKatex(tokens[idx].content, true)}</p>\n`;
}
