import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

// Every story is a test, run once in each theme: a color can be readable in one
// and not in the other. It runs in Chromium unless TEST_BROWSER says otherwise.
// CI runs all three, since Quiver and Armature Desktop use WebKit on a Mac.
// BROWSER_CHANNEL=chrome uses the computer's own Chrome, where Playwright's
// browsers cannot be downloaded.
const channel = process.env.BROWSER_CHANNEL;
const browser = process.env.TEST_BROWSER ?? 'chromium';
if (browser !== 'chromium' && browser !== 'firefox' && browser !== 'webkit') {
  throw new Error(`TEST_BROWSER is "${browser}". It can be chromium, firefox or webkit.`);
}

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
          instances: [{ browser }],
        },
      },
    })),
  },
});
