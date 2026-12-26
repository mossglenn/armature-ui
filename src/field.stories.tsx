import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { TextArea, TextField } from './field.tsx';

const meta = {
  title: 'Field',
  component: TextField,
  args: { label: 'Option', defaultValue: 'Output bias' },
  decorators: [(Story) => <div className="max-w-md"><Story /></div>],
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

/** One line, at the app's own text size. */
export const OneLine: Story = {
  play: async ({ canvas }) => {
    // Found by its label, so the two are joined.
    const box = canvas.getByLabelText('Option');
    await expect(box).toHaveStyle({ height: '32px', fontSize: '14px' });
    await userEvent.click(canvas.getByText('Option'));
    await expect(box).toHaveFocus();
    await expect(box).toHaveStyle({ outlineStyle: 'solid', outlineWidth: '2px' });
  },
};

/** Words a learner will read are larger than the app's own. */
export const LearnersWords: Story = {
  args: { text: 'content' },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Option')).toHaveStyle({ height: '40px', fontSize: '18px' });
  },
};

/** Several lines. A person can pull the corner to make it taller. */
export const SeveralLines: Story = {
  render: () => (
    <TextArea
      label="Feedback"
      defaultValue="Output bias refers to systematic skew in what the model produces, not in what it was trained on."
    />
  ),
};

export const Empty: Story = {
  render: () => <TextArea label="The misconception it targets" placeholder="None stated yet" />,
};

/** Says what is wrong in words, which a screen reader reads with the field. */
export const Wrong: Story = {
  args: { defaultValue: '', error: 'An option needs some text.' },
  play: async ({ canvas }) => {
    const box = canvas.getByLabelText('Option');
    await expect(box).toBeInvalid();
    await expect(box).toHaveAccessibleDescription('An option needs some text.');
  },
};

/** For a name that is already on the page. Screen readers still have it. */
export const HiddenLabel: Story = {
  args: { label: 'Search items', labelHidden: true, type: 'search', placeholder: 'Search 9 items', defaultValue: '' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('searchbox', { name: 'Search items' })).toBeVisible();
    await expect(canvas.getByText('Search items').getBoundingClientRect().width).toBeLessThan(2);
  },
};

/** Can be read, selected and copied, but not changed. */
export const ReadOnly: Story = { args: { readOnly: true } };

export const Disabled: Story = { args: { disabled: true } };
