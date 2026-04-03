import HeroCTA from './HeroCTAClient'
import HeroGridBackground from '@/components/ui/HeroGridBackground'

export default function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Fondo mosaico de tiles — visible en toda la sección */}
      <HeroGridBackground />

      {/* Contenido centrado sobre el bg */}
      {/* pointer-events-none en todos los wrappers — los tiles reciben hover en toda la sección */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20 pointer-events-none">

        {/* Glass card */}
        <div className="w-full max-w-2xl text-center bg-white/75 backdrop-blur-md rounded-2xl px-8 py-10 shadow-xl border border-white/60">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-secondary leading-tight mb-4 uppercase">
            La Pintura del Maestro que Sabe Calcular
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed mb-1">
            Fabricación directa · Precio sin intermediarios · Lima y provincias
          </p>
          <p className="text-sm text-neutral-600 mb-8">
            30 años fabricando pinturas en Perú
          </p>
          <HeroCTA />
        </div>

        {/* Trust bar */}
        <div className="mt-6 w-full max-w-2xl flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 bg-white/75 backdrop-blur-md rounded-xl py-4 px-6 border border-white/60 shadow-md">
          {[
            '✓ 30+ años de experiencia',
            '✓ Fabricación propia en Lima',
            '✓ Entrega en provincias',
          ].map(item => (
            <span key={item} className="text-sm font-medium text-neutral-900">{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
