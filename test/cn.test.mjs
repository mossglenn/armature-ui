import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { twMerge } from 'tailwind-merge';
import { CORNERS, TEXT_SIZES, cn } from '../src/cn.ts';

const theme = readFileSync(new URL('../css/theme.css', import.meta.url), 'utf8');
const names = (pattern) => [...theme.matchAll(pattern)].map((m) => m[1]).filter((name) => !name.includes('--')).sort();

test('cn knows every size and corner in theme.css', () => {
  assert.deepEqual([...TEXT_SIZES].sort(), names(/^ {2}--text-([a-z-]+): /gm));
  assert.deepEqual([...CORNERS, 'lg', 'md', 'sm', 'xl'].sort(), names(/^ {2}--radius-([a-z]+): /gm));
});

test('cn keeps a size when a color follows it', () => {
  // The control: tailwind-merge alone loses it.
  assert.equal(twMerge('text-meta text-ink-muted'), 'text-ink-muted');
  for (const size of TEXT_SIZES) assert.equal(cn(`text-${size}`, 'text-ink-muted'), `text-${size} text-ink-muted`);
});

test('cn lets the later of two sizes, colors or corners win', () => {
  assert.equal(cn('text-body', 'text-meta'), 'text-meta');
  assert.equal(cn('text-ink', 'text-danger'), 'text-danger');
  assert.equal(cn('rounded-control', 'rounded-panel'), 'rounded-panel');
});
