'use client'

import { buildWhatsAppUrl } from '@/lib/constants'
import { trackCoverageInquiry } from '@/lib/analytics'

export default function CoverageInquiryButton() {
  return (
    <a
      href={buildWhatsAppUrl('Hola Atlanta, quisiera consultar si hacen entregas en [mi zona].')}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackCoverageInquiry}
      className="inline-flex items-center justify-center rounded-lg border-2 border-primary text-primary px-4 py-2 text-sm font-semibold hover:bg-primary/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[44px]"
      aria-label="Consultar disponibilidad de entrega en tu zona por WhatsApp"
    >
      Consultar Disponibilidad
    </a>
  )
}
