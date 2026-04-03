export function validateServerEnv(): {
  RESEND_API_KEY: string
  RESEND_TO_EMAIL: string
  RESEND_FROM_EMAIL: string
} {
  const required = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    RESEND_TO_EMAIL: process.env.RESEND_TO_EMAIL,
    RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
  }

  const missing = Object.entries(required)
    .filter(([, value]) => !value)
    .map(([key]) => key)

  if (missing.length > 0) {
    throw new Error(
      `Missing required server environment variables: ${missing.join(', ')}\n` +
        `Check .env.example for documentation.`
    )
  }

  return required as { RESEND_API_KEY: string; RESEND_TO_EMAIL: string; RESEND_FROM_EMAIL: string }
}
