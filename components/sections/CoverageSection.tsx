import SectionHeading from '@/components/ui/SectionHeading'
import PeruMap from '@/components/ui/PeruMap'
import { COVERAGE, FEATURE_FLAGS, buildWhatsAppUrl } from '@/lib/constants'
import CoverageInquiryButton from './CoverageInquiryClient'

export default function CoverageSection() {
  return (
    <section id="cobertura" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Entregamos en Lima y Provincias"
          subtitle="Distribución directa en Lima. Coordinación a provincias con partners regionales."
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Peru Map */}
          <div className="max-w-sm mx-auto lg:mx-0 w-full">
            <PeruMap />
          </div>

          {/* Coverage details */}
          <div>
            <div>
              <h3 className="font-heading text-xl font-semibold text-secondary mb-4">Lima Metropolitana</h3>
              <div className="grid grid-cols-2 gap-2">
                {COVERAGE.limaDistricts.map(district => (
                  <div key={district} className="flex items-center gap-2 text-sm text-neutral-900">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-success shrink-0" aria-hidden="true">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                    {district}
                  </div>
                ))}
              </div>
            </div>

            {FEATURE_FLAGS.SHOW_PROVINCIAL_COVERAGE && (
              <div className="mt-6">
                <h3 className="font-heading text-xl font-semibold text-secondary mb-4">Provincias</h3>
                <ul className="space-y-2">
                  {COVERAGE.provinces.map(p => (
                    <li key={p.name} className="flex items-center gap-2 text-sm text-neutral-900">
                      <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                      {p.name} ({p.region})
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6">
              <p className="text-neutral-600 mb-3">¿Tu zona no aparece aquí?</p>
              <CoverageInquiryButton />
            </div>

            {FEATURE_FLAGS.SHOW_DISTRIBUTOR_CTA && (
              <div className="mt-6 p-4 bg-neutral-100 rounded-lg border border-neutral-200">
                <p className="font-semibold text-secondary">¿Eres distribuidor en provincias?</p>
                <p className="text-neutral-600 text-sm mt-1">
                  Buscamos partners regionales. Contacta para conocer las condiciones.
                </p>
                <a
                  href={buildWhatsAppUrl('Hola, me interesa ser distribuidor de Atlanta Pinturas en mi región.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center justify-center rounded-lg border-2 border-primary text-primary px-4 py-2 text-sm font-semibold hover:bg-primary/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Contactar como Distribuidor
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
