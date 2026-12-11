import { expect, it } from 'vitest'
import { add } from '../src/main.js'

it('returns 0 for an empty string', () => {
    expect(add('')).toBe(0)
})