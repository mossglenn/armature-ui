import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Checkbox } from './checkbox.tsx';

const meta = {
  title: 'Checkbox',
  component: Checkbox,
  args: { label: 'This is the correct answer' },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The box and its label can both be pressed. */
export const Off: Story = {
  play: async ({ canvas }) => {
    const box = canvas.getByRole('checkbox', { name: 'This is the correct answer' });
    await userEvent.click(canvas.getByText('This is the correct answer'));
    await expect(box).toBeChecked();
    await expect(box).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(box).not.toBeChecked();
    await expect(box).toHaveStyle({ outlineStyle: 'solid', outlineWidth: '2px' });
    await expect(box.closest('label')!.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
  },
};

export const On: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('svg')).toHaveStyle({ opacity: '1' });
  },
};

export const Disabled: Story = {
  render: (args) => (
    <div className="flex flex-col gap-2">
      <Checkbox {...args} disabled />
      <Checkbox {...args} disabled defaultChecked />
    </div>
  ),
};
