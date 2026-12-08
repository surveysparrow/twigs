import { defineConfig } from '@playwright/test';

const port = Number(process.env.VISUAL_PORT || 6007);
// light or dark; each mode keeps its own set of pictures
const mode = process.env.VISUAL_MODE || 'light';

/**
 * Visual tests: a picture of every story, and of each of its options, compared with a saved one.
 * Run with `yarn test:visual`, which builds Storybook first. See visual/README.md.
 */
export default defineConfig({
  testDir: './visual',
  testMatch: '*.visual.ts',
  outputDir: './visual/test-results',
  snapshotPathTemplate: `{testDir}/__screenshots__/${mode}/{arg}{ext}`,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  timeout: 120_000,
  reporter: [['list'], ['html', { outputFolder: 'visual/report', open: 'never' }]],
  expect: {
    toHaveScreenshot: {
      animations: 'disabled',
      caret: 'hide',
      scale: 'css',
      // A pixel only counts as different from about 3 steps out of 255 per colour channel: the browser
      // sometimes draws the soft corner of a shadow 1 step lighter or darker.
      threshold: 0.01,
      // The browser also shades a few pixels of a dashed border on a curve differently from draw to draw.
      // Even the smallest real change, such as the colour of a 1px border, is several times more than this.
      maxDiffPixels: 10
    }
  },
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    // the same on every machine, whatever its own settings are
    colorScheme: 'light',
    locale: 'en-US',
    timezoneId: 'UTC'
  },
  webServer: {
    command: 'node visual/serve.js',
    url: `http://127.0.0.1:${port}/index.json`,
    reuseExistingServer: !process.env.CI
  }
});
