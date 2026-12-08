// The upstream Stitches test runner shipped its own expect() with this one matcher that jest lacks.
expect.extend({
	toNotBe(received, expected) {
		const pass = !Object.is(received, expected)

		return {
			pass,
			message: () => `expected ${this.utils.printReceived(received)} ${pass ? 'to be' : 'not to be'} ${this.utils.printExpected(expected)}`,
		}
	},
})
