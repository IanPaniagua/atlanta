import Badge from '@/components/ui/Badge'
import SectionHeading from '@/components/ui/SectionHeading'

const problems = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-primary" aria-hidden="true">
        <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
      </svg>
    ),
    problem: 'Precios inflados de marca',
    solution: 'En Atlanta compras directo al fabricante. Sin distribuidores intermediarios que inflen el precio. Tu margen se mantiene.',
    badge: 'Hasta 30% menos',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-primary" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    ),
    problem: 'Distribución irregular en provincias',
    solution: 'Llegamos donde las grandes marcas no llegan. Distribución directa a Lima y coordinada a provincias. Tu obra no para por falta de material.',
    badge: 'Lima y provincias',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-primary" aria-hidden="true">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
      </svg>
    ),
    problem: 'Inconsistencia entre lotes',
    solution: '30 años con la misma fórmula. Fabricación controlada en Lima. El color y la cobertura son iguales lote a lote. Tus clientes no lo notan. Tú sí.',
    badge: 'Fórmula consistente',
  },
]

export default function ProblemsSection() {
  return (
    <section id="por-que-atlanta" className="py-16 md:py-24 bg-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="La Pintura de Obra No Debería Costar Como Pintura de Retail"
          subtitle="Atlanta resuelve los tres problemas que más afectan al contratista peruano."
          centered
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((item) => (
            <div key={item.problem} className="bg-white rounded-xl p-6 shadow-card border border-neutral-200">
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-primary mb-2">{item.problem}</h3>
              <p className="text-neutral-900 text-sm leading-relaxed mb-4">{item.solution}</p>
              <Badge variant="accent">{item.badge}</Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
