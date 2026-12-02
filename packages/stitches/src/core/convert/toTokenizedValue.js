import { toTailDashed } from './toTailDashed.js'

/** Returns a declaration value with transformed token values. */
export const toTokenizedValue = (
	/** @type {string} */
	value,
	/** @type {string} */
	prefix,
	/** @type {string} */
	scale,
) => value.replace(
	// a "$" token may contain dots ("$bg.neutral.surface.default"); a "--" custom property may not
	/([+-])?((?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?)?(?:(\$)([$\w-]+(?:\.[\w-]+)*)|(--)([$\w-]+))/g,
	($0, direction, multiplier, dollar, dollarToken, dashes, dashesToken) => {
		const separator = dollar || dashes
		const token = dollar ? dollarToken : dashesToken

		return (
			separator == "$" == !!multiplier
				? $0
			: (
				direction || separator == '--'
					? 'calc('
				: ''
			) + (
				'var(--' + (
					separator === '$'
						? toTailDashed(prefix) + (
							!token.includes('$')
								? toTailDashed(scale)
							: ''
						) + token.replace(/[$.]/g, '-')
					: token
				) + ')' + (
					direction || separator == '--'
						? '*' + (
							direction || ''
						) + (
							multiplier || '1'
						) + ')'
					: ''
				)
			)
		)
	},
)
