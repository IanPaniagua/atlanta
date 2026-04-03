import { describe, it, expect } from 'vitest'
import { ContactFormSchema } from '../lib/types'

describe('ContactFormSchema', () => {
  const valid = {
    name: 'Juan Pérez',
    phone: '987654321',
    role: 'maestro_pintor' as const,
    productInterest: 'latex' as const,
    message: 'Necesito cotización para mi proyecto',
    website: '',
  }

  it('accepts valid data', () => {
    expect(ContactFormSchema.safeParse(valid).success).toBe(true)
  })

  it('rejects phone not starting with 9', () => {
    const result = ContactFormSchema.safeParse({ ...valid, phone: '123456789' })
    expect(result.success).toBe(false)
  })

  it('rejects phone with wrong length', () => {
    const result = ContactFormSchema.safeParse({ ...valid, phone: '9876' })
    expect(result.success).toBe(false)
  })

  it('rejects short message', () => {
    const result = ContactFormSchema.safeParse({ ...valid, message: 'corto' })
    expect(result.success).toBe(false)
  })

  it('rejects short name', () => {
    const result = ContactFormSchema.safeParse({ ...valid, name: 'J' })
    expect(result.success).toBe(false)
  })

  it('fails honeypot if website is filled', () => {
    const result = ContactFormSchema.safeParse({ ...valid, website: 'http://bot.com' })
    expect(result.success).toBe(false)
  })
})
