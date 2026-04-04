import Image from 'next/image'
import type { Testimonial } from '@/lib/types'
import Badge from './Badge'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="bg-white rounded-xl shadow-card border border-neutral-200 p-6 flex flex-col">
      {/* Comilla de apertura */}
      <span className="font-heading text-5xl text-primary leading-none mb-2" aria-hidden="true">&ldquo;</span>

      {/* Cita */}
      <p className="text-neutral-900 italic leading-relaxed flex-1">{testimonial.quote}</p>

      {/* Divider + autor */}
      <div className="mt-4 pt-4 border-t border-neutral-200">
        <div className="flex items-center justify-between gap-3">

          {/* Avatar + info */}
          <div className="flex items-center gap-3 min-w-0">
            {testimonial.avatar ? (
              <Image
                src={testimonial.avatar}
                alt={testimonial.name}
                width={48}
                height={48}
                className="rounded-full shrink-0 ring-2 ring-neutral-200"
              />
            ) : (
              /* Fallback inicial */
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0 ring-2 ring-neutral-200">
                <span className="text-white font-bold text-sm">
                  {testimonial.name.charAt(0)}
                </span>
              </div>
            )}
            <div className="min-w-0">
              <p className="font-semibold text-secondary truncate">{testimonial.name}</p>
              <p className="text-sm text-neutral-600 truncate">{testimonial.role} · {testimonial.location}</p>
              <p className="text-sm text-neutral-600 italic truncate">{testimonial.projectType}</p>
            </div>
          </div>

          {/* Logo empresa O badge */}
          <div className="shrink-0 flex flex-col items-end gap-2">
            {testimonial.companyLogo && (
              <Image
                src={testimonial.companyLogo}
                alt={testimonial.company ?? 'Logo empresa'}
                width={48}
                height={48}
                className="object-contain opacity-70"
              />
            )}
            {testimonial.badge && (
              <Badge variant="accent">{testimonial.badge}</Badge>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
