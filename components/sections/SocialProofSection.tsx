import SectionHeading from '@/components/ui/SectionHeading'
import TestimonialCard from '@/components/ui/TestimonialCard'
import { TESTIMONIALS } from '@/lib/constants'

export default function SocialProofSection() {
  return (
    <section id="testimonios" className="py-16 md:py-24 bg-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Lo Que Dicen Nuestros Clientes"
          subtitle="Maestros pintores y contratistas que confían en Atlanta hace años."
          centered
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map(t => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
