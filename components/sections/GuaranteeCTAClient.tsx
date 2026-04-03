'use client'

import { buildWhatsAppUrl } from '@/lib/constants'
import { trackWhatsAppClick } from '@/lib/analytics'

export default function GuaranteeCTA() {
  return (
    <a
      href={buildWhatsAppUrl('Hola Atlanta Pinturas, quisiera hacer mi primer pedido.')}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick('guarantee')}
      className="inline-flex items-center justify-center rounded-lg bg-white text-primary px-8 py-3 font-semibold hover:bg-white/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[44px]"
      aria-label="Hacer mi primer pedido por WhatsApp"
    >
      Hacer Mi Primer Pedido
    </a>
  )
}
