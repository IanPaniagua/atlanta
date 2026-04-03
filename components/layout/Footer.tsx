import { NAV_LINKS, buildWhatsAppUrl } from '@/lib/constants'

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl('Hola Atlanta Pinturas, quisiera más información.')

  return (
    <footer className="bg-secondary text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Col 1 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="Atlanta Pinturas" width={36} height={36} />
              <span className="font-heading font-semibold text-lg">Atlanta Pinturas</span>
            </div>
            <p className="text-white/60 text-sm italic mb-4">La pintura del maestro que sabe calcular</p>
            <div className="space-y-2 text-sm text-white/80">
              <p>Lima, Perú</p>
              <p>01-XXX-XXXX / 9XX-XXX-XXX</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-success hover:text-success/80 transition-colors"
              >
                WhatsApp →
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="font-semibold mb-4 text-white/90">Navegación</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#garantia" className="text-sm text-white/70 hover:text-white transition-colors">
                  Garantía
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="font-semibold mb-4 text-white/90">30+ Años de Confianza</h3>
            <p className="text-sm text-white/70 mb-3">
              Fabricación directa en Lima. Precio justo para el profesional que construye.
            </p>
            <a
              href="#"
              className="text-sm text-accent hover:text-accent/80 transition-colors"
              aria-label="Ver perfil de Google Business de Atlanta Pinturas"
            >
              Ver en Google Business →
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/50">
          <p>© 2025 Atlanta Pinturas S.A.C. · Lima, Perú · Todos los derechos reservados</p>
          <p>Sitio desarrollado para uso comercial en Perú</p>
        </div>
      </div>
    </footer>
  )
}
