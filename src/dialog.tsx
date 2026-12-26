import type { ReactElement, ReactNode, RefObject } from 'react';
import { AlertDialog as RadixAlert, Dialog as Radix } from 'radix-ui';
import { Button } from './button.tsx';

// Graphite over the page: `ink` in the light theme, `ground` in the dark, where
// it has to be stronger to show at all. No animation: DESIGN.md has nothing move.
const dim = 'fixed inset-0 z-50 bg-ink/40 dark:bg-ground/70';
const panel = [
  'fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2',
  'flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-120 flex-col gap-4 overflow-y-auto',
  'rounded-panel border border-rule-strong bg-surface p-6 text-body text-ink outline-none',
].join(' ');
const buttons = 'mt-2 flex flex-wrap justify-end gap-2';

export type DialogProps = {
  /** The button that opens it. Focus comes back here when it closes. */
  trigger: ReactElement;
  title: string;
  /** Under the title, and read by screen readers with it. */
  description?: string;
  children?: ReactNode;
  /** Beside Cancel, which is always there. Put DialogClose around one that closes. */
  actions?: ReactNode;
  /** The way out, in words: "Close" when there is nothing to cancel. */
  cancelLabel?: string;
  /** To open or close it from code, as when saving has worked. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/*
 * A question or a short form, over the page. Radix keeps the focus inside and
 * closes it on Escape. Pressing the page behind does not close it, so that
 * typed text is not lost by a slip.
 */
export function Dialog({
  trigger,
  title,
  description,
  children,
  actions,
  cancelLabel = 'Cancel',
  open,
  onOpenChange,
}: DialogProps) {
  return (
    <Radix.Root open={open} onOpenChange={onOpenChange}>
      <Radix.Trigger asChild>{trigger}</Radix.Trigger>
      <Radix.Portal>
        <Radix.Overlay className={dim} />
        <Radix.Content
          data-slot="dialog"
          className={panel}
          onInteractOutside={(event) => event.preventDefault()}
          // Said outright when there is none, or Radix warns that it is missing.
          {...(description ? {} : { 'aria-describedby': undefined })}
        >
          <div className="flex flex-col gap-1">
            <Radix.Title className="text-heading">{title}</Radix.Title>
            {description && <Radix.Description className="text-ink-muted">{description}</Radix.Description>}
          </div>
          {children}
          <div className={buttons}>
            <Radix.Close asChild>
              <Button>{cancelLabel}</Button>
            </Radix.Close>
            {actions}
          </div>
        </Radix.Content>
      </Radix.Portal>
    </Radix.Root>
  );
}

/** Around a button in a Dialog's actions that also closes it. */
export function DialogClose({ children }: { children: ReactElement }) {
  return <Radix.Close asChild>{children}</Radix.Close>;
}

export type RemoveDialogProps = {
  /** The button that asks. Give it the destructive kind, or an icon. */
  trigger: ReactElement;
  /** The question, naming the thing: "Remove option b?" */
  title: string;
  /** What is removed. */
  goes: string;
  /** What is not, and why. Required: DESIGN.md, Voice. */
  stays: string;
  /** The button that does it, in the same word as the question. */
  confirmLabel?: string;
  onConfirm: () => void;
  /** Where the focus goes afterward, since the trigger often goes with the
      thing removed. Without it, a keyboard would be sent back to the top. */
  focusAfter: RefObject<HTMLElement | null>;
};

/** Asks before removing something. Starts on Cancel, so a stray Enter removes nothing. */
export function RemoveDialog({
  trigger,
  title,
  goes,
  stays,
  confirmLabel = 'Remove',
  onConfirm,
  focusAfter,
}: RemoveDialogProps) {
  return (
    <RadixAlert.Root>
      <RadixAlert.Trigger asChild>{trigger}</RadixAlert.Trigger>
      <RadixAlert.Portal>
        <RadixAlert.Overlay className={dim} />
        <RadixAlert.Content data-slot="remove-dialog" className={panel}>
          <RadixAlert.Title className="text-heading">{title}</RadixAlert.Title>
          <RadixAlert.Description asChild>
            <div className="flex flex-col gap-2">
              <p>{goes}</p>
              <p>{stays}</p>
            </div>
          </RadixAlert.Description>
          <div className={buttons}>
            <RadixAlert.Cancel asChild>
              <Button>Cancel</Button>
            </RadixAlert.Cancel>
            <RadixAlert.Action asChild>
              <Button
                variant="destructive-confirm"
                onClick={() => {
                  onConfirm();
                  // After Radix has let go of the focus.
                  setTimeout(() => focusAfter.current?.focus());
                }}
              >
                {confirmLabel}
              </Button>
            </RadixAlert.Action>
          </div>
        </RadixAlert.Content>
      </RadixAlert.Portal>
    </RadixAlert.Root>
  );
}
