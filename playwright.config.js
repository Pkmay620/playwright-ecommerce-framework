// @ts-check
const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config(); // .env file-ல இருக்குற variables-ஐ load பண்ண

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 1, // Fail ஆனா 1 தடவை auto-retry பண்ணும்
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],

  
  use: {
  baseURL: process.env.BASE_URL,
  extraHTTPHeaders: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'Accept': 'application/json',
  },
 // .env-ல இருந்து URL எடுக்கும்
    trace: 'on-first-retry',       // Retry ஆகும்போது Trace Viewer file record பண்ணும்
    screenshot: 'only-on-failure', // Fail ஆனா மட்டும் screenshot எடுக்கும்
    video: 'retain-on-failure',    // Fail ஆனா மட்டும் video save பண்ணும்
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
