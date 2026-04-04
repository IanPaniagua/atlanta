import SectionHeading from '@/components/ui/SectionHeading'

const stats = [
  { value: '30+', label: 'años de fabricación' },
  { value: 'Lima', label: 'fabricación y distribución directa' },
  { value: '100%', label: 'precio directo de fábrica' },
]

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-16 md:py-24 bg-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeading
          title="30 Años Fabricando para el Que Construye de Verdad"
          centered
        />
        <p className="text-lg text-neutral-900 leading-relaxed max-w-2xl mx-auto mb-12">
          Atlanta Pinturas nació en Lima con una premisa simple: el maestro pintor y el contratista merecen pinturas de calidad profesional sin pagar el premium de las marcas retail. Durante tres décadas hemos perfeccionado nuestras fórmulas, construido relaciones de confianza con cientos de profesionales en Lima y provincias, y mantenido un compromiso que no cambia: precio directo de fábrica, entrega confiable, y producto consistente lote a lote.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 text-center">
          {stats.map(stat => (
            <div key={stat.value}>
              <p className="font-heading text-4xl md:text-5xl font-bold text-primary leading-tight">{stat.value}</p>
              <p className="text-sm text-neutral-600 mt-1 max-w-[140px]">{stat.label}</p>
            </div>
          ))}
        </div>
        {/* TODO: Replace with real facility photo */}
        <div className="mt-8 w-full rounded-xl bg-neutral-200 h-48 flex items-center justify-center">
          <p className="text-neutral-400 text-sm">Foto de instalaciones — próximamente</p>
        </div>
      </div>
    </section>
  )
}
