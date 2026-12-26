import type { ComponentProps, ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { cn } from './cn.ts';

/*
 * shadcn/ui's button (radix-nova), with our own kinds in place of its six.
 *
 * What was taken out, and why:
 * - Its own focus ring: theme.css draws one ring on everything a keyboard
 *   reaches, so there is no `outline-none` here.
 * - The one-pixel drop when pressed, and the half-transparent disabled look:
 *   DESIGN.md has nothing move, and gives disabled its own color.
 * - Its extra sizes: DESIGN.md has one height, 32 px.
 *
 * Every kind keeps a border, a clear one where none shows, so all are the same
 * size and Windows' high-contrast mode can outline them.
 */
export const buttonVariants = cva(
  [
    'inline-flex h-8 shrink-0 items-center justify-center gap-2 rounded-control border border-transparent',
    'text-body-strong whitespace-nowrap select-none',
    'transition-colors duration-(--armature-motion-answer) ease-(--armature-motion-answer-easing) motion-reduce:transition-none',
    'disabled:cursor-default disabled:text-rule-strong',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground hover:bg-primary-hover disabled:border-rule disabled:bg-transparent',
        secondary: 'border-control bg-surface text-ink hover:bg-selected disabled:border-rule disabled:bg-transparent',
        quiet: 'text-ink-muted hover:bg-selected hover:text-ink disabled:bg-transparent disabled:text-rule-strong',
        destructive:
          'border-control bg-surface text-danger hover:bg-selected disabled:border-rule disabled:bg-transparent',
        // For the step that confirms, in RemoveDialog, and nowhere else.
        'destructive-confirm':
          'bg-danger text-primary-foreground hover:bg-danger-hover disabled:border-rule disabled:bg-transparent',
      },
      shape: {
        text: 'px-3',
        icon: 'w-8',
      },
    },
    defaultVariants: { variant: 'secondary', shape: 'text' },
  },
);

type Variant = NonNullable<VariantProps<typeof buttonVariants>['variant']>;

export type ButtonProps = ComponentProps<'button'> & {
  /** Secondary unless said otherwise: a pane has one primary button at most. */
  variant?: Variant;
  /** Puts the look on the one child instead, for a link that goes somewhere. */
  asChild?: boolean;
};

export function Button({ variant = 'secondary', asChild = false, className, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button';
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      // A plain <button> in a form submits it. Ours does only when told to.
      type={asChild ? type : (type ?? 'button')}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}

export type IconButtonProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label' | 'title'> & {
  /** What it does, in words: read by screen readers, and shown on hover. */
  label: string;
  variant?: Variant;
  /** The icon. */
  children: ReactNode;
};

/** An icon alone. Apart from Button so that TypeScript refuses one with no name. */
export function IconButton({ label, variant = 'quiet', className, type = 'button', ...props }: IconButtonProps) {
  return (
    <button
      data-slot="icon-button"
      data-variant={variant}
      type={type}
      aria-label={label}
      title={label}
      className={cn(buttonVariants({ variant, shape: 'icon' }), className)}
      {...props}
    />
  );
}
