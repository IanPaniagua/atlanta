'use client'

import Image from 'next/image'
import { buildWhatsAppUrl } from '@/lib/constants'
import { trackWhatsAppClick, trackProductCardClick } from '@/lib/analytics'
import type { Product } from '@/lib/types'

export default function ProductCard({ product }: { product: Product }) {
  const whatsappUrl = buildWhatsAppUrl(product.whatsappMessage)

  return (
    <article className="bg-white rounded-xl shadow-card border border-neutral-200 overflow-hidden flex flex-col">
      <div className="relative aspect-square bg-neutral-100">
        {/* TODO: Replace with real image */}
        <Image
          src={product.imageSrc}
          alt={`${product.name} — Atlanta Pinturas`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading text-xl font-semibold text-secondary mb-2">{product.name}</h3>
        <p className="text-neutral-600 text-sm leading-relaxed line-clamp-2 mb-4">{product.description}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {product.sizes.map(size => (
            <span key={size} className="rounded-full bg-neutral-100 border border-neutral-200 px-3 py-1 text-xs text-neutral-600">
              {size}
            </span>
          ))}
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => { trackWhatsAppClick('product'); trackProductCardClick(product.id) }}
          className="mt-auto block w-full rounded-lg bg-primary py-3 text-center text-sm font-semibold text-white hover:bg-primary/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label={`Solicitar precio de ${product.name} por WhatsApp`}
        >
          Solicitar Precio
        </a>
      </div>
    </article>
  )
}
