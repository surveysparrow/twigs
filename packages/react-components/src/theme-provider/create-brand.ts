const brandShades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

export type BrandShade = (typeof brandShades)[number];

/** The ten shades of a brand colour, from lightest (50) to darkest (900). */
export type BrandScale = Record<BrandShade, string>;

export type Brand = {
  name: string;
  colors: Record<`primary${BrandShade}`, string>;
};

/**
 * Defines a brand colour to pass to ThemeProvider's `brand` prop.
 * The brand replaces the primary scale, and the transparent shades and
 * semantic tokens built on that scale follow it.
 */
export const createBrand = (name: string, scale: BrandScale): Brand => {
  const missing = brandShades.filter((shade) => !scale?.[shade]);
  if (missing.length) {
    throw new Error(`createBrand("${name}"): missing shade${missing.length > 1 ? 's' : ''} ${missing.join(', ')}. A brand needs all ten shades from 50 to 900.`);
  }

  const colors = Object.fromEntries(
    brandShades.map((shade) => [`primary${shade}`, scale[shade]])
  ) as Brand['colors'];

  return { name, colors };
};
