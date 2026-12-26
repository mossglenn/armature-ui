/** What a status says, in the visual language's four tones. */
export type Tone = 'ok' | 'warn' | 'bad' | 'neutral';

const SHAPES: Record<Tone, string> = {
  ok: 'M5 13l4 4L19 7',
  warn: 'M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14',
  bad: 'M6 6l12 12M18 6L6 18',
  neutral: 'M5 12h14',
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
