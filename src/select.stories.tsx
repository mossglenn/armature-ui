import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';
import { Select, type SelectProps } from './select';

const LEVELS = ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'].map((name) => ({
  value: name,
  label: name,
}));
const STATUSES = [
  { value: 'Draft', label: 'Draft', tone: 'warn' },
  { value: 'InReview', label: 'In review', tone: 'warn' },
  { value: 'Approved', label: 'Approved', tone: 'ok' },
  { value: 'Declined', label: 'Declined', tone: 'bad' },
  { value: 'Retired', label: 'Retired', tone: 'neutral' },
] as const;

function Live({ value: first, onValueChange, ...props }: SelectProps) {
  const [value, setValue] = useState(first);
  return (
    <Select
      {...props}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange(next);
      }}
    />
  );
}

const meta = {
  title: 'Select',
  component: Select,
  render: (args) => <Live {...args} />,
  args: { label: 'Bloom’s level', options: LEVELS, value: 'Analyze', onValueChange: fn() },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A choice from a list. It keeps its border and chevron, since it is always live. */
export const Choice: Story = {
  play: async ({ canvas, args }) => {
    const select = canvas.getByRole('combobox', { name: 'Bloom’s level' });
    await expect(select).toHaveStyle({ height: '32px', fontSize: '14px' });
    // By keyboard alone: open, go to the next one, choose it.
    await userEvent.tab();
    await expect(select).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(await screen.findByRole('option', { name: 'Analyze' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(args.onValueChange).toHaveBeenCalledOnce();
    await expect(args.onValueChange).toHaveBeenCalledWith('Evaluate');
    await expect(select).toHaveTextContent('Evaluate');
    // Escape changes nothing, and focus comes back.
    await userEvent.keyboard('{Enter}{ArrowUp}{Escape}');
    await waitFor(() => expect(select).toHaveFocus());
    await expect(select).toHaveTextContent('Evaluate');
  },
};

/** The item's status: filled, with its shape and word. */
export const Status: Story = {
  args: { label: 'Status', labelHidden: true, options: STATUSES, value: 'Approved' },
};

export const EveryStatus: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {STATUSES.map(({ value }) => (
        <Live key={value} label={`Status, ${value}`} labelHidden options={STATUSES} value={value} onValueChange={fn()} />
      ))}
    </div>
  ),
};

/** Open. Each status is text with its shape, as in any list. The line marks the one chosen. */
export const StatusOpen: Story = {
  args: { ...Status.args },
  // The list is drawn outside the story's own element, so the check is pointed
  // at it. Not at <body>: Radix hides the rest of the page from screen readers
  // while the list has the focus, and the check takes that for a fault.
  parameters: { a11y: { context: '[role=listbox]' } },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('combobox'));
    await expect(await screen.findAllByRole('option')).toHaveLength(STATUSES.length);
    const chosen = screen.getByRole('option', { name: 'Approved' });
    await expect(chosen).toHaveStyle({ fontWeight: '500', fontSize: '14px' });
    await expect(getComputedStyle(chosen, '::before').width).toBe('2px');
  },
};

/** A long name is cut short, and never pushes the chevron out. */
export const LongName: Story = {
  args: { options: [{ value: 'long', label: 'Telling output bias from training data bias' }], value: 'long' },
  decorators: [(Story) => <div className="w-40"><Story /></div>],
  play: async ({ canvas }) => {
    const select = canvas.getByRole('combobox');
    const chevron = select.querySelector(':scope > svg')!;
    await expect(select.getBoundingClientRect().width).toBeLessThanOrEqual(160);
    await expect(chevron.getBoundingClientRect().right).toBeLessThan(select.getBoundingClientRect().right);
  },
};

/** A choice of none, such as an item with no level. Its value can be empty. */
export const NoneAsAChoice: Story = {
  args: { options: [{ value: '', label: 'No Bloom’s level' }, ...LEVELS], value: '' },
  play: async ({ canvas, args }) => {
    const select = canvas.getByRole('combobox');
    await expect(select).toHaveTextContent('No Bloom’s level');
    await userEvent.click(select);
    await expect(await screen.findByRole('option', { name: 'No Bloom’s level' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(screen.getByRole('option', { name: 'Apply' }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('Apply');
    await waitFor(() => expect(select).toHaveFocus());
    // And back to none.
    await userEvent.click(select);
    await userEvent.click(await screen.findByRole('option', { name: 'No Bloom’s level' }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('');
    await expect(select).toHaveTextContent('No Bloom’s level');
  },
};

export const NothingChosen: Story = {
  args: { value: undefined, placeholder: 'Choose a level' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox')).toHaveTextContent('Choose a level');
  },
};

export const Wrong: Story = {
  args: { value: undefined, placeholder: 'Choose a level', error: 'An item needs a level before review.' },
  play: async ({ canvas }) => {
    const select = canvas.getByRole('combobox');
    await expect(select).toHaveAttribute('aria-invalid', 'true');
    await expect(select).toHaveAccessibleDescription('An item needs a level before review.');
  },
};

export const Disabled: Story = { args: { disabled: true } };
