import Badge from '@/components/ui/Badge'
import { GUARANTEES } from '@/lib/constants'
import GuaranteeCTA from './GuaranteeCTAClient'

const iconMap = {
  clock: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-accent" aria-hidden="true">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 16L11 13.99V7h1.5v6.25l4.5 2.67-1.26 2.08z"/>
    </svg>
  ),
  tag: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-accent" aria-hidden="true">
      <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/>
    </svg>
  ),
  checkmark: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-accent" aria-hidden="true">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
    </svg>
  ),
}

export default function GuaranteeSection() {
  return (
    <section id="garantia" className="py-16 md:py-24 bg-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <Badge variant="white" className="mb-6">GARANTÍA ATLANTA</Badge>
        <h2 className="font-heading text-3xl md:text-4xl font-semibold text-white mb-4">
          Tu Primer Pedido Sin Riesgo
        </h2>
        <p className="text-lg text-white/90 mb-10 max-w-xl mx-auto">
          Si no cumplimos, lo resolvemos. Sin excusas.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {GUARANTEES.map(g => (
            <div key={g.title} className="bg-white rounded-xl p-6 text-left shadow-card">
              <div className="mb-3">{iconMap[g.icon]}</div>
              <h3 className="font-semibold text-secondary mb-2">{g.title}</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">{g.body}</p>
            </div>
          ))}
        </div>

        <GuaranteeCTA />
      </div>
    </section>
  )
}
