import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';
import { Notice } from './notice.tsx';

const meta = {
  title: 'Notice',
  component: Notice,
  args: { children: 'main has two newer commits.' },
  decorators: [(Story) => <div className="max-w-xl"><Story /></div>],
} satisfies Meta<typeof Notice>;
export default meta;
type Story = StoryObj<typeof meta>;

/** News, with nothing to do about it. No color. */
export const News: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('main has two newer commits.');
  },
};

const onClick = fn();
/** One action at most. The app offers the change, and never makes it by itself. */
export const WithAnAction: Story = {
  args: { action: { label: 'Update', onClick } },
  play: async ({ canvas }) => {
    onClick.mockClear();
    await userEvent.click(canvas.getByRole('button', { name: 'Update' }));
    await expect(onClick).toHaveBeenCalledOnce();
  },
};

/** The only one with color. */
export const Problem: Story = {
  args: { problem: true, children: 'The instance did not answer, so nothing was sent.', action: { label: 'Try again', onClick } },
  play: async ({ canvas }) => {
    const alert = canvas.getByRole('alert');
    // Not by color alone.
    await expect(alert.querySelector('svg')).toBeVisible();
  },
};
