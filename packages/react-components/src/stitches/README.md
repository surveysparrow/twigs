# Twigs styling engine

The styling engine behind Twigs: `styled`, the `css` prop, `keyframes`, `globalCss` and `createTheme`.

This folder is a fork of [`@stitches/react`](https://github.com/stitchesjs/stitches) at `v1.2.8` (commit `c268db3`). The upstream repository was archived on 25 April 2026, so Twigs carries the code itself.

It is part of `@sparrowengg/twigs-react` and is not published on its own. Application code imports `styled`, `css`, `keyframes` and the `CSS`, `VariantProps`, `ComponentProps` and `ScaleValue` types from `@sparrowengg/twigs-react`.

## Layout

| Path | Upstream source |
| --- | --- |
| `core` | `packages/core/src` |
| `react` | `packages/react/src` |
| `types` | `packages/react/types` |
| `tests/core` | `packages/core/tests` |
| `tests/react` | `packages/react/tests` |

## Changes from upstream

- Import paths between `core` and `react` were updated for the single-folder layout.
- `index.d.ts` points TypeScript at `types/`, because the engine source is plain JavaScript.
- `core/utility/index.d.ts` is an unused upstream file that does not compile, so `core` is excluded in the Twigs `tsconfig` files.
- The engine is built as part of Twigs, and the tests run on jest.
- `tests/core/issue-450.js`: two outer `test()` blocks became `describe()`, because jest does not allow nested tests.
- `tests/react/issue-416.js`: the render moved out of a `test()` callback, because jest runs those later than the upstream runner did.
- `tests/core/types.test.ts`: two lines carry `@ts-expect-error`. Upstream never compiled this file, and those two lines fail against the untouched upstream types on TypeScript 4.6 and 5.3 alike. Both are now asserted, so `test:engine-types` covers every type test.

### Behaviour changes

Record every change in behaviour here.

- **Dotted token names.** A token name may contain dots, such as `bg.neutral.surface.default`. It is used as `$bg.neutral.surface.default`, and its CSS variable is written with dashes (`--twigs-colors-bg-neutral-surface-default`), because a dot is not valid in a variable name. Changed in `ThemeToken.js`, `createTheme.js` and `toTokenizedValue.js`; covered by `tests/core/twigs-dotted-tokens.js`. Only `$` tokens take dots. Text such as `$10.00` now reads as one token name, which only matters if such text is passed as a style value.
- **`ref` is only forwarded when there is one.** `styled` components no longer set `ref: null` on the element. React 19 treats `ref` as a normal prop, so the old behaviour added a stray prop there. Changed in `react/features/styled.js`; covered by `tests/react/twigs-ref.js`.

## Scripts

```sh
yarn test:engine        # upstream runtime tests (jest.stitches.config.json)
yarn test:engine-types  # type-checks types/ and the upstream type tests (tsconfig.stitches.json)
yarn test               # component tests, then both of the above
```

## License

MIT. The original copyright notice is kept in `LICENSE.md`.
