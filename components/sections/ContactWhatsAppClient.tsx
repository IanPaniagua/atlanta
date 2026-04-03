'use client'

import { buildWhatsAppUrl } from '@/lib/constants'
import { trackWhatsAppClick } from '@/lib/analytics'

export default function ContactWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl('Hola Atlanta Pinturas, quisiera solicitar una cotización.')}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick('contact')}
      className="flex w-full items-center justify-center rounded-lg bg-success py-4 text-lg font-semibold text-white hover:bg-success/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-success min-h-[44px]"
      aria-label="Abrir WhatsApp para cotizar con Atlanta Pinturas"
    >
      Abrir WhatsApp
    </a>
  )
}
