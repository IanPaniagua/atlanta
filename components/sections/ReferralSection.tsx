import Badge from '@/components/ui/Badge'
import SectionHeading from '@/components/ui/SectionHeading'
import ReferralCTA from './ReferralCTAClient'

const steps = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-primary" aria-hidden="true">
        <path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
    ),
    label: 'Refiere a un colega por WhatsApp',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-primary" aria-hidden="true">
        <path d="M20 6h-2.18c.07-.44.18-.87.18-1.3C18 2.12 15.88 0 13.3 0c-1.3 0-2.4.52-3.23 1.35L9 2.41 7.93 1.35C7.1.52 6 0 4.7 0 2.12 0 0 2.12 0 4.7c0 .44.1.87.18 1.3H0v2h20V6zM4 20v-8H2v8c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-8h-2v8H4z"/>
      </svg>
    ),
    label: 'Tu colega hace su primer pedido',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-primary" aria-hidden="true">
        <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
      </svg>
    ),
    label: 'Tú recibes 5% en tu próxima orden',
  },
]

export default function ReferralSection() {
  return (
    <section className="py-16 md:py-24 bg-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <Badge variant="accent" className="mb-4">PROGRAMA DE REFERIDOS</Badge>
        <SectionHeading
          title="Refiere a un Colega y Gana"
          subtitle="Por cada colega maestro o contratista que refieras a Atlanta y haga su primer pedido, recibe un 5% de descuento en tu próxima orden. Sin complicaciones."
          centered
        />

        <div className="flex flex-col md:flex-row items-start justify-center gap-4 md:gap-6 mb-10">
          {steps.map((step, i) => (
            <>
              <div key={step.label} className="flex flex-col items-center gap-3 w-[160px]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-card border border-neutral-200">
                  {step.icon}
                </div>
                <p className="text-sm text-neutral-900 text-center">{step.label}</p>
              </div>
              {i < steps.length - 1 && (
                <svg key={`arrow-${i}`} className="hidden md:block mt-5 shrink-0 text-neutral-400" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/>
                </svg>
              )}
            </>
          ))}
        </div>

        <ReferralCTA />
        <p className="text-sm text-neutral-600 mt-4">
          *Descuento aplicado automáticamente una vez confirmado el primer pedido del referido.
        </p>
      </div>
    </section>
  )
}
