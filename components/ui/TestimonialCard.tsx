import type { Testimonial } from '@/lib/types'
import Badge from './Badge'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="bg-white rounded-xl shadow-card border border-neutral-200 p-6 flex flex-col">
      <span className="font-heading text-5xl text-primary leading-none mb-2" aria-hidden="true">&ldquo;</span>
      <p className="text-neutral-900 italic leading-relaxed flex-1">{testimonial.quote}</p>
      <div className="mt-4 pt-4 border-t border-neutral-200">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold text-secondary">{testimonial.name}</p>
            <p className="text-sm text-neutral-600">{testimonial.role} · {testimonial.location}</p>
            <p className="text-sm text-neutral-600 italic">{testimonial.projectType}</p>
          </div>
          {testimonial.badge && (
            <Badge variant="accent" className="shrink-0 mt-1">
              {testimonial.badge}
            </Badge>
          )}
        </div>
      </div>
    </article>
  )
}
