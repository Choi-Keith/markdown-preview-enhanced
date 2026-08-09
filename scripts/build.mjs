import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

/**
 * For the UMD build, `react` is expected as a global (`window.React`)
 * provided by the page, like the classic React UMD CDN setup.
 */
const reactGlobalPlugin = {
  name: 'react-global',
  setup(b) {
    b.onResolve({ filter: /^react$/ }, () => ({
      path: 'react',
      namespace: 'umd-global',
    }));
    b.onLoad({ filter: /.*/, namespace: 'umd-global' }, () => ({
      contents: 'module.exports = globalThis.React;',
    }));
  },
};

const shared = {
  entryPoints: [join(root, 'src/index.ts')],
  bundle: true,
  target: 'es2020',
  logLevel: 'info',
};

// --- ESM build (for bundlers: webpack, Vite, Rollup, ...) ---
await build({
  ...shared,
  format: 'esm',
  outfile: join(dist, 'index.esm.js'),
  minify: true,
  external: ['react', 'react/jsx-runtime', 'react-dom', 'mermaid'],
});

// --- UMD/IIFE build (for <script> CDN usage) ---
await build({
  ...shared,
  format: 'iife',
  globalName: 'ReactMarkdownPreviewEnhanced',
  outfile: join(dist, 'index.umd.js'),
  minify: true,
  jsx: 'transform', // classic React.createElement — only needs the React global
  plugins: [reactGlobalPlugin],
});

// --- CSS ---
await build({
  entryPoints: [join(root, 'src/styles/preview.css')],
  bundle: true,
  outfile: join(dist, 'styles.css'),
});

// --- KaTeX CSS + fonts (so CDN users can link a single stylesheet) ---
cpSync(
  join(root, 'node_modules/katex/dist/katex.min.css'),
  join(dist, 'katex.min.css'),
);
cpSync(join(root, 'node_modules/katex/dist/fonts'), join(dist, 'fonts'), {
  recursive: true,
});

// --- Type declarations ---
execSync('npx tsc -p tsconfig.json', { cwd: root, stdio: 'inherit' });

console.log('Build finished → dist/');
