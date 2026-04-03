import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { validateServerEnv } from '../lib/env'

describe('validateServerEnv', () => {
  const original = { ...process.env }

  beforeEach(() => {
    process.env.RESEND_API_KEY = 're_test'
    process.env.RESEND_TO_EMAIL = 'to@test.com'
    process.env.RESEND_FROM_EMAIL = 'from@test.com'
  })

  afterEach(() => {
    process.env = { ...original }
  })

  it('returns env vars when all present', () => {
    const env = validateServerEnv()
    expect(env.RESEND_API_KEY).toBe('re_test')
    expect(env.RESEND_TO_EMAIL).toBe('to@test.com')
    expect(env.RESEND_FROM_EMAIL).toBe('from@test.com')
  })

  it('throws when env var is missing', () => {
    delete process.env.RESEND_API_KEY
    expect(() => validateServerEnv()).toThrow('RESEND_API_KEY')
  })
})
