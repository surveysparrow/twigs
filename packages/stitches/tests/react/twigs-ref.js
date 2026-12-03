import * as React from 'react'
import * as renderer from 'react-test-renderer'
import { createStitches } from '../../src/react/index.js'

describe('Twigs: ref forwarding', () => {
	test('an element rendered without a ref gets no ref prop', () => {
		const { styled } = createStitches()
		const Button = styled('button', {})

		let wrapper
		renderer.act(() => {
			wrapper = renderer.create(React.createElement(Button))
		})

		expect('ref' in wrapper.toJSON().props).toBe(false)
	})

	test('a ref still reaches the element', () => {
		const { styled } = createStitches()
		const Button = styled('button', {})
		const ref = React.createRef()

		renderer.act(() => {
			renderer.create(React.createElement(Button, { ref }), { createNodeMock: (element) => element.type })
		})

		expect(ref.current).toBe('button')
	})
})
