import type { ComponentProps } from 'react';
import { cn } from './cn.ts';

export type CheckboxProps = Omit<ComponentProps<'input'>, 'type' | 'aria-label' | 'children'> & {
  /** Beside the box, and part of what can be pressed. */
  label: string;
  /** For the box and its label together. */
  className?: string;
};

/*
 * A yes or a no. The browser's own checkbox underneath, for its keyboard and
 * its place in a form, drawn as ours so that its border can be seen in both
 * themes. In Windows' high-contrast mode it goes back to the browser's.
 */
export function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <label
      data-slot="checkbox"
      className={cn(
        'inline-flex min-h-6 items-start gap-2 self-start py-0.5 text-body text-ink select-none has-disabled:text-rule-strong',
        className,
      )}
    >
      <span className="relative my-0.5 grid size-4 shrink-0">
        <input
          type="checkbox"
          className={cn(
            'peer size-4 appearance-none rounded-chip border border-control bg-surface forced-colors:appearance-auto',
            'transition-colors duration-(--armature-motion-answer) ease-(--armature-motion-answer-easing) motion-reduce:transition-none',
            'hover:bg-selected checked:border-primary checked:bg-primary checked:hover:border-primary-hover checked:hover:bg-primary-hover',
            'disabled:border-rule disabled:bg-transparent disabled:checked:border-rule disabled:checked:bg-transparent',
          )}
          {...props}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute inset-0.5 size-3 text-primary-foreground opacity-0 peer-checked:opacity-100 peer-disabled:text-rule-strong forced-colors:hidden"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </span>
      {label}
    </label>
  );
}
