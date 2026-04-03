import { describe, it, expect } from 'vitest'
import { cn, formatPhone } from '../lib/utils'

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('a', 'b')).toBe('a b')
  })
  it('handles conditional classes', () => {
    expect(cn('base', false && 'nope', 'yes')).toBe('base yes')
  })
})

describe('formatPhone', () => {
  it('formats 9-digit Peruvian number', () => {
    expect(formatPhone('987654321')).toBe('987 654 321')
  })
  it('returns input unchanged if not 9 digits', () => {
    expect(formatPhone('123')).toBe('123')
  })
})
