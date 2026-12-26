import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/*
 * Joins class names, the later one winning where two set the same thing.
 *
 * tailwind-merge has to be told our own size and corner names. Without them it
 * takes `text-meta` for a color, and drops it when `text-ink-muted` follows.
 * A test holds these lists to css/theme.css.
 */
export const TEXT_SIZES = ['record-title', 'heading', 'content', 'body', 'body-strong', 'meta', 'mono'];
export const CORNERS = ['chip', 'control', 'panel'];

const merge = extendTailwindMerge({ extend: { theme: { text: TEXT_SIZES, radius: CORNERS } } });

export function cn(...classes: ClassValue[]): string {
  return merge(clsx(classes));
}
