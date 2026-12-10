import { ThemeProvider, createBrand } from '../src/theme-provider'

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
}

// an example brand, to check that components follow a brand other than the built-in Teal
const blue = createBrand('blue', {
  50: '#E9F4FC',
  100: '#CCE5F9',
  200: '#99CCF3',
  300: '#66B2EC',
  400: '#3399E6',
  500: '#046BB4',
  600: '#025A9D',
  700: '#02497E',
  800: '#00335A',
  900: '#001F38',
});

const brands = { teal: undefined, blue };

export const globalTypes = {
  mode: {
    description: 'Colour mode',
    defaultValue: 'light',
    toolbar: {
      title: 'Mode',
      icon: 'mirror',
      items: ['light', 'dark', 'system'],
      dynamicTitle: true,
    },
  },
  brand: {
    description: 'Brand colour',
    defaultValue: 'teal',
    toolbar: {
      title: 'Brand',
      icon: 'paintbrush',
      items: ['teal', 'blue'],
      dynamicTitle: true,
    },
  },
};

export const decorators = [
  (Story, context) => (
    <ThemeProvider
      theme={{
        fonts: {
          body: "'DM sans', sans-serif",
        },
      }}
      mode={context.globals.mode}
      brand={brands[context.globals.brand]}
    >
      <Story />
    </ThemeProvider>
  ),
];
