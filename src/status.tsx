import type { ReactNode } from 'react';
import { cn } from './cn.ts';

/** What a status says, in the visual language's four tones. */
export type Tone = 'ok' | 'warn' | 'bad' | 'neutral';

const SHAPES: Record<Tone, string> = {
  ok: 'M5 13l4 4L19 7',
  warn: 'M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14',
  bad: 'M6 6l12 12M18 6L6 18',
  neutral: 'M5 12h14',
};

/** A tone's fill and the ink on it: for the open record. */
export const TONE_FILL: Record<Tone, string> = {
  ok: 'bg-ok text-ok-ink',
  warn: 'bg-warn text-warn-ink',
  bad: 'bg-bad text-bad-ink',
  neutral: 'bg-neutral text-neutral-ink',
};

/** A tone as text: for lists and tables. */
export const TONE_TEXT: Record<Tone, string> = {
  ok: 'text-ok-text',
  warn: 'text-warn-text',
  bad: 'text-bad-text',
  neutral: 'text-neutral-text',
};

/*
 * The shape that goes with a tone: a check, an open circle, a cross, a dash.
 * With red-green color blindness the colors are nearly the same, so a tone is
 * never shown without it, or without its word.
 */
export function StatusShape({ tone }: { tone: Tone }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3 shrink-0"
    >
      <path d={SHAPES[tone]} />
    </svg>
  );
}

const line = 'inline-flex items-center gap-1.25 text-meta';

export type StatusProps = {
  tone: Tone;
  /** For the open record. In a list or a table, leave it as text. */
  filled?: boolean;
  /** The status in words: "In review". */
  children: string;
  className?: string;
};

/** A record's status. To let a person change it, use Select with tones. */
export function Status({ tone, filled = false, children, className }: StatusProps) {
  return (
    <span
      data-slot="status"
      className={cn(line, filled ? ['rounded-chip px-1.75 py-px', TONE_FILL[tone]] : TONE_TEXT[tone], className)}
    >
      <StatusShape tone={tone} />
      {children}
    </span>
  );
}

export type WorkMark = 'uncommitted' | 'unsent';

export type MarkProps = { className?: string } & (
  | {
      kind: WorkMark;
      /** In place of "Not committed yet" or "Not sent yet", as for a count. */
      children?: ReactNode;
    }
  | {
      kind: 'empty';
      /** What is not filled in: "No stated purpose". */
      children: ReactNode;
    }
);

const WORDS = { uncommitted: 'Not committed yet', unsent: 'Not sent yet', empty: '' };

/*
 * The marks that are not statuses, so they take no color: a dot for an edit
 * still on this computer, an arrow for a commit that has not left it, and a
 * dashed square for something not filled in, which is empty and not wrong.
 */
export function Mark({ kind, children, className }: MarkProps) {
  return (
    <span data-slot="mark" className={cn(line, kind === 'empty' ? 'text-ink-muted' : 'text-ink', className)}>
      <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-3 shrink-0">
        {kind === 'uncommitted' && <circle cx="6" cy="6" r="3.5" fill="currentColor" stroke="none" />}
        {kind === 'unsent' && <path d="M6 10.5v-9M2.5 5L6 1.5L9.5 5" strokeLinecap="round" strokeLinejoin="round" />}
        {kind === 'empty' && <rect x="1.5" y="1.5" width="9" height="9" rx="1.5" strokeDasharray="2.4 1.8" />}
      </svg>
      {children ?? WORDS[kind]}
    </span>
  );
}
