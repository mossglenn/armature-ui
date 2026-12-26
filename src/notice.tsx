import { Button } from './button.tsx';
import { cn } from './cn.ts';
import { StatusShape } from './status.tsx';

export type NoticeProps = {
  /** One sentence. */
  children: string;
  /** Something has gone wrong. Leave it out for anything that is only news. */
  problem?: boolean;
  /** The one thing a person can do about it. There is no room for a second. */
  action?: { label: string; onClick: () => void };
  className?: string;
};

/*
 * Says one thing, in the page. Screen readers say it when it appears: at once
 * for a problem, and otherwise when they next pause.
 */
export function Notice({ children, problem = false, action, className }: NoticeProps) {
  return (
    <div
      data-slot="notice"
      role={problem ? 'alert' : 'status'}
      className={cn(
        'flex flex-wrap items-center gap-x-4 gap-y-2 rounded-panel border border-rule bg-ground px-4 py-2 text-body text-ink',
        problem && 'border-danger',
        className,
      )}
    >
      <p className="flex min-w-0 flex-[1_1_16rem] items-start gap-2 py-1.5">
        {problem && (
          <span className="mt-1 text-danger">
            <StatusShape tone="bad" />
          </span>
        )}
        <span className="min-w-0 wrap-break-word">{children}</span>
      </p>
      {action && <Button onClick={action.onClick}>{action.label}</Button>}
    </div>
  );
}
