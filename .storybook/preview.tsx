import type { Preview } from '@storybook/react-vite';
import './preview.css';

// Set by vitest.config.ts, which runs every story once in each theme.
declare const __THEME__: 'light' | 'dark' | undefined;

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: { icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: typeof __THEME__ === 'undefined' ? 'light' : __THEME__ },
  decorators: [
    (Story, { globals }) => {
      // On <html>, not a wrapper: a menu or dialog is drawn outside the wrapper.
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(globals.theme);
      return <Story />;
    },
  ],
  parameters: {
    backgrounds: { disabled: true },
    // An accessibility problem fails `pnpm test:stories`.
    a11y: { test: 'error' },
  },
};
export default preview;
