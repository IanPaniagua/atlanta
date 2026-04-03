'use client'

import { buildWhatsAppUrl } from '@/lib/constants'
import { trackReferralClick } from '@/lib/analytics'

export default function ReferralCTA() {
  return (
    <a
      href={buildWhatsAppUrl('Hola Atlanta, quiero referir a un colega. ¿Cómo funciona el programa?')}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackReferralClick}
      className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 font-semibold text-white hover:bg-primary/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[44px]"
      aria-label="Referir a un colega y ganar descuento en Atlanta Pinturas"
    >
      Referir Ahora
    </a>
  )
}
