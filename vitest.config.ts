import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

// Every story is a test, run once in each theme: a color can be readable in one
// and not in the other. BROWSER_CHANNEL=chrome uses the computer's own Chrome,
// where Playwright's cannot be downloaded.
const channel = process.env.BROWSER_CHANNEL;

export default defineConfig({
  test: {
    projects: ['light', 'dark'].map((theme) => ({
      plugins: [storybookTest({ configDir: fileURLToPath(new URL('.storybook', import.meta.url)) })],
      define: { __THEME__: JSON.stringify(theme) },
      test: {
        name: theme,
        browser: {
          enabled: true,
          headless: true,
          provider: playwright(channel ? { launchOptions: { channel } } : {}),
          instances: [{ browser: 'chromium' as const }],
        },
      },
    })),
  },
});
