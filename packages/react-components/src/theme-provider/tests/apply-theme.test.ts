/**
 * The node environment is used because the jsdom version in this repo does not keep
 * the rules the engine writes, so getCssText() is empty there.
 * @jest-environment node
 */
import 'jest';
import { getCssText, globalStyles } from '../../stitches.config';
import { applyTheme, themeClass } from '../apply-theme';

const classes = new Set<string>();
(global as any).document = {
  documentElement: {
    classList: {
      add: (name: string) => classes.add(name),
      remove: (name: string) => classes.delete(name)
    }
  }
};
(global as any).getComputedStyle = () => ({ getPropertyValue: () => '' });

const htmlThemeClass = () => Array.from(classes).find((name) => name.startsWith('twigs-t-')) as string;

describe('applying the theme', () => {
  const overrides = { colors: { 'bg.neutral.surface.default': '#101010' } };

  test('writes only the changed values, not a copy of the default theme', () => {
    applyTheme(themeClass(overrides, 'light'), 'light');
    expect(getCssText()).toContain(`.${htmlThemeClass()}{--twigs-colors-bg-neutral-surface-default:#101010}`);
  });

  test('does not write the dark rule until dark mode is used', () => {
    expect(getCssText()).not.toContain('.twigs-dark{--twigs-colors');
  });

  test("an app's own colour still wins when the page goes dark after it was light", () => {
    applyTheme(themeClass(overrides, 'light'), 'light');
    applyTheme(themeClass(overrides, 'dark'), 'dark');
    expect(classes.has('twigs-dark')).toBe(true);

    const cssText = getCssText();
    const darkRule = cssText.indexOf('.twigs-dark{--twigs-colors');
    const appRule = cssText.indexOf(`.${htmlThemeClass()}{`);
    expect(darkRule).toBeGreaterThan(-1);
    // the later rule wins, because both classes are on <html>
    expect(appRule).toBeGreaterThan(darkRule);
  });

  test('a value with light and dark is written with the value of the mode', () => {
    const perMode = { colors: { sidebarBg: { light: '#F3F4F6', dark: '#1C1F24' } } };
    applyTheme(themeClass(perMode, 'light'), 'light');
    expect(getCssText()).toContain(`.${htmlThemeClass()}{--twigs-colors-sidebarBg:#F3F4F6}`);

    applyTheme(themeClass(perMode, 'dark'), 'dark');
    expect(getCssText()).toContain(`.${htmlThemeClass()}{--twigs-colors-sidebarBg:#1C1F24}`);
  });
});

describe('changing the mode', () => {
  const afterTheSwitch = () => new Promise((resolve) => { setTimeout(resolve, 50); });

  test('transitions are off while the mode changes, and back on right after', async () => {
    applyTheme(null, 'light');
    await afterTheSwitch();

    applyTheme(null, 'dark');
    expect(classes.has('twigs-no-transition')).toBe(true);
    expect(getCssText()).toContain('.twigs-no-transition *::after{transition:none !important}');

    await afterTheSwitch();
    expect(classes.has('twigs-no-transition')).toBe(false);
  });

  test('transitions are left alone when the mode stays the same', async () => {
    applyTheme(null, 'dark');
    await afterTheSwitch();

    applyTheme(themeClass({ colors: { sidebarBg: '#222222' } }, 'dark'), 'dark');
    expect(classes.has('twigs-no-transition')).toBe(false);
  });
});

describe('page rules', () => {
  test('a dark page gets a dark background, light text and dark native controls', () => {
    globalStyles();
    const cssText = getCssText();
    expect(cssText).toContain('html.twigs-dark{background-color:var(--twigs-colors-canvas-default);color:var(--twigs-colors-text-default)}');
    expect(cssText).toContain('.twigs-dark{color-scheme:dark}');
  });
});
