import { createTheme, globalCss } from '../stitches.config';
import { darkThemeClass } from './dark-class';
import { darkTheme } from './dark-theme';
import type { ColorMode } from './color-mode';
import { resolveTheme, ThemeOverrides } from './merge-themes';

/**
 * Writes the rule for the values an app changed and returns its class, or null when nothing is changed.
 *
 * In dark mode the dark class is on <html> as well. Where both set a token the later rule wins,
 * so the values get their own class for dark mode, first written after the dark rule.
 */
export const themeClass = (overrides: ThemeOverrides, colorMode: ColorMode) => {
  const resolved = resolveTheme(overrides, colorMode);
  if (!Object.values(resolved).some((tokens) => Object.keys(tokens).length > 0)) return null;

  const values = resolved as Parameters<typeof createTheme>[0];
  const theme = createTheme(values);
  if (colorMode !== 'dark') return theme.className;
  return createTheme(`${theme.selector.slice(1)}-on-${darkTheme.className}`, values).className;
};

const noTransitionClass = 'twigs-no-transition';
const noTransitionStyles = globalCss({
  [`.${noTransitionClass}, .${noTransitionClass} *, .${noTransitionClass} *::before, .${noTransitionClass} *::after`]: {
    transition: 'none !important'
  }
});

/**
 * Turns transitions off while the mode changes, so the whole page changes colour at once.
 * Without it, components that have a transition for hover fade to the new colours after the rest of the page.
 */
const withoutTransitions = (html: HTMLElement, change: () => void) => {
  noTransitionStyles();
  html.classList.add(noTransitionClass);
  change();
  // reading a style makes the browser apply the new colours now, while transitions are still off
  getComputedStyle(html).getPropertyValue('opacity');
  setTimeout(() => html.classList.remove(noTransitionClass), 1);
};

let appliedClass: string | null = null;
let appliedMode: ColorMode | null = null;

/** Puts the mode on <html>, together with the class from themeClass that holds the values an app changed. */
export const applyTheme = (className: string | null, colorMode: ColorMode) => {
  const html = document.documentElement;
  const change = () => {
    if (colorMode === 'dark') {
      html.classList.add(darkTheme.className);
    } else {
      html.classList.remove(darkThemeClass);
    }

    if (className === appliedClass) return;
    if (appliedClass) html.classList.remove(appliedClass);
    if (className) html.classList.add(className);
    appliedClass = className;
  };

  // nothing is on screen yet the first time, so there is nothing to hold still
  if (appliedMode && appliedMode !== colorMode) {
    withoutTransitions(html, change);
  } else {
    change();
  }
  appliedMode = colorMode;
};
