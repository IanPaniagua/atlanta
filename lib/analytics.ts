'use client'
import { track } from '@vercel/analytics'

export type WhatsAppSource = 'hero' | 'product' | 'fab' | 'referral' | 'contact' | 'coverage' | 'guarantee' | 'navbar'

export function trackWhatsAppClick(source: WhatsAppSource): void {
  track('whatsapp_cta_click', { source })
}

export function trackContactFormSubmitted(role: string, productInterest: string): void {
  track('contact_form_submitted', { role, productInterest })
}

export function trackContactFormError(error: string): void {
  track('contact_form_error', { error })
}

export function trackReferralClick(): void {
  track('referral_cta_click', {})
}

export function trackProductCardClick(product: string): void {
  track('product_card_click', { product })
}

export function trackCoverageInquiry(): void {
  track('coverage_inquiry_click', {})
}
