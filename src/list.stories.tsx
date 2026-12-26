import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';
import { List, ListRow, type ListRowProps } from './list.tsx';

const APPROVED = { tone: 'ok', label: 'Approved' } as const;
const ITEMS: ListRowProps[] = [
  { name: 'AI hallucination definition', status: { tone: 'warn', label: 'Draft' }, details: ['Remember', 'Placed once'] },
  { name: 'Evaluating appropriate AI use in sensitive content', status: { tone: 'warn', label: 'In review' }, details: ['Evaluate', 'Placed once'], mark: 'unsent' },
  { name: 'Identifying training data bias', status: APPROVED, details: ['Analyze', 'Placed once'], mark: 'uncommitted' },
  { name: 'Revising a weak prompt', status: APPROVED, details: ['Apply', 'Placed once'] },
];

const meta = {
  title: 'List',
  component: ListRow,
  args: { ...ITEMS[2]!, onClick: fn() },
  decorators: [(Story) => <div className="w-72 bg-ground"><Story /></div>],
  render: (args) => <List label="Items"><ListRow {...args} /></List>,
} satisfies Meta<typeof ListRow>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Press a row to open its record. */
export const Items: Story = {
  render: function Items() {
    const [open, setOpen] = useState(2);
    return (
      <List label="Items">
        {ITEMS.map((item, i) => (
          <ListRow key={item.name} {...item} selected={i === open} onClick={() => setOpen(i)} />
        ))}
      </List>
    );
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('list', { name: 'Items' })).toBeVisible();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
    // A row reads as separate words: its name, its status, the rest, its mark.
    const third = canvas.getByRole('button', {
      name: 'Identifying training data bias Approved Analyze Placed once Not committed yet',
    });
    await expect(third).toHaveAttribute('aria-current', 'true');
    // By keyboard: to the second row, and open it.
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    const current = canvasElement.querySelectorAll('[aria-current]');
    await expect(current).toHaveLength(1);
    await expect(current[0]).toHaveTextContent('Evaluating appropriate AI use');
    await expect(current[0]).toHaveFocus();
    await expect(current[0]).toHaveStyle({ outlineStyle: 'solid', outlineWidth: '2px', outlineOffset: '-2px' });
  },
};

export const Selected: Story = { args: { selected: true } };

/** A name wraps, even one with no spaces, and is never cut short: it is how a person tells one from another. */
export const LongName: Story = {
  args: { name: 'TellingOutputBiasFromTrainingDataBiasInFacialRecognition', details: ['Analyze', 'Unaligned, not placed'] },
  play: async ({ canvas }) => {
    const row = canvas.getByRole('button');
    await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth);
  },
};

/** The least a row can hold. */
export const NameAlone: Story = { args: { status: undefined, details: undefined, mark: undefined } };
