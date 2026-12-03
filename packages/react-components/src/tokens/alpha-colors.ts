/** The opacity of each step, in percent. */
const alphaSteps = {
  50: 4,
  100: 6,
  200: 8,
  300: 15,
  400: 20,
  500: 25,
  600: 40,
  700: 60,
  800: 75,
  900: 90
} as const;

/** The colours that have transparent shades. */
const alphaScales = ['primary', 'secondary', 'accent', 'positive', 'negative', 'warning'] as const;

type AlphaToken = `${(typeof alphaScales)[number]}Alpha${keyof typeof alphaSteps}`;

/**
 * Transparent shades, named like primaryAlpha200. Each one is the 500 shade of its colour at the
 * opacity of its step, mixed in the browser so it follows whatever that colour is set to.
 */
export const alphaColors = Object.fromEntries(
  alphaScales.flatMap((scale) => Object.entries(alphaSteps).map(
    ([step, percent]) => [`${scale}Alpha${step}`, `color-mix(in srgb, $${scale}500 ${percent}%, transparent)`]
  ))
) as Record<AlphaToken, string>;
