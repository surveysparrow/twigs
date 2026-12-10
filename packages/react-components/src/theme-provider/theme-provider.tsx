import React, { useEffect, useLayoutEffect, useMemo } from 'react';
import { globalStyles } from '../stitches.config';
import { mergeThemes, ThemeOverrides } from './merge-themes';
import { applyTheme, themeClass } from './apply-theme';
import { ColorModeContext, ThemeMode, useColorModeState } from './color-mode';
import { useSameContent } from './use-same-content';
import type { Brand } from './create-brand';

export type { ThemeMode, ThemeOverrides };

const noOverrides: ThemeOverrides = {};

/** The class on <html> that holds the values the app changed, or null when it changed nothing. */
export const ThemeContext = React.createContext<string | null>(null);

// runs before the browser draws, so the page does not show the default colours first
const useBeforePaintEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export type ThemeProviderProps = {
  /** Values to change from the default theme. A value can be `{ light, dark }` to differ by mode. */
  theme?: ThemeOverrides;
  /** Colour mode. 'system' follows the device setting. Defaults to light. */
  mode?: ThemeMode;
  /** Called when a component asks for another mode through useColorMode. Pass the new mode back in `mode`. */
  onModeChange?: (mode: ThemeMode) => void;
  /** A brand made with createBrand. Defaults to the built-in Teal. */
  brand?: Brand;
  children: React.ReactNode;
};

/** Sets the theme of the app. Use one per app. */
export const ThemeProvider = ({
  theme = noOverrides, mode = 'light', onModeChange, brand, children
}: ThemeProviderProps) => {
  const colorModeValue = useColorModeState(mode, onModeChange);
  const { colorMode } = colorModeValue;

  const ownTheme = useSameContent(theme);
  const ownBrand = useSameContent(brand);
  const mergedTheme = useMemo(() => mergeThemes(ownTheme, ownBrand), [ownTheme, ownBrand]);

  const themeClassName = useMemo(() => themeClass(mergedTheme, colorMode), [mergedTheme, colorMode]);

  useBeforePaintEffect(() => {
    applyTheme(themeClassName, colorMode);
  }, [themeClassName, colorMode]);

  useBeforePaintEffect(() => {
    globalStyles();
  }, []);

  if (!children) {
    return null;
  }

  return (
    <ThemeContext.Provider value={themeClassName}>
      <ColorModeContext.Provider value={colorModeValue}>
        {children}
      </ColorModeContext.Provider>
    </ThemeContext.Provider>
  );
};
