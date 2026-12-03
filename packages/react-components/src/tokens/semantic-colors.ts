/**
 * Semantic colour tokens: names that say what a colour is for.
 * Use them as '$bg.neutral.surface.default' in css and styled.
 * Each one has a light and a dark value, and each value points at a colour
 * from the theme, so it follows theme overrides.
 */
export const semanticTokens = {
  // Page backgrounds
  'canvas.default': { light: '$white900', dark: '$charcoal600' },
  'canvas.base': { light: '$aqua50', dark: '$charcoal800' },
  'canvas.alt': { light: '$aqua100', dark: '$charcoal900' },
  'canvas.app': { light: '$white900', dark: '$charcoal700' },

  // Backgrounds
  'bg.neutral.surface.default': { light: '$white900', dark: '$charcoal700' },
  'bg.neutral.surface.subtle': { light: '$neutral50', dark: '$charcoal800' },
  'bg.neutral.surface.muted': { light: '$neutral100', dark: '$charcoal500' },
  'bg.neutral.surface.emphasis': { light: '$neutral400', dark: '$charcoal50' },
  'bg.neutral.surface.strong': { light: '$neutral900', dark: '$secondary100' },
  'bg.neutral.overlay.subtle': { light: '$black50', dark: '$white50' },
  'bg.neutral.overlay.default': { light: '$black100', dark: '$white100' },
  'bg.brand.surface.default': { light: '$primary500', dark: '$primary500' },
  'bg.brand.surface.emphasis': { light: '$primary600', dark: '$primary600' },
  'bg.brand.surface.strong': { light: '$primary700', dark: '$primary700' },
  'bg.brand.overlay.subtle': { light: '$primaryAlpha100', dark: '$primaryAlpha300' },
  'bg.brand.overlay.default': { light: '$primaryAlpha200', dark: '$primaryAlpha400' },
  'bg.brand.overlay.emphasis': { light: '$primaryAlpha300', dark: '$primaryAlpha500' },
  'bg.support.surface.default': { light: '$secondary600', dark: '$secondary600' },
  'bg.support.surface.emphasis': { light: '$secondary700', dark: '$secondary700' },
  'bg.support.surface.strong': { light: '$secondary800', dark: '$secondary800' },
  'bg.support.overlay.subtle': { light: '$secondaryAlpha100', dark: '$secondaryAlpha300' },
  'bg.support.overlay.default': { light: '$secondaryAlpha200', dark: '$secondaryAlpha400' },
  'bg.support.overlay.emphasis': { light: '$secondaryAlpha300', dark: '$secondaryAlpha500' },
  'bg.support.overlay.strong': { light: '$secondaryAlpha400', dark: '$secondaryAlpha600' },
  'bg.accent.subtle': { light: '$accent50', dark: '$accentAlpha300' },
  'bg.accent.default': { light: '$accent100', dark: '$accentAlpha500' },
  'bg.accent.strong': { light: '$accent500', dark: '$accent500' },
  'bg.positive.subtle': { light: '$positive50', dark: '$positiveAlpha300' },
  'bg.positive.default': { light: '$positive100', dark: '$positiveAlpha500' },
  'bg.positive.strong': { light: '$positive600', dark: '$positive600' },
  'bg.negative.subtle': { light: '$negative100', dark: '$negativeAlpha300' },
  'bg.negative.default': { light: '$negative200', dark: '$negativeAlpha500' },
  'bg.negative.strong': { light: '$negative600', dark: '$negative600' },
  'bg.attention.subtle': { light: '$warning100', dark: '$warningAlpha300' },
  'bg.attention.default': { light: '$warning200', dark: '$warningAlpha500' },
  'bg.attention.strong': { light: '$warning600', dark: '$warning600' },
  'bg.inverse.overlay.subtle': { light: '$white200', dark: '$black200' },
  'bg.inverse.overlay.default': { light: '$white300', dark: '$black300' },
  'bg.inverse.overlay.emphasis': { light: '$white400', dark: '$black400' },
  'bg.elevation.sunken': { light: '$neutral50', dark: '$charcoal800' },
  'bg.elevation.default': { light: '$white900', dark: '$charcoal700' },
  'bg.elevation.raised': { light: '$white900', dark: '$charcoal600' },
  'bg.elevation.overlay': { light: '$white900', dark: '$charcoal500' },
  'bg.scrim.default': { light: '$black600', dark: '$black700' },
  'bg.state.hover': { light: '$black50', dark: '$white50' },
  'bg.state.pressed': { light: '$black100', dark: '$white100' },
  'bg.state.selected': { light: '$primaryAlpha200', dark: '$primaryAlpha400' },
  'bg.state.disabled': { light: '$neutral100', dark: '$charcoal500' },

  // Borders
  'border.positive.default': { light: '$positive200', dark: '$positiveAlpha600' },
  'border.positive.subtle': { light: '$positive100', dark: '$positiveAlpha500' },
  'border.positive.strong': { light: '$positive600', dark: '$positive600' },
  'border.attention.default': { light: '$warning300', dark: '$warningAlpha600' },
  'border.attention.subtle': { light: '$warning200', dark: '$warningAlpha500' },
  'border.attention.strong': { light: '$warning600', dark: '$warning600' },
  'border.accent.default': { light: '$accent200', dark: '$accentAlpha600' },
  'border.accent.subtle': { light: '$accent100', dark: '$accentAlpha500' },
  'border.accent.strong': { light: '$accent500', dark: '$accent500' },
  'border.neutral.subtle': { light: '$neutral100', dark: '$charcoal400' },
  'border.neutral.default': { light: '$neutral200', dark: '$charcoal300' },
  'border.neutral.emphasis': { light: '$neutral400', dark: '$charcoal100' },
  'border.neutral.strong': { light: '$neutral500', dark: '$secondary500' },
  'border.brand.subtle': { light: '$primary200', dark: '$primary800' },
  'border.brand.default': { light: '$primary300', dark: '$primary700' },
  'border.brand.emphasis': { light: '$primary400', dark: '$primary600' },
  'border.brand.strong': { light: '$primary500', dark: '$primary500' },
  'border.support.subtle': { light: '$secondary100', dark: '$secondary800' },
  'border.support.default': { light: '$secondary200', dark: '$secondary700' },
  'border.support.strong': { light: '$secondary600', dark: '$secondary600' },
  'border.negative.subtle': { light: '$negative200', dark: '$negativeAlpha500' },
  'border.negative.default': { light: '$negative300', dark: '$negativeAlpha700' },
  'border.negative.strong': { light: '$negative600', dark: '$negative600' },
  'border.inverse.subtle': { light: '$white400', dark: '$black400' },
  'border.inverse.default': { light: '$white500', dark: '$black500' },
  'border.inverse.strong': { light: '$white700', dark: '$black700' },
  'border.control.focus': { light: '$primary500', dark: '$primary300' },
  'border.control.default': { light: '$neutral500', dark: '$secondary500' },
  'border.control.hover': { light: '$neutral700', dark: '$secondary400' },
  'border.control.disabled': { light: '$neutral200', dark: '$charcoal300' },
  'border.canvas.workarea': { light: '$secondaryAlpha300', dark: '$charcoal400' },

  // Text
  'text.strong': { light: '$neutral900', dark: '$secondary50' },
  'text.default': { light: '$neutral800', dark: '$secondary200' },
  'text.muted': { light: '$neutral700', dark: '$secondary300' },
  'text.subtle': { light: '$neutral600', dark: '$secondary400' },
  'text.inverse': { light: '$white900', dark: '$neutral900' },
  'text.on-color': { light: '$white900', dark: '$white900' },
  'text.disabled': { light: '$neutral400', dark: '$charcoal50' },
  'text.positive.default': { light: '$positive800', dark: '$positive300' },
  'text.attention.default': { light: '$warning800', dark: '$warning300' },
  'text.accent.default': { light: '$accent800', dark: '$accent300' },
  'text.brand.default': { light: '$primary500', dark: '$primary300' },
  'text.brand.emphasis': { light: '$primary600', dark: '$primary200' },
  'text.brand.strong': { light: '$primary700', dark: '$primary100' },
  'text.support.default': { light: '$secondary600', dark: '$secondary300' },
  'text.support.emphasis': { light: '$secondary700', dark: '$secondary200' },
  'text.support.strong': { light: '$secondary800', dark: '$secondary100' },
  'text.negative.default': { light: '$negative800', dark: '$negative300' },
  'text.negative.strong': { light: '$negative900', dark: '$negative200' },

  // Icons
  'icon.strong': { light: '$neutral900', dark: '$secondary50' },
  'icon.default': { light: '$neutral800', dark: '$secondary200' },
  'icon.muted': { light: '$neutral700', dark: '$secondary300' },
  'icon.subtle': { light: '$neutral600', dark: '$secondary400' },
  'icon.inverse': { light: '$white900', dark: '$neutral900' },
  'icon.on-color': { light: '$white900', dark: '$white900' },
  'icon.disabled': { light: '$neutral400', dark: '$charcoal50' },
  'icon.positive.default': { light: '$positive800', dark: '$positive300' },
  'icon.attention.default': { light: '$warning800', dark: '$warning300' },
  'icon.accent.default': { light: '$accent800', dark: '$accent300' },
  'icon.brand.default': { light: '$primary500', dark: '$primary300' },
  'icon.brand.emphasis': { light: '$primary600', dark: '$primary200' },
  'icon.brand.strong': { light: '$primary700', dark: '$primary100' },
  'icon.support.default': { light: '$secondary600', dark: '$secondary300' },
  'icon.support.emphasis': { light: '$secondary700', dark: '$secondary200' },
  'icon.support.strong': { light: '$secondary800', dark: '$secondary100' },
  'icon.negative.default': { light: '$negative800', dark: '$negative300' },
  'icon.negative.strong': { light: '$negative900', dark: '$negative200' },

  // Shadow colours
  'shadow.subtle': { light: '$black100', dark: '$black400' },
  'shadow.default': { light: '$black200', dark: '$black600' },
  'shadow.strong': { light: '$black300', dark: '$black700' },

  // Charts
  'chart.grid': { light: '$neutral200', dark: '$charcoal300' },
  'chart.axis': { light: '$neutral400', dark: '$charcoal50' },
  'chart.series.1': { light: '$indigo500', dark: '$indigo400' },
  'chart.series.2': { light: '$mint500', dark: '$mint400' },
  'chart.series.3': { light: '$orange400', dark: '$orange300' },
  'chart.series.4': { light: '$rose500', dark: '$rose400' },
  'chart.series.5': { light: '$purple500', dark: '$purple400' },
  'chart.series.6': { light: '$warning500', dark: '$warning400' },
  'chart.series.7': { light: '$blue400', dark: '$blue300' },
  'chart.series.8': { light: '$secondary500', dark: '$secondary400' }
};

type SemanticColors = Record<keyof typeof semanticTokens, string>;

const valuesFor = (mode: 'light' | 'dark') => Object.fromEntries(
  Object.entries(semanticTokens).map(([name, value]) => [name, value[mode]])
) as SemanticColors;

/** Light values. Part of the default theme. */
export const semanticColors = valuesFor('light');

/** Dark values for the same names. Applied by darkTheme. */
export const darkSemanticColors = valuesFor('dark');
