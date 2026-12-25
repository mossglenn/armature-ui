/**
 * Writes css/tokens.css from the values at the top of DESIGN.md, so the two
 * cannot disagree. `--check` writes nothing and fails if the file is not what
 * DESIGN.md says (CI). Never edit css/tokens.css by hand.
 *
 * The themes: light by default, dark when the computer is set to dark. A
 * `.light` or `.dark` class on any element settles the theme inside it, which
 * is how a tool offers its own switch and how the viewer's figures stay light.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';

const file = (path) => new URL(`../${path}`, import.meta.url);

/** The values in DESIGN.md's opening block. */
export function readDesign(text = readFileSync(file('DESIGN.md'), 'utf8')) {
  const block = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!block) throw new Error('DESIGN.md has no opening block of values');
  return parse(block[1]);
}

/** Every color of one theme, the graph's included. */
export const themeColors = (design, theme) => ({
  ...design.colors[theme],
  ...design.colors[`graph-${theme}`],
});

const FALLBACK = {
  Geist: "Geist, system-ui, -apple-system, 'Segoe UI', sans-serif",
  'Geist Mono': "'Geist Mono', ui-monospace, 'SF Mono', Menlo, monospace",
};

export function buildTokens(design) {
  const { colors, typography, rounded, spacing, motion } = design;
  const light = themeColors(design, 'light');
  const dark = themeColors(design, 'dark');

  const missing = [
    ...Object.keys(light).filter((name) => !(name in dark)),
    ...Object.keys(dark).filter((name) => !(name in light)),
  ];
  if (missing.length) throw new Error(`Colors in one theme only: ${missing.join(', ')}`);

  const line = (name, value, indent) => `${indent}--armature-${name}: ${value};`;
  const palette = (set, indent = '  ') =>
    Object.entries(set).map(([name, value]) => line(name, value.toLowerCase(), indent));

  const type = Object.entries(typography).flatMap(([name, style]) => [
    line(`text-${name}`, style.fontSize, '  '),
    line(`text-${name}-line`, style.lineHeight, '  '),
    line(`text-${name}-weight`, style.fontWeight, '  '),
    ...(style.letterSpacing ? [line(`text-${name}-tracking`, style.letterSpacing, '  ')] : []),
  ]);
  const families = new Set(Object.values(typography).map((style) => style.fontFamily));
  for (const family of families) if (!FALLBACK[family]) throw new Error(`No fallback for the font ${family}`);

  return [
    '/* Generated from DESIGN.md by scripts/build-tokens.mjs. Do not edit: run `pnpm build`. */',
    '',
    ':root {',
    '  /* The same in both themes */',
    line('section', colors.section.toLowerCase(), '  '),
    line('section-line', colors['section-line'].toLowerCase(), '  '),
    line('font-text', FALLBACK.Geist, '  '),
    line('font-mono', FALLBACK['Geist Mono'], '  '),
    ...type,
    ...Object.entries(rounded).map(([name, value]) => line(`radius-${name}`, value, '  ')),
    ...Object.entries(spacing).map(([name, value]) => line(`space-${name}`, value, '  ')),
    ...Object.entries(motion).flatMap(([name, m]) => [
      line(`motion-${name}`, m.duration, '  '),
      line(`motion-${name}-easing`, m.timingFunction, '  '),
    ]),
    '}',
    '',
    ':root,',
    '.light {',
    '  color-scheme: light;',
    ...palette(light),
    '}',
    '',
    '@media (prefers-color-scheme: dark) {',
    '  :root:not(.light) {',
    '    color-scheme: dark;',
    ...palette(dark, '    '),
    '  }',
    '}',
    '',
    '.dark {',
    '  color-scheme: dark;',
    ...palette(dark),
    '}',
    '',
  ].join('\n');
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const css = buildTokens(readDesign());
  const target = file('css/tokens.css');
  if (process.argv.includes('--check')) {
    let current = '';
    try {
      current = readFileSync(target, 'utf8');
    } catch {}
    if (current !== css) {
      console.error('css/tokens.css is not what DESIGN.md says. Run `pnpm build` and commit the result.');
      process.exit(1);
    }
    console.log('css/tokens.css matches DESIGN.md.');
  } else {
    writeFileSync(target, css);
    console.log('Wrote css/tokens.css.');
  }
}
