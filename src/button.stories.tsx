import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from 'lucide-react';
import { expect, fn, userEvent } from 'storybook/test';
import { Button, IconButton } from './button.tsx';

const meta = {
  title: 'Button',
  component: Button,
  args: { children: 'Add option', onClick: fn() },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

/** One to a pane at most, for the thing the pane is for. */
export const Primary: Story = {
  args: { variant: 'primary', children: 'New item' },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: 'New item' });
    // The size and weight survive `cn`, which could take them for a color.
    await expect(button).toHaveStyle({ height: '32px', fontSize: '14px', fontWeight: '500' });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    // The style too: with no ring drawn, Chrome still reports a width.
    await expect(button).toHaveStyle({ outlineStyle: 'solid', outlineWidth: '2px', outlineOffset: '2px' });
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

/** The ordinary button, and what you get without asking. */
export const Secondary: Story = {};

/** Text alone, for an action repeated down a page, such as Edit on each part. */
export const Quiet: Story = { args: { variant: 'quiet', children: 'Edit' } };

/** Asks for something to be removed. A dialog confirms it. */
export const Destructive: Story = { args: { variant: 'destructive', children: 'Remove item…' } };

/** The step that confirms a removal. RemoveDialog has it; nothing else should. */
export const DestructiveConfirm: Story = { args: { variant: 'destructive-confirm', children: 'Remove' } };

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Plus aria-hidden /> Add option
      </>
    ),
  },
};

/** Nothing to do now. A keyboard passes over it. */
export const Disabled: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      <Button {...args} disabled variant="primary">New item</Button>
      <Button {...args} disabled>Add option</Button>
      <Button {...args} disabled variant="quiet">Edit</Button>
      <Button {...args} disabled variant="destructive">Remove item…</Button>
      <Button {...args}>Next in line</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Next in line' })).toHaveFocus();
  },
};

/** An icon alone always has a name, which also shows when the pointer rests on it. */
export const IconAlone: Story = {
  render: () => (
    <div className="flex gap-1">
      <IconButton label="Rename"><Pencil /></IconButton>
      <IconButton label="Move up" disabled><ArrowUp /></IconButton>
      <IconButton label="Move down"><ArrowDown /></IconButton>
      <IconButton label="Remove option b"><Trash2 /></IconButton>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Move down' })).toHaveStyle({ width: '32px', height: '32px' });
  },
};

/** The look on a link, when pressing it goes somewhere. */
export const AsLink: Story = {
  render: () => (
    <Button asChild>
      <a href="#preview">Preview</a>
    </Button>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Preview' });
    await expect(link).toHaveStyle({ height: '32px' });
    await expect(link).not.toHaveAttribute('type');
  },
};

/** In a form, only a button told to submit does. */
export const InAForm: Story = {
  render: ({ onClick }) => (
    <form
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        (onClick as () => void)();
      }}
    >
      <Button type="submit" variant="primary">Save</Button>
      <Button>Cancel</Button>
    </form>
  ),
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }));
    await expect(args.onClick).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};
