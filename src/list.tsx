import type { ComponentProps, ReactNode } from 'react';
import { cn } from './cn.ts';
import { Mark, Status, type Tone, type WorkMark } from './status.tsx';

export type ListProps = {
  /** What it is a list of, for screen readers: "Items". */
  label: string;
  className?: string;
  /** ListRows. */
  children: ReactNode;
};

/** A list of records, for the pane on `ground`. */
export function List({ label, className, children }: ListProps) {
  return (
    // The role is said again because Safari drops it from a list with no bullets.
    <ul role="list" aria-label={label} className={cn('flex flex-col gap-1', className)}>
      {children}
    </ul>
  );
}

export type ListRowProps = Omit<ComponentProps<'button'>, 'children' | 'name'> & {
  name: string;
  status?: { tone: Tone; label: string };
  /** The rest of the quiet second line: "Analyze", "Placed once". */
  details?: readonly string[];
  /** Work on it that is not committed or not sent. */
  mark?: WorkMark;
  /** It is the record that is open. */
  selected?: boolean;
};

/** One record in a List: its name, then what is known about it. */
export function ListRow({ name, status, details = [], mark, selected = false, className, type = 'button', ...props }: ListRowProps) {
  return (
    <li>
      <button
        data-slot="list-row"
        type={type}
        aria-current={selected ? 'true' : undefined}
        className={cn(
          'flex w-full flex-col gap-1 rounded-control p-2 text-left text-ink',
          'transition-colors duration-(--armature-motion-answer) ease-(--armature-motion-answer-easing) motion-reduce:transition-none',
          // The ring is inside the row, where a scrolling pane cannot cut it off.
          'focus-visible:-outline-offset-2',
          selected ? 'bg-selected' : 'hover:bg-surface',
          className,
        )}
        {...props}
      >
        <span className={cn('max-w-full wrap-break-word', selected ? 'text-body-strong' : 'text-body')}>{name}</span>
        {(status || details.length > 0) && (
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-meta text-ink-muted">
            {status && <Status tone={status.tone}>{status.label}</Status>}
            {details.map((detail) => (
              <span key={detail}>{detail}</span>
            ))}
          </span>
        )}
        {mark && <Mark kind={mark} />}
      </button>
    </li>
  );
}
