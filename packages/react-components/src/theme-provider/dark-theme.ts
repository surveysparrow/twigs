import { createTheme } from '../stitches.config';
import { darkSemanticColors } from '../tokens';
import { darkThemeClass } from './dark-class';

/** The dark values of the semantic colour tokens, under the dark class. */
export const darkTheme = createTheme(darkThemeClass, { colors: darkSemanticColors });
