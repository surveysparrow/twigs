import fs from 'fs';
import path from 'path';
import { test, expect, Page } from '@playwright/test';

type StoryEntry = { id: string; title: string; name: string; type: string };
type Variant = { name: string; args: Record<string, string | number | boolean> };

const indexFile = path.join(__dirname, '..', 'storybook-static', 'index.json');
if (!fs.existsSync(indexFile)) {
  throw new Error('storybook-static is missing. Run `yarn test:visual`, which builds Storybook first.');
}
const stories = (Object.values(JSON.parse(fs.readFileSync(indexFile, 'utf8')).entries) as StoryEntry[])
  .filter((entry) => entry.type === 'story');

const mode = process.env.VISUAL_MODE || 'light';
// renders every story and option and fails on a crash, without taking or comparing pictures
const dryRun = !!process.env.VISUAL_DRY_RUN;
// also pictures the controls that only change size or position
const everyControl = !!process.env.VISUAL_ALL;

/** Stories that cannot give a stable picture, with the reason. */
const skipped: Record<string, string> = {};

/** A control with more options than this is left at its default. */
const maxOptions = 12;

/** Controls that change how a component is built, not how it looks. */
const ignoredControls = ['asChild'];

/** Controls that change size or position but no colour. They are left at their default unless VISUAL_ALL is set. */
const layoutControls = [
  'size', 'rounded', 'shape', 'placement', 'side', 'align', 'alignX', 'alignY', 'wrap', 'resize', 'weight',
  'orientation', 'flexDirection', 'dir', 'repeat', 'labelPlacement', 'dropdownIndicatorPosition',
  'scrollBehavior', 'hourCycle', 'granularity'
];

/** Controls whose options are also pictured together, because one changes how the other looks. */
const pairs: [string, string][] = [['color', 'variant']];

/** The hover and focus colours depend on these controls, so their options are pictured in those states too. */
const stateControls = ['color', 'variant'];

/** What counts as something a user can hover or focus. The first one in a story is used. */
const interactive = [
  'button:not([disabled])', 'a[href]', 'input:not([disabled]):not([type="hidden"])', 'textarea:not([disabled])',
  'select:not([disabled])', '[role="tab"]', '[role="checkbox"]', '[role="radio"]', '[role="switch"]',
  '[role="slider"]', '[tabindex]:not([tabindex="-1"])'
].join(', ');

/** What counts as an open popup: a dialog, a menu, a list of options, a tooltip, or anything else placed over the page. */
const popup = [
  '[role="dialog"]', '[role="alertdialog"]', '[role="menu"]', '[role="listbox"]', '[role="tooltip"]',
  '[data-radix-popper-content-wrapper]', '.drawer-portal > *', '[data-testid="toast"]'
].join(', ');

/** What opens a popup, most likely first. The interactive elements come after the first one and before the last. */
const popupTriggers = { first: '[aria-haspopup]:not([disabled])', last: '[data-state="closed"]' };

/** Date pickers and calendars show today's date, so the clock is fixed. */
const fixedDate = new Date('2026-01-15T10:00:00Z');

// stands in for images loaded from other sites, which can change or fail
const placeholderImage = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mO8/+j5fwAIVgN1r7VQ9AAAAABJRU5ErkJggg==',
  'base64'
);

// Google Fonts does not always answer with the same font files, and the pictures then differ.
// The test serves its own copy of DM Sans in place of every request to Google Fonts.
const fontsFolder = path.join(__dirname, 'fonts');
const fontStylesheet = fs.readFileSync(path.join(fontsFolder, 'dm-sans.css'), 'utf8');

const fileName = (name: string) => `${name.replace(/[^a-zA-Z0-9_-]+/g, '-')}.png`;

/**
 * Reads the story's controls from Storybook and lists what to picture besides the default:
 * each option of each control on its own, and every combination of the paired controls.
 */
const readVariants = (page: Page, storyId: string) => page.evaluate(async ({
  id, max, pairedControls, ignored
}) => {
  const { storyStore } = (window as any).__STORYBOOK_PREVIEW__;
  const story = await storyStore.loadStory({ storyId: id });
  const options: Record<string, (string | number | boolean)[]> = {};

  Object.entries<any>(story.argTypes).forEach(([name, argType]) => {
    if (ignored.includes(name)) return;
    const control = typeof argType.control === 'object' ? argType.control?.type : argType.control;
    if (control === 'boolean') {
      options[name] = [false, true];
    } else if (
      Array.isArray(argType.options)
      && argType.options.length <= max
      && argType.options.every((option: unknown) => ['string', 'number', 'boolean'].includes(typeof option))
    ) {
      options[name] = argType.options;
    }
  });

  const initial = (name: string) => story.initialArgs[name] ?? (options[name].includes(false) ? false : undefined);
  const variants: { name: string; args: Record<string, string | number | boolean> }[] = [];

  Object.entries(options).forEach(([name, values]) => {
    values.filter((value) => value !== initial(name)).forEach((value) => {
      variants.push({ name: `${name}-${value}`, args: { [name]: value } });
    });
  });

  pairedControls.filter(([first, second]) => options[first] && options[second]).forEach(([first, second]) => {
    options[first].forEach((a) => options[second].forEach((b) => {
      // a pair with a default in it is already pictured above
      if (a === initial(first) || b === initial(second)) return;
      variants.push({ name: `${first}-${a}_${second}-${b}`, args: { [first]: a, [second]: b } });
    }));
  });

  return variants;
}, {
  id: storyId,
  max: maxOptions,
  pairedControls: pairs,
  ignored: everyControl ? ignoredControls : [...ignoredControls, ...layoutControls]
}) as Promise<Variant[]>;

/** Waits for the page to be drawn and for running animations to end. */
const settle = (page: Page) => page.evaluate(async () => {
  await new Promise((resolve) => { requestAnimationFrame(() => requestAnimationFrame(resolve)); });
  // animations that end are allowed to end; ones that loop, such as a spinner, are frozen by the picture itself
  const ending = document.getAnimations().filter((animation) => animation.effect?.getComputedTiming().endTime !== Infinity);
  await Promise.all(ending.map((animation) => animation.finished.catch(() => undefined)));
});

/**
 * Sets the story back to its defaults, applies the given options and mounts the story again.
 * Mounting again matters: some components animate from one state to the next in steps timed by script
 * (a button leaving its loading state, for example), and a picture could catch them halfway.
 */
const showVariant = (page: Page, storyId: string, args: Variant['args']) => page.evaluate(async ({ id, updatedArgs }) => {
  const preview = (window as any).__STORYBOOK_PREVIEW__;
  await preview.onResetArgs({ storyId: id });
  await preview.onUpdateArgs({ storyId: id, updatedArgs });
  await preview.onForceRemount({ storyId: id });
}, { id: storyId, updatedArgs: args }).then(() => settle(page));

/** Loads every weight of the font up front, so none arrives halfway through a story when an option first needs it. */
const loadFonts = async (page: Page) => {
  // the project's TypeScript settings do not describe document.fonts as the set of fonts it is
  await page.waitForFunction(() => (document.fonts as unknown as Set<FontFace>).size > 0, null, { timeout: 15_000 });
  await page.evaluate(async () => {
    const fonts = Array.from(document.fonts as unknown as Set<FontFace>);
    await Promise.all(fonts.map((font) => font.load()));
    await document.fonts.ready;
  });
};

const expectNoRenderError = async (page: Page, what: string) => {
  const failed = await page.evaluate(() => document.body.classList.contains('sb-show-errordisplay'));
  expect(failed, `${what} failed to render`).toBe(false);
};

stories.forEach((story) => {
  test(`${story.title} / ${story.name}`, async ({ page, baseURL }) => {
    test.skip(!!skipped[story.id], skipped[story.id]);

    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    let pictures = 0;

    const picture = async (name: string) => {
      pictures += 1;
      if (!dryRun) await expect.soft(page).toHaveScreenshot([story.id, fileName(name)], { fullPage: true });
    };

    /** Pictures the first interactive element of the story with the mouse over it, and with keyboard focus. */
    const pictureStates = async (name: string) => {
      const target = page.locator('#storybook-root').locator(interactive).first();
      if (await target.count() === 0 || !await target.isVisible()) return;

      // something that cannot be reached with the mouse is left out
      const hovered = await target.hover({ timeout: 3000 }).then(() => true, () => false);
      if (hovered) await picture(`${name}_hover`);
      await page.mouse.move(0, 0);

      // Tab, so the browser shows the focus ring it shows to keyboard users
      await page.keyboard.press('Tab');
      const focused = await target.evaluate((element) => element === document.activeElement);
      if (!focused) await target.focus();
      await picture(`${name}_focus`);
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    };

    /**
     * Opens the popup of the story, if it has one, and pictures it: a click on the element that opens it,
     * and if nothing opens, the mouse over it.
     */
    const pictureOpen = async () => {
      const root = page.locator('#storybook-root');
      const selector = await [popupTriggers.first, interactive, popupTriggers.last].reduce(
        async (found, candidate) => (await found) ?? (await root.locator(candidate).count() > 0 ? candidate : undefined),
        Promise.resolve<string | undefined>(undefined)
      );
      if (!selector) return;
      const target = root.locator(selector).first();
      const visiblePopups = () => page.locator(popup).filter({ visible: true }).count();
      const attempts = [
        async () => {
          // a link is not clicked: it would leave the story
          if (await target.evaluate((element) => element.matches('a[href]'))) return;
          await target.click({ timeout: 3000 });
          // the mouse is taken away again, so the element behind the popup is not sometimes drawn as hovered
          await page.mouse.move(0, 0);
        },
        () => target.hover({ timeout: 3000 })
      ];

      // eslint-disable-next-line no-restricted-syntax
      for (const attempt of attempts) {
        /* eslint-disable no-await-in-loop */
        await showVariant(page, story.id, {});
        if (await target.count() === 0 || !await target.isVisible()) return;
        const before = await visiblePopups();
        await attempt().catch(() => undefined);
        const opened = await expect.poll(visiblePopups, { timeout: 1500 }).toBeGreaterThan(before).then(() => true, () => false);
        if (opened) {
          await settle(page);
          await picture('open');
          break;
        }
        await page.mouse.move(0, 0);
        /* eslint-enable no-await-in-loop */
      }
      await page.mouse.move(0, 0);
    };

    await page.clock.setFixedTime(fixedDate);
    await page.route('**/*', (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.hostname === 'fonts.googleapis.com') {
        return route.fulfill({ contentType: 'text/css', body: fontStylesheet });
      }
      if (url.hostname === 'fonts.gstatic.com') {
        return route.fulfill({ contentType: 'font/woff2', path: path.join(fontsFolder, path.basename(url.pathname)) });
      }
      const remote = !request.url().startsWith(baseURL as string) && url.protocol !== 'data:';
      if (request.resourceType() === 'image' && remote) {
        return route.fulfill({ contentType: 'image/png', body: placeholderImage });
      }
      return route.continue();
    });

    await page.goto(`/iframe.html?id=${story.id}&viewMode=story`);
    await page.waitForFunction(() => ['sb-show-main', 'sb-show-errordisplay']
      .some((name) => document.body.classList.contains(name)));
    await expectNoRenderError(page, 'The story');

    if (mode !== 'light') {
      // the Mode switch from the Storybook toolbar
      await page.evaluate((value) => (window as any).__STORYBOOK_PREVIEW__.onUpdateGlobals({ globals: { mode: value } }), mode);
    }
    await loadFonts(page);

    await picture('default');
    await pictureStates('default');

    const variants = await readVariants(page, story.id);
    // one after the other on purpose: each option is shown on the same page
    // eslint-disable-next-line no-restricted-syntax
    for (const variant of variants) {
      /* eslint-disable no-await-in-loop */
      await showVariant(page, story.id, variant.args);
      await expectNoRenderError(page, `Option ${variant.name}`);
      await picture(variant.name);
      if (Object.keys(variant.args).every((control) => stateControls.includes(control))) {
        await pictureStates(variant.name);
      }
      /* eslint-enable no-await-in-loop */
    }

    await pictureOpen();

    test.info().annotations.push({ type: 'pictures', description: String(pictures) });
    expect(pageErrors, 'errors thrown on the page').toEqual([]);
  });
});
