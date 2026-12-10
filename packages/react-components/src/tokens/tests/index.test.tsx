/**
 * The node environment is used because the jsdom version in this repo does not keep
 * the rules the engine writes, so getCssText() is empty there.
 * @jest-environment node
 */
import React from 'react';
import 'jest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Box } from '../../box';
import {
  css, defaultTheme, getCssText, theme, tokenVar
} from '../../stitches.config';
import { semanticTokens, semanticColors, darkSemanticColors } from '../index';
import { darkTheme } from '../../theme-provider/dark-theme';

/** Returns the declarations the engine writes for a style object. */
const declarations = (style: Parameters<typeof css>[0]) => {
  const className = css(style)().className.split(' ').pop();
  return getCssText().split(`.${className}{`)[1].split('}')[0];
};

describe('semantic colour tokens', () => {
  test('every token has a light and a dark value', () => {
    const incomplete = Object.entries(semanticTokens)
      .filter(([, value]) => !value.light || !value.dark)
      .map(([name]) => name);
    expect(incomplete).toEqual([]);
  });

  test('the light and dark values are split into the two colour sets', () => {
    expect(Object.keys(semanticColors)).toEqual(Object.keys(semanticTokens));
    expect(Object.keys(darkSemanticColors)).toEqual(Object.keys(semanticTokens));
    expect(semanticColors['canvas.default']).toBe('$white900');
    expect(darkSemanticColors['canvas.default']).toBe('$charcoal600');
  });

  test('every reference points at a colour in the theme', () => {
    const colors = defaultTheme.colors as Record<string, string>;
    const values = [...Object.values(semanticColors), ...Object.values(darkSemanticColors)];
    const missing = values
      .filter((value) => value.startsWith('$'))
      .filter((value) => !(value.slice(1) in colors));
    expect(missing).toEqual([]);
  });

  test('a dotted name resolves to a dashed variable', () => {
    expect(declarations({ backgroundColor: '$bg.neutral.surface.default' })).toBe('background-color:var(--twigs-colors-bg-neutral-surface-default)');
    expect(theme.colors['bg.neutral.surface.default'].variable).toBe('--twigs-colors-bg-neutral-surface-default');
  });

  test('works in a css prop', () => {
    const html = renderToStaticMarkup(<Box css={{ borderBottom: '1px solid $border.neutral.default' }} />);
    const className = (html.match(/class="([^"]+)"/) as RegExpMatchArray)[1].split(' ').pop();
    expect(getCssText()).toContain(`.${className}{border-bottom:1px solid var(--twigs-colors-border-neutral-default)}`);
  });

  test('existing colours are unchanged', () => {
    expect(defaultTheme.colors.primary500).toBe('#00828D');
    expect(declarations({ color: '$primary500', padding: '$8' })).toBe('color:var(--twigs-colors-primary500);padding:var(--twigs-space-8)');
  });
});

describe('dark theme', () => {
  test('overrides the semantic variables under its own class', () => {
    expect(`${darkTheme}`).toBe('twigs-dark');
    const rule = getCssText().split('.twigs-dark{')[1].split('}')[0];
    expect(rule).toContain('--twigs-colors-canvas-default:var(--twigs-colors-charcoal600)');
  });
});

describe('transparent shades and opacity helpers', () => {
  test('an alpha token mixes its solid colour with transparency', () => {
    expect(defaultTheme.colors.primaryAlpha100).toBe('color-mix(in srgb, $primary500 6%, transparent)');
  });

  test('opacity helpers reference the variable, so they follow the theme', () => {
    expect(declarations({ backgroundColorOpacity: ['$secondary500', 0.08] })).toBe('background-color:color-mix(in srgb, var(--twigs-colors-secondary500) 8%, transparent)');
    // an already transparent colour takes the given opacity, as it did before
    expect(declarations({ backgroundColorOpacity: ['$black500', 0.08] })).toBe('background-color:#00000014');
    expect(declarations({ colorOpacity: ['$text.default', 0.5] })).toBe('color:color-mix(in srgb, var(--twigs-colors-text-default) 50%, transparent)');
  });
});

describe('tokenVar', () => {
  test('returns the variable for a colour token', () => {
    expect(tokenVar('primary500')).toBe('var(--twigs-colors-primary500)');
    expect(tokenVar('icon.brand.default')).toBe('var(--twigs-colors-icon-brand-default)');
  });

  test('matches the variable the engine writes for the same token', () => {
    expect(tokenVar('icon.brand.default')).toBe(theme.colors['icon.brand.default'].computedValue);
    expect(tokenVar(8, 'space')).toBe(theme.space[8].computedValue);
  });

  test('accepts a leading $ and tokens added by a custom theme', () => {
    expect(tokenVar('$text.default')).toBe('var(--twigs-colors-text-default)');
    expect(tokenVar('mono', 'fonts')).toBe('var(--twigs-fonts-mono)');
  });
});
