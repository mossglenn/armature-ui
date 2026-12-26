import { ChevronDown } from 'lucide-react';
import { Select as Radix } from 'radix-ui';
import { cn } from './cn';
import { Field, controlBox, type FieldProps } from './field';
import { StatusShape, TONE_FILL, TONE_TEXT, type Tone } from './status';

export type SelectOption<Value extends string = string> = {
  /** Can be empty, for a choice of none. */
  value: Value;
  /** The word a person reads: "In review", never the code's InReview. */
  label: string;
  /** Makes the option a status, shown with its color and shape. */
  tone?: Tone;
  disabled?: boolean;
};

export type SelectProps<Value extends string = string> = FieldProps & {
  options: readonly SelectOption<Value>[];
  /** None chosen yet when left out, and `placeholder` shows. */
  value?: Value;
  onValueChange: (value: Value) => void;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
};

// Radix keeps '' for "nothing chosen" and throws on an option that has it, so
// each value goes to Radix with a mark in front and comes back without it.
const toRadix = (value: string) => `=${value}`;
const fromRadix = (value: string) => value.slice(1);

/*
 * A choice from a list, on Radix's select, which brings the keyboard: arrows,
 * typing the first letters, Escape.
 *
 * The chosen option has the accent line and the heavier weight, not the usual
 * check, because a check here means Approved.
 *
 * The list is drawn at the end of <body>, so a theme class has to be on <html>
 * to reach it.
 */
export function Select<Value extends string>({
  label,
  labelHidden,
  error,
  className,
  id,
  options,
  value,
  onValueChange,
  placeholder,
  disabled,
}: SelectProps<Value>) {
  const chosen = options.find((option) => option.value === value);
  const tone = disabled ? undefined : chosen?.tone;
  return (
    <Field {...{ label, labelHidden, error, className, id }}>
      {(control) => (
        // '' and not undefined: Radix would otherwise start to keep the value itself.
        <Radix.Root
          value={chosen ? toRadix(chosen.value) : ''}
          onValueChange={(next) => {
            // Radix can say '' by itself, inside a form. No person chose that.
            if (next !== '') onValueChange(fromRadix(next) as Value);
          }}
          disabled={disabled}
        >
          <Radix.Trigger
            {...control}
            data-slot="select"
            className={cn(
              controlBox,
              'flex h-8 max-w-full items-center [&>span]:min-w-0 gap-2 self-start pr-2 pl-3 text-body select-none',
              // On the open record a status is filled; in the list below it is text.
              tone ? [TONE_FILL[tone], 'hover:border-ink'] : 'hover:bg-selected',
              !chosen && !disabled && 'text-ink-muted',
            )}
          >
            <Radix.Value placeholder={placeholder}>
              <span className="flex min-w-0 items-center gap-1.5">
                {chosen?.tone && <StatusShape tone={chosen.tone} />}
                <span className="truncate">{chosen?.label}</span>
              </span>
            </Radix.Value>
            <ChevronDown aria-hidden className="ml-auto size-4 shrink-0" />
          </Radix.Trigger>
          <Radix.Portal>
            <Radix.Content
              position="popper"
              sideOffset={4}
              className="z-50 max-h-(--radix-select-content-available-height) max-w-(--radix-select-content-available-width) min-w-(--radix-select-trigger-width) overflow-hidden rounded-panel border border-rule-strong bg-surface text-body text-ink"
            >
              <Radix.Viewport className="p-1">
                {options.map((option) => (
                  <Radix.Item
                    key={option.value}
                    value={toRadix(option.value)}
                    disabled={option.disabled}
                    className={cn(
                      'relative flex min-h-8 items-center gap-1.5 rounded-control py-1.5 pr-3 pl-3 text-body outline-none select-none',
                      'data-highlighted:bg-selected data-[state=checked]:text-body-strong',
                      'data-[state=checked]:before:absolute data-[state=checked]:before:inset-y-1.5 data-[state=checked]:before:left-0 data-[state=checked]:before:w-0.5 data-[state=checked]:before:bg-primary',
                      option.tone && TONE_TEXT[option.tone],
                      'data-disabled:text-rule-strong',
                    )}
                  >
                    {option.tone && <StatusShape tone={option.tone} />}
                    <Radix.ItemText>{option.label}</Radix.ItemText>
                  </Radix.Item>
                ))}
              </Radix.Viewport>
            </Radix.Content>
          </Radix.Portal>
        </Radix.Root>
      )}
    </Field>
  );
}
