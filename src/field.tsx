import { useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react';
import { cva } from 'class-variance-authority';
import { cn } from './cn';
import { StatusShape } from './status';

/*
 * What every field has: a label, the control, and a message when something is
 * wrong. TextField, TextArea and Select are all built on it.
 */
export type FieldProps = {
  /** Shown above the control. Required, since every field has a name. */
  label: string;
  /** For a control whose name is already on the page, such as a section's
      heading. Screen readers still read the label. */
  labelHidden?: boolean;
  /** What is wrong, in words. Its presence marks the control as wrong. */
  error?: string;
  /** For the whole field, label included: its place in a layout. */
  className?: string;
};

type ControlProps = {
  id: string;
  'aria-invalid': true | undefined;
  'aria-describedby': string | undefined;
};

export function Field({
  label,
  labelHidden,
  error,
  className,
  id,
  children,
}: FieldProps & { id?: string; children: (control: ControlProps) => ReactNode }) {
  const made = useId();
  const controlId = id ?? made;
  const errorId = `${controlId}-error`;
  return (
    <div data-slot="field" className={cn('flex min-w-0 flex-col gap-1', className)}>
      <label htmlFor={controlId} className={cn('text-meta text-ink-muted', labelHidden && 'sr-only')}>
        {label}
      </label>
      {children({
        id: controlId,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="flex items-start gap-1.5 text-meta text-danger [&>svg]:mt-0.75">
          <StatusShape tone="bad" />
          {error}
        </p>
      )}
    </div>
  );
}

/** The box around a control: shared, so that a menu beside a field matches it. */
export const controlBox = [
  'rounded-control border border-control bg-surface text-ink',
  'transition-colors duration-(--armature-motion-answer) ease-(--armature-motion-answer-easing) motion-reduce:transition-none',
  'aria-invalid:border-danger',
  'disabled:cursor-default disabled:border-rule disabled:bg-transparent disabled:text-rule-strong',
];

const textBox = cva(
  [controlBox, 'block w-full min-w-0 px-3 placeholder:text-ink-muted read-only:border-rule read-only:bg-transparent disabled:placeholder:text-rule-strong'],
  {
    variants: {
      text: { body: 'text-body', content: 'text-content' },
      lines: { one: '', several: 'resize-y' },
    },
    compoundVariants: [
      { lines: 'one', text: 'body', className: 'h-8' },
      { lines: 'one', text: 'content', className: 'h-10' },
      { lines: 'several', text: 'body', className: 'py-2' },
      // One line of it is as tall as the one-line field.
      { lines: 'several', text: 'content', className: 'py-1.25' },
    ],
  },
);

type TextProps = FieldProps & {
  /** `content` for words a learner will read, which are larger than the app's own. */
  text?: 'body' | 'content';
};

export type TextFieldProps = TextProps & Omit<ComponentProps<'input'>, 'aria-label'>;

/** One line of text. */
export function TextField({ label, labelHidden, error, className, id, text = 'body', type = 'text', ...props }: TextFieldProps) {
  return (
    <Field {...{ label, labelHidden, error, className, id }}>
      {(control) => <input type={type} className={textBox({ text, lines: 'one' })} {...props} {...control} />}
    </Field>
  );
}

export type TextAreaProps = TextProps & Omit<ComponentProps<'textarea'>, 'aria-label'>;

/** Makes a box taller when its text no longer fits. It never makes one shorter, since a person may have made it taller. */
const fit = (box: HTMLTextAreaElement | null) => {
  if (!box || box.scrollHeight <= box.clientHeight) return;
  box.style.height = `${box.scrollHeight + box.offsetHeight - box.clientHeight}px`;
};

function GrowingTextArea({ ref, onInput, ...props }: ComponentProps<'textarea'>) {
  const box = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => box.current!);
  // When it appears, and whenever the tool changes its text.
  useLayoutEffect(() => fit(box.current), [props.value]);
  // A narrower box wraps its text onto more lines.
  useEffect(() => {
    const watcher = new ResizeObserver(() => fit(box.current));
    watcher.observe(box.current!);
    return () => watcher.disconnect();
  }, []);
  return (
    <textarea
      ref={box}
      onInput={(event) => {
        fit(event.currentTarget);
        onInput?.(event);
      }}
      {...props}
    />
  );
}

/** Several lines. `rows` is where it starts: it grows with its text, and a person can make it taller. */
export function TextArea({ label, labelHidden, error, className, id, text = 'body', rows = 2, ...props }: TextAreaProps) {
  return (
    <Field {...{ label, labelHidden, error, className, id }}>
      {(control) => <GrowingTextArea rows={rows} className={textBox({ text, lines: 'several' })} {...props} {...control} />}
    </Field>
  );
}
