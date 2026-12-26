import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Mark, Status, type Tone } from './status.tsx';

const EVERY: [Tone, string][] = [
  ['ok', 'Approved'],
  ['warn', 'In review'],
  ['bad', 'Declined'],
  ['neutral', 'Retired'],
];

const meta = {
  title: 'Status',
  component: Status,
  args: { tone: 'ok', children: 'Approved' },
} satisfies Meta<typeof Status>;
export default meta;
type Story = StoryObj<typeof meta>;

/** In lists and tables, on each background a list has. */
export const AsText: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-2">
      {['bg-ground', 'bg-surface', 'bg-selected'].map((ground) => (
        <div key={ground} className={`flex gap-4 p-2 ${ground}`}>
          {EVERY.map(([tone, word]) => <Status key={tone} tone={tone}>{word}</Status>)}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    // Color never carries a status alone: each tone has a shape of its own.
    const shapes = [...canvasElement.querySelectorAll('[data-slot=status] path')].map((path) => path.getAttribute('d'));
    await expect(shapes).toHaveLength(12);
    await expect(new Set(shapes).size).toBe(4);
  },
};

/** On the open record. */
export const Filled: Story = {
  render: () => (
    <div className="flex gap-2">
      {EVERY.map(([tone, word]) => <Status key={tone} tone={tone} filled>{word}</Status>)}
    </div>
  ),
};

/** Work not committed or not sent, and something not filled in. None is a status, so none has a color. */
export const Marks: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-2">
      <Mark kind="uncommitted" />
      <Mark kind="uncommitted">1 edit not committed yet</Mark>
      <Mark kind="unsent" />
      <Mark kind="empty">No stated purpose</Mark>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Not committed yet')).toBeVisible();
    await expect(canvas.getByText('Not sent yet')).toBeVisible();
  },
};
