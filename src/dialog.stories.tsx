import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Trash2 } from 'lucide-react';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';
import { Button, IconButton } from './button.tsx';
import { Dialog, DialogClose, RemoveDialog } from './dialog.tsx';
import { TextField } from './field.tsx';

const onSave = fn();
const meta = {
  title: 'Dialog',
  component: Dialog,
  args: {
    trigger: <Button>Rename…</Button>,
    title: 'Rename this item',
    children: <TextField label="Name" defaultValue="Identifying training data bias" />,
    actions: (
      <DialogClose>
        <Button variant="primary" onClick={onSave}>Rename</Button>
      </DialogClose>
    ),
  },
  // Pointed at the dialog, since Radix hides the page behind it.
  parameters: { a11y: { context: '[role=dialog], [role=alertdialog]' } },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

const gone = (role: string) => waitFor(() => expect(screen.queryByRole(role)).toBeNull());

export const Form: Story = {
  play: async ({ canvas }) => {
    onSave.mockClear();
    const trigger = canvas.getByRole('button', { name: 'Rename…' });
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    // The focus goes in, and stays in.
    await waitFor(() => expect(screen.getByLabelText('Name')).toHaveFocus());
    await userEvent.tab();
    await expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
    await userEvent.tab();
    await userEvent.tab();
    await expect(screen.getByLabelText('Name')).toHaveFocus();
    // The page behind does not close it. Escape does, and the focus comes back.
    await userEvent.click(document.querySelector('[data-slot=dialog]')!.previousElementSibling!, { pointerEventsCheck: 0 });
    await new Promise((done) => setTimeout(done, 100));
    await expect(screen.getByRole('dialog', { name: 'Rename this item' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await gone('dialog');
    await waitFor(() => expect(trigger).toHaveFocus());
    // The action runs, and closes it.
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole('button', { name: 'Rename' }));
    await gone('dialog');
    await expect(onSave).toHaveBeenCalledOnce();
    // Left open, for the accessibility check.
    await userEvent.click(trigger);
    await screen.findByRole('dialog');
  },
};

/** Longer than the window: it scrolls inside, and never runs off the screen. */
export const Long: Story = {
  args: {
    trigger: <Button>What will be sent…</Button>,
    title: 'What will be sent',
    description: 'Every commit on this computer that the instance does not have.',
    cancelLabel: 'Close',
    actions: undefined,
    children: (
      <div tabIndex={0} role="group" aria-label="Commits">
        {Array.from({ length: 60 }, (_, i) => <p key={i}>Revise the feedback on option {i + 1}</p>)}
      </div>
    ),
  },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button'));
    const dialog = await screen.findByRole('dialog');
    await expect(dialog).toHaveAccessibleDescription('Every commit on this computer that the instance does not have.');
    const box = dialog.getBoundingClientRect();
    await expect(box.top).toBeGreaterThanOrEqual(0);
    await expect(box.bottom).toBeLessThanOrEqual(window.innerHeight);
  },
};

/** Says what goes and what stays, and starts on Cancel. */
export const Remove: Story = {
  render: function Remove() {
    const [options, setOptions] = useState(['a', 'b', 'c']);
    const heading = useRef<HTMLHeadingElement>(null);
    return (
      <div className="w-60">
        <h2 ref={heading} tabIndex={-1} className="text-heading">Options</h2>
        {options.map((option) => (
          <div key={option} className="flex items-center justify-between">
            Option {option}
            <RemoveDialog
              trigger={<IconButton label={`Remove option ${option}`}><Trash2 /></IconButton>}
              title={`Remove option ${option}?`}
              goes="Its text, its feedback and the misconception it targets are removed from this item."
              stays="Earlier commits keep them, because the record keeps every state of the design."
              onConfirm={() => setOptions(options.filter((other) => other !== option))}
              focusAfter={heading}
            />
          </div>
        ))}
      </div>
    );
  },
  play: async ({ canvas }) => {
    const ask = () => canvas.getByRole('button', { name: 'Remove option b' });
    await userEvent.click(ask());
    const dialog = await screen.findByRole('alertdialog', { name: 'Remove option b?' });
    await expect(dialog).toHaveAccessibleDescription(/are removed from this item\..*Earlier commits keep them/);
    // A stray Enter removes nothing.
    await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await gone('alertdialog');
    await waitFor(() => expect(ask()).toHaveFocus());
    // Its button goes with option b, so the focus is sent to the heading.
    await userEvent.click(ask());
    await userEvent.click(await screen.findByRole('button', { name: 'Remove' }));
    await gone('alertdialog');
    await expect(canvas.queryByText('Option b')).toBeNull();
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Options' })).toHaveFocus());
    await userEvent.click(canvas.getByRole('button', { name: 'Remove option c' }));
    await screen.findByRole('alertdialog');
  },
};
