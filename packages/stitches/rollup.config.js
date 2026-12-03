const external = require('rollup-plugin-peer-deps-external');
const esbuild = require('rollup-plugin-esbuild').default;

const packageJson = require('./package.json');

/**
 * @type {import('rollup').RollupOptions}
 */
module.exports = {
  input: 'src/index.js',
  /**
   * @type {import('rollup').OutputOptions[]}
   */
  output: [
    {
      dir: 'dist/es',
      format: 'es',
      sourcemap: true,
      esModule: true,
      preserveModules: true,
      preserveModulesRoot: 'src',
      exports: 'named'
    },
    {
      dir: 'dist/cjs',
      format: 'cjs',
      sourcemap: true,
      preserveModules: true,
      preserveModulesRoot: 'src',
      exports: 'named'
    }
  ],
  external: [...Object.keys(packageJson.peerDependencies)],
  plugins: [
    external(),
    esbuild({
      include: /\.js$/,
      exclude: /node_modules/,
      sourceMap: true,
      target: 'es2017'
    })
  ]
};
