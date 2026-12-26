import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { compile } from 'tailwindcss';
import { buildTokens, readDesign, themeColors } from '../scripts/build-tokens.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path) => readFileSync(resolve(root, path), 'utf8');
const text = read('DESIGN.md');
const design = readDesign(text);
const THEMES = ['light', 'dark'];

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('contrast is measured correctly', () => {
  assert.equal(contrast('#000000', '#ffffff').toFixed(2), '21.00');
  assert.equal(contrast('#777777', '#ffffff').toFixed(2), '4.48');
});

test('css/tokens.css is what DESIGN.md says', () => {
  assert.equal(read('css/tokens.css'), buildTokens(design), 'run `pnpm build`');
});

test('a color in one theme only is refused', () => {
  const broken = structuredClone(design);
  delete broken.colors.dark.ok;
  assert.throws(() => buildTokens(broken), /one theme only: ok/);
});

test('DESIGN.md’s contrast table is true', () => {
  const rows = [...text.matchAll(/^\| (`[^|]*` on `[^|]*?) \| ([\d.]+) \| ([\d.]+) \|$/gm)];
  assert.ok(rows.length >= 14, `found only ${rows.length} rows`);
  for (const [, pair, ...stated] of rows) {
    const names = [...pair.matchAll(/`([\w-]+)`/g)].map((m) => m[1]);
    const on = names.pop();
    THEMES.forEach((theme, i) => {
      const colors = design.colors[theme];
      for (const name of names) {
        assert.equal(contrast(colors[name], colors[on]).toFixed(2), stated[i], `${name} on ${on}, ${theme}`);
      }
    });
  }
});

test('DESIGN.md’s graph table has the opening block’s colors', () => {
  const rows = [...text.matchAll(/^\| `(graph-\w+)` \|.*\| `(#\w{6})` \| `(#\w{6})` \|$/gm)];
  assert.equal(rows.length, Object.keys(design.colors['graph-light']).length);
  for (const [, name, light, dark] of rows) {
    assert.equal(design.colors['graph-light'][name], light, name);
    assert.equal(design.colors['graph-dark'][name], dark, name);
  }
});

for (const theme of THEMES) {
  const c = themeColors(design, theme);
  test(`${theme}: text is readable`, () => {
    const pairs = [
      ...['ink', 'ink-muted', 'danger', 'ok-text', 'warn-text', 'bad-text', 'neutral-text'].flatMap((name) =>
        ['ground', 'surface', 'selected'].map((on) => [name, on]),
      ),
      ['accent', 'ground'],
      ['accent', 'surface'],
      ['accent-ink', 'accent'],
      ['accent-ink', 'accent-hover'],
      ['accent-ink', 'danger'],
      ['accent-ink', 'danger-hover'],
      ...['ok', 'warn', 'bad', 'neutral'].map((name) => [`${name}-ink`, name]),
    ];
    for (const [name, on] of pairs) {
      const ratio = contrast(c[name], c[on]);
      assert.ok(ratio >= 4.5, `${name} on ${on} is ${ratio.toFixed(2)}`);
    }
  });
  test(`${theme}: control borders and the graph’s colors can be seen`, () => {
    for (const name of ['control', ...Object.keys(design.colors[`graph-${theme}`])]) {
      for (const on of ['ground', 'surface']) {
        const ratio = contrast(c[name], c[on]);
        assert.ok(ratio >= 3, `${name} on ${on} is ${ratio.toFixed(2)}`);
      }
    }
  });
}

test('theme.css names only tokens that exist, and leaves none out', () => {
  const css = read('css/theme.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const defined = new Set([...read('css/tokens.css').matchAll(/^\s*(--armature-[\w-]+):/gm)].map((m) => m[1]));
  const used = new Set([...css.matchAll(/var\((--armature-[\w-]+)\)/g)].map((m) => m[1]));
  assert.deepEqual([...used].filter((name) => !defined.has(name)), []);
  // Spacing is Tailwind's own 4 px scale, and motion has no utility yet.
  const left = [...defined].filter((name) => !used.has(name) && !/-(space|motion)-/.test(name));
  assert.deepEqual(left, []);
});

test('Tailwind compiles the theme, and its utilities use our values', async () => {
  const require = createRequire(import.meta.url);
  const loadStylesheet = async (id, base) => {
    const path = id === 'tailwindcss' ? require.resolve('tailwindcss/index.css') : resolve(base, id);
    return { path, base: dirname(path), content: readFileSync(path, 'utf8') };
  };
  const { build } = await compile("@import 'tailwindcss'; @import './css/theme.css';", { base: root, loadStylesheet });
  const css = build(['bg-ground', 'bg-primary', 'text-ok-text', 'text-meta', 'rounded-control', 'dark:bg-surface', 'bg-graph-needs']);
  for (const expected of [
    /\.bg-ground \{\s*background-color: var\(--armature-ground\)/,
    /\.bg-primary \{\s*background-color: var\(--primary\)/,
    /\.text-ok-text \{\s*color: var\(--armature-ok-text\)/,
    /\.text-meta \{\s*font-size: var\(--armature-text-meta\);\s*line-height: [^;]*var\(--armature-text-meta-line\)/,
    /\.rounded-control \{\s*border-radius: var\(--armature-radius-control\)/,
    /\.bg-graph-needs \{\s*background-color: var\(--armature-graph-needs\)/,
  ]) assert.match(css, expected);
  assert.match(css, /prefers-color-scheme: dark[\s\S]*:not\(\.light, \.light \*\)/);
});
