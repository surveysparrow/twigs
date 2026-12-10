import React from 'react';
import 'jest';
import '@testing-library/jest-dom';
import { act, render, renderHook } from '@testing-library/react';
import { Box } from '../../box';
import {
  ThemeProvider, ThemeContext, createBrand, BrandScale, useColorMode, useColorModeValue
} from '../index';
import { mergeThemes, resolveTheme } from '../merge-themes';
import { useSameContent } from '../use-same-content';
import { defaultTheme } from '../../stitches.config';

const blueScale: BrandScale = {
  50: '#E9F4FC',
  100: '#CCE5F9',
  200: '#99CCF3',
  300: '#66B2EC',
  400: '#3399E6',
  500: '#046BB4',
  600: '#025A9D',
  700: '#02497E',
  800: '#00335A',
  900: '#001F38'
};
const blue = createBrand('blue', blueScale);

const themeClasses = () => Array.from(document.documentElement.classList).filter((name) => name.startsWith('twigs-t-'));

test('renders without crashing', () => {
  render(
    <ThemeProvider theme={{}}>
      <Box />
    </ThemeProvider>
  );
});

describe('theme class on <html>', () => {
  test('there is none when nothing is changed from the default theme', () => {
    render(<ThemeProvider theme={{}}><Box /></ThemeProvider>);
    expect(themeClasses()).toEqual([]);
  });

  test('a changed value adds one class', () => {
    render(<ThemeProvider theme={{ fonts: { body: 'DM Sans' } }}><Box /></ThemeProvider>);
    expect(themeClasses()).toHaveLength(1);
  });

  test('a second ThemeProvider going away leaves the theme of the first in place', () => {
    const theme = { fonts: { body: 'DM Sans' } };
    const { rerender } = render(
      <ThemeProvider theme={theme} mode="dark"><ThemeProvider theme={theme} mode="dark"><Box /></ThemeProvider></ThemeProvider>
    );
    rerender(<ThemeProvider theme={theme} mode="dark"><Box /></ThemeProvider>);
    expect(themeClasses()).toHaveLength(1);
    expect(document.documentElement.classList.contains('twigs-dark')).toBe(true);
  });

  test('a new theme replaces the class of the old one', () => {
    const { rerender } = render(<ThemeProvider theme={{ fonts: { body: 'DM Sans' } }}><Box /></ThemeProvider>);
    const [first] = themeClasses();

    rerender(<ThemeProvider theme={{ fonts: { body: 'Inter' } }}><Box /></ThemeProvider>);
    expect(themeClasses()).toHaveLength(1);
    expect(themeClasses()[0]).not.toBe(first);
  });
});

describe('theme prop', () => {
  test('can be left out', () => {
    render(<ThemeProvider><Box /></ThemeProvider>);
    expect(themeClasses()).toEqual([]);
  });

  test('a theme written inline with the same content is not a new theme on every render', () => {
    const first = { fonts: { body: 'DM Sans' } };
    const { result, rerender } = renderHook(({ theme }) => useSameContent(theme), { initialProps: { theme: first } });

    rerender({ theme: { fonts: { body: 'DM Sans' } } });
    expect(result.current).toBe(first);

    rerender({ theme: { fonts: { body: 'Inter' } } });
    expect(result.current).toEqual({ fonts: { body: 'Inter' } });
  });

  test('a value with light and dark gives a different class per mode', () => {
    const theme = { colors: { sidebarBg: { light: '#F3F4F6', dark: '#1C1F24' } } };
    const { rerender } = render(<ThemeProvider theme={theme} mode="light"><Box /></ThemeProvider>);
    const [lightClass] = themeClasses();

    rerender(<ThemeProvider theme={theme} mode="dark"><Box /></ThemeProvider>);
    expect(themeClasses()).toHaveLength(1);
    expect(themeClasses()[0]).not.toBe(lightClass);
  });
});

describe('colour mode', () => {
  const html = document.documentElement;
  const ShowMode = () => <span data-testid="mode">{useColorMode().colorMode}</span>;

  /** Stands in for the device setting, which jsdom does not have. */
  const mockSystem = (dark: boolean) => {
    const listeners = new Set<() => void>();
    const media = {
      matches: dark,
      addEventListener: (_: string, listener: () => void) => listeners.add(listener),
      removeEventListener: (_: string, listener: () => void) => listeners.delete(listener)
    };
    window.matchMedia = jest.fn(() => media) as unknown as typeof window.matchMedia;
    return {
      set: (value: boolean) => {
        media.matches = value;
        listeners.forEach((listener) => listener());
      }
    };
  };

  afterEach(() => {
    // @ts-expect-error jsdom has no matchMedia, so the mock is removed again
    delete window.matchMedia;
  });

  test('dark mode puts the twigs-dark class on <html> and light mode removes it', () => {
    const { rerender, getByTestId } = render(
      <ThemeProvider theme={{}} mode="dark"><ShowMode /></ThemeProvider>
    );
    expect(html.classList.contains('twigs-dark')).toBe(true);
    expect(getByTestId('mode').textContent).toBe('dark');

    rerender(<ThemeProvider theme={{}} mode="light"><ShowMode /></ThemeProvider>);
    expect(html.classList.contains('twigs-dark')).toBe(false);
    expect(getByTestId('mode').textContent).toBe('light');
  });

  test('is light when no mode is passed', () => {
    const { getByTestId } = render(<ThemeProvider theme={{}}><ShowMode /></ThemeProvider>);
    expect(html.classList.contains('twigs-dark')).toBe(false);
    expect(getByTestId('mode').textContent).toBe('light');
  });

  test('system mode follows the device setting and updates when it changes', () => {
    const system = mockSystem(true);
    const { getByTestId } = render(
      <ThemeProvider theme={{}} mode="system"><ShowMode /></ThemeProvider>
    );
    expect(html.classList.contains('twigs-dark')).toBe(true);
    expect(getByTestId('mode').textContent).toBe('dark');

    act(() => system.set(false));
    expect(html.classList.contains('twigs-dark')).toBe(false);
    expect(getByTestId('mode').textContent).toBe('light');
  });

  test('an explicit mode ignores the device setting', () => {
    mockSystem(true);
    render(<ThemeProvider theme={{}} mode="light"><ShowMode /></ThemeProvider>);
    expect(html.classList.contains('twigs-dark')).toBe(false);
  });

  test('system mode is light where the device setting is not available', () => {
    const { getByTestId } = render(
      <ThemeProvider theme={{}} mode="system"><ShowMode /></ThemeProvider>
    );
    expect(getByTestId('mode').textContent).toBe('light');
  });

  describe('changing the mode from inside the app', () => {
    const Controls = () => {
      const {
        colorMode, mode, setColorMode, toggleColorMode
      } = useColorMode();
      return (
        <>
          <span data-testid="mode">{colorMode}</span>
          <span data-testid="asked">{mode}</span>
          <span data-testid="value">{useColorModeValue('sun', 'moon')}</span>
          <button type="button" onClick={toggleColorMode}>toggle</button>
          <button type="button" onClick={() => setColorMode('system')}>system</button>
        </>
      );
    };

    /** An app that holds the mode itself, the way twigs expects. */
    const App = () => {
      const [mode, setMode] = React.useState<React.ComponentProps<typeof ThemeProvider>['mode']>('light');
      return <ThemeProvider mode={mode} onModeChange={setMode}><Controls /></ThemeProvider>;
    };

    test('toggleColorMode asks the app, and the page follows the mode the app passes back', () => {
      const { getByTestId, getByText } = render(<App />);
      expect(getByTestId('value').textContent).toBe('sun');

      act(() => getByText('toggle').click());
      expect(getByTestId('mode').textContent).toBe('dark');
      expect(getByTestId('value').textContent).toBe('moon');
      expect(html.classList.contains('twigs-dark')).toBe(true);

      act(() => getByText('toggle').click());
      expect(getByTestId('mode').textContent).toBe('light');
      expect(html.classList.contains('twigs-dark')).toBe(false);
    });

    test('setColorMode can ask for the device setting', () => {
      mockSystem(true);
      const { getByTestId, getByText } = render(<App />);
      act(() => getByText('system').click());
      expect(getByTestId('asked').textContent).toBe('system');
      expect(getByTestId('mode').textContent).toBe('dark');
    });

    test('the mode does not change unless the app passes the new one back', () => {
      const onModeChange = jest.fn();
      const { getByTestId, getByText } = render(
        <ThemeProvider mode="light" onModeChange={onModeChange}><Controls /></ThemeProvider>
      );
      act(() => getByText('toggle').click());
      expect(onModeChange).toHaveBeenCalledWith('dark');
      expect(getByTestId('mode').textContent).toBe('light');
    });
  });

  test('useColorMode is light outside a ThemeProvider', () => {
    const { getByTestId } = render(<ShowMode />);
    expect(getByTestId('mode').textContent).toBe('light');
  });
});

describe('ThemeContext', () => {
  const ShowClass = () => <span data-testid="class">{String(React.useContext(ThemeContext))}</span>;

  test('holds the class on <html> that carries the changed values', () => {
    const { getByTestId } = render(<ThemeProvider theme={{ fonts: { body: 'DM Sans' } }}><ShowClass /></ThemeProvider>);
    expect(themeClasses()).toEqual([getByTestId('class').textContent]);
  });

  test('is null when nothing is changed', () => {
    const { getByTestId } = render(<ThemeProvider><ShowClass /></ThemeProvider>);
    expect(getByTestId('class').textContent).toBe('null');
  });
});

describe('passing the default theme', () => {
  test('changes nothing, in light and in dark', () => {
    const { rerender } = render(<ThemeProvider theme={defaultTheme}><Box /></ThemeProvider>);
    expect(themeClasses()).toEqual([]);

    rerender(<ThemeProvider theme={defaultTheme} mode="dark"><Box /></ThemeProvider>);
    expect(themeClasses()).toEqual([]);
    expect(document.documentElement.classList.contains('twigs-dark')).toBe(true);
  });

  test('only the changed values are kept from a copy of the default theme', () => {
    const theme = { ...defaultTheme, colors: { ...defaultTheme.colors, primary500: '#123456' } };
    expect(mergeThemes(theme)).toEqual({ colors: { primary500: '#123456' } });
  });

  test('a default value is kept where it puts back a colour the brand changed', () => {
    const { colors } = mergeThemes({ colors: { primary500: defaultTheme.colors.primary500 } }, blue);
    expect(colors?.primary500).toBe('#00828D');
    expect(colors?.primary600).toBe('#025A9D');
  });

  test('the built-in Teal as a brand changes nothing', () => {
    const teal = createBrand('teal', {
      50: defaultTheme.colors.primary50,
      100: defaultTheme.colors.primary100,
      200: defaultTheme.colors.primary200,
      300: defaultTheme.colors.primary300,
      400: defaultTheme.colors.primary400,
      500: defaultTheme.colors.primary500,
      600: defaultTheme.colors.primary600,
      700: defaultTheme.colors.primary700,
      800: defaultTheme.colors.primary800,
      900: defaultTheme.colors.primary900
    });
    expect(mergeThemes({}, teal)).toEqual({});
  });
});

describe('resolveTheme', () => {
  const theme = { colors: { sidebarBg: { light: '#F3F4F6', dark: '#1C1F24' }, system500: '#3E90FD' }, fonts: { body: 'DM Sans' } };

  test('picks the value for the mode and keeps single values', () => {
    expect(resolveTheme(theme, 'light')).toEqual({ colors: { sidebarBg: '#F3F4F6', system500: '#3E90FD' }, fonts: { body: 'DM Sans' } });
    expect(resolveTheme(theme, 'dark').colors.sidebarBg).toBe('#1C1F24');
  });

  test('a value given for one mode only is used in both', () => {
    const half = { colors: { sidebarBg: { light: '#F3F4F6' } } } as unknown as Parameters<typeof resolveTheme>[0];
    expect(resolveTheme(half, 'dark').colors.sidebarBg).toBe('#F3F4F6');
  });
});

describe('mergeThemes', () => {
  test('holds only what is changed, not the default theme', () => {
    expect(mergeThemes({})).toEqual({});
    expect(mergeThemes({ fonts: { body: 'DM Sans' } })).toEqual({ fonts: { body: 'DM Sans' } });
  });

  test('a brand replaces the primary scale and nothing else', () => {
    const { colors } = mergeThemes({}, blue);
    expect(colors).toEqual(blue.colors);
  });

  test('a colour passed in the theme wins over the brand', () => {
    const { colors } = mergeThemes({ colors: { primary500: '#123456' } }, blue);
    expect(colors?.primary500).toBe('#123456');
    expect(colors?.primary600).toBe('#025A9D');
  });
});

describe('createBrand', () => {
  test('maps the ten shades onto the primary scale', () => {
    expect(blue.name).toBe('blue');
    expect(Object.keys(blue.colors)).toEqual([
      'primary50', 'primary100', 'primary200', 'primary300', 'primary400',
      'primary500', 'primary600', 'primary700', 'primary800', 'primary900'
    ]);
    expect(blue.colors.primary500).toBe('#046BB4');
  });

  test('names the shades that are missing', () => {
    const { 500: omitted500, 900: omitted900, ...incomplete } = blueScale;
    expect(() => createBrand('broken', incomplete as BrandScale)).toThrow('createBrand("broken"): missing shades 500, 900.');
  });
});

test('renders with a brand', () => {
  render(
    <ThemeProvider theme={{}} brand={blue} mode="dark">
      <Box />
    </ThemeProvider>
  );
});
