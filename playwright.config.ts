import { defineConfig } from '@playwright/test';

const port = 4321;

export default defineConfig({
  testDir: 'tests',
  use: {
    baseURL: `http://localhost:${port}`,
    // CI installs Playwright's Chromium; locally the installed Chrome is used.
    channel: process.env.CI ? undefined : 'chrome',
  },
  webServer: {
    // Serves the dist that is already built: the one that was checked is the one tested and deployed.
    command: `npm run preview -- --port ${port}`,
    port,
    reuseExistingServer: false,
    // Keeps the server in the foreground: Astro otherwise backgrounds it under AI agents.
    env: { ASTRO_PREVIEW_BACKGROUND: '0' },
  },
});
