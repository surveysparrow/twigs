import { createStitches } from '../../src/core/index.js'

const make = () => createStitches({
	prefix: 'twigs',
	theme: {
		colors: {
			primary500: '#00828D',
			white900: '#FFFFFF',
			neutral200: '#E2E2E2',
			charcoal900: '#16181C',
			primaryAlpha100: 'color-mix(in srgb, $primary500 6%, transparent)',
			'bg.neutral.surface.default': '$white900',
			'bg.brand.overlay.subtle': '$primaryAlpha100',
			'border.neutral.default': '$neutral200',
			'text.on-color': '$white900',
		},
		space: { 4: '0.5rem', 8: '1rem', 10: '1.25rem', 24: '3rem' },
	},
})

/** Returns the declaration block the engine writes for a style object. */
const rule = (style) => {
	const { css, getCssText } = make()
	css(style)()
	return getCssText().split('@media{').pop().replace(/^\.[\w-]+/, '').replace(/}$/, '')
}

describe('Twigs: dotted token names', () => {
	test('theme variables are written with dashes', () => {
		const { css, getCssText } = make()
		css({ color: 'red' })()
		const cssText = getCssText()

		expect(cssText.includes('--twigs-colors-bg-neutral-surface-default:var(--twigs-colors-white900)')).toBe(true)
		expect(cssText.includes('--twigs-colors-text-on-color:var(--twigs-colors-white900)')).toBe(true)
		expect(cssText.includes('--twigs-colors-bg-brand-overlay-subtle:var(--twigs-colors-primaryAlpha100)')).toBe(true)
		expect(/--twigs-colors-[\w-]*\./.test(cssText)).toBe(false)
	})

	test('a theme value can mix a token with transparency', () => {
		const { css, getCssText } = make()
		css({ color: 'red' })()

		expect(getCssText().includes('--twigs-colors-primaryAlpha100:color-mix(in srgb, var(--twigs-colors-primary500) 6%, transparent)')).toBe(true)
	})

	test('whole value', () => {
		expect(rule({ backgroundColor: '$bg.neutral.surface.default' })).toBe('{background-color:var(--twigs-colors-bg-neutral-surface-default)}')
	})

	test('inside a composite value', () => {
		expect(rule({ borderBottom: '1px solid $border.neutral.default' })).toBe('{border-bottom:1px solid var(--twigs-colors-border-neutral-default)}')
	})

	test('with an explicit scale', () => {
		expect(rule({ boxShadow: '0 0 0 2px $colors$bg.brand.overlay.subtle' })).toBe('{box-shadow:0 0 0 2px var(--twigs-colors-bg-brand-overlay-subtle)}')
	})

	test('through a local variable', () => {
		expect(rule({ $$ring: '$colors$text.on-color', boxShadow: '0 0 0 2px $$ring' })).toBe('{--twigs--ring:var(--twigs-colors-text-on-color);box-shadow:0 0 0 2px var(--twigs--ring)}')
	})

	test('inside a nested selector', () => {
		expect(rule({ '&:hover': { color: '$text.on-color' } })).toBe(':hover{color:var(--twigs-colors-text-on-color)}')
	})

	test('token objects expose the dashed variable', () => {
		const { theme } = make()

		expect(String(theme.colors['bg.neutral.surface.default'])).toBe('var(--twigs-colors-bg-neutral-surface-default)')
		expect(theme.colors['bg.neutral.surface.default'].variable).toBe('--twigs-colors-bg-neutral-surface-default')
	})

	test('createTheme() overrides the same variable', () => {
		const { createTheme, getCssText } = make()
		const dark = createTheme('twigs-dark', { colors: { 'bg.neutral.surface.default': '$charcoal900' } })

		expect(`${dark}`).toBe('twigs-dark')
		expect(getCssText().includes('.twigs-dark{--twigs-colors-bg-neutral-surface-default:var(--twigs-colors-charcoal900)}')).toBe(true)
	})
})

describe('Twigs: existing token syntax is unchanged', () => {
	test('simple tokens', () => {
		expect(rule({ padding: '$8', color: '$primary500' })).toBe('{padding:var(--twigs-space-8);color:var(--twigs-colors-primary500)}')
	})

	test('shorthand', () => {
		expect(rule({ padding: '$4 $8' })).toBe('{padding:var(--twigs-space-4) var(--twigs-space-8)}')
	})

	test('negative', () => {
		expect(rule({ insetInlineStart: '-$10' })).toBe('{inset-inline-start:calc(var(--twigs-space-10)*-1)}')
	})

	test('calc with an explicit scale', () => {
		expect(rule({ height: 'calc(100% - $space$24)' })).toBe('{height:calc(100% - var(--twigs-space-24))}')
	})

	test('decimals next to tokens', () => {
		expect(rule({ margin: '$8 1.5px 0.5rem', transition: 'all .2s' })).toBe('{margin:var(--twigs-space-8) 1.5px 0.5rem;transition:all .2s}')
	})

	test('a full stop after a token is not part of its name', () => {
		expect(rule({ color: '$primary500.' })).toBe('{color:var(--twigs-colors-primary500).}')
	})

	test('custom properties do not take dots', () => {
		expect(rule({ width: '2--size.5' })).toBe('{width:calc(var(--size)*2).5}')
	})
})
