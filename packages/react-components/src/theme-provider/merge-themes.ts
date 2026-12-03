import { defaultTheme } from '../stitches.config';
import type { Brand } from './create-brand';
import type { ColorMode } from './color-mode';

type DefaultTheme = typeof defaultTheme;

/** A value for both modes, or one value for light and one for dark. */
export type ThemeValue = string | number | { light: string | number; dark: string | number };

/**
 * The values an app changes from the default theme.
 * Token names from the default theme are suggested, and an app can add its own names to any scale.
 */
export type ThemeOverrides = {
  [Scale in keyof DefaultTheme]?: {
    [Token in keyof DefaultTheme[Scale]]?: ThemeValue;
  } & {
    [customToken: string]: ThemeValue | undefined;
  };
};

const defaults = defaultTheme as Record<string, Record<string, unknown>>;

/**
 * Builds what an app changes from the default theme: the brand, then its own theme, which wins.
 *
 * A value that is the same as the default is left out, so passing the whole default theme
 * changes nothing. It is kept where it puts back a default that the brand changed.
 */
export const mergeThemes = (theme: ThemeOverrides, brand?: Brand): ThemeOverrides => {
  const merged: Record<string, Record<string, ThemeValue>> = {};

  const add = (scale: string, tokens: object = {}) => {
    Object.entries(tokens).forEach(([token, value]) => {
      if (value === undefined) return;
      const isDefault = String(defaults[scale]?.[token]) === String(value);
      if (isDefault && merged[scale]?.[token] === undefined) return;
      merged[scale] = { ...merged[scale], [token]: value };
    });
  };

  add('colors', brand?.colors);
  Object.entries(theme ?? {}).forEach(([scale, tokens]) => add(scale, tokens));
  return merged;
};

type ResolvedTheme = Record<string, Record<string, string | number>>;

/** Picks the value for one mode wherever a token has a light and a dark value. */
export const resolveTheme = (theme: ThemeOverrides, colorMode: ColorMode): ResolvedTheme => {
  const resolved: ResolvedTheme = {};
  Object.entries(theme).forEach(([scale, tokens]) => {
    resolved[scale] = {};
    Object.entries(tokens ?? {}).forEach(([token, value]) => {
      if (value === undefined) return;
      // a value given for one mode only is used in both
      const picked = typeof value === 'object' ? value[colorMode] ?? value.light ?? value.dark : value;
      if (picked !== undefined) resolved[scale][token] = picked;
    });
  });
  return resolved;
};
