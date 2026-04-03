'use client'

import { buildWhatsAppUrl } from '@/lib/constants'
import { trackWhatsAppClick } from '@/lib/analytics'

export default function HeroCTA() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <a
        href={buildWhatsAppUrl('Hola Atlanta Pinturas, vi su página web y quiero cotizar para mi proyecto.')}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick('hero')}
        className="pointer-events-auto w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-white hover:bg-primary/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 min-h-[44px] uppercase tracking-wide"
        aria-label="Cotizar por WhatsApp con Atlanta Pinturas"
      >
        Cotizar por WhatsApp
      </a>
      <a
        href="#productos"
        className="pointer-events-auto inline-flex items-center justify-center rounded-lg border-2 border-secondary text-secondary px-8 py-4 text-lg font-semibold hover:bg-secondary/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 min-h-[44px]"
      >
        Ver Productos
      </a>
    </div>
  )
}
