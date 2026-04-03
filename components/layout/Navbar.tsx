'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { NAV_LINKS, buildWhatsAppUrl } from '@/lib/constants'
import { trackWhatsAppClick } from '@/lib/analytics'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map(l => l.href.replace('#', ''))
    const observers: IntersectionObserver[] = []

    sections.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry?.isIntersecting) setActiveSection(id) },
        { threshold: 0.3 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  const whatsappUrl = buildWhatsAppUrl('Hola Atlanta Pinturas, quisiera solicitar una cotización.')

  return (
    <nav className={`sticky top-0 z-40 bg-secondary text-white transition-all ${scrolled ? 'backdrop-blur-sm shadow-lg' : ''}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="#inicio" className="flex items-center gap-2 focus:ring-2 focus:ring-primary rounded">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Atlanta Pinturas logo" width={36} height={36} />
            <span className="font-heading font-semibold text-lg tracking-wide">Atlanta Pinturas</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${activeSection === link.href.replace('#', '') ? 'text-white font-semibold' : 'text-white/80 hover:text-white'}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('navbar')}
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90 transition-colors focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-secondary"
          >
            Cotizar por WhatsApp
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="md:hidden p-2 rounded focus:ring-2 focus:ring-primary"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            <span className="block w-6 h-0.5 bg-white mb-1.5 transition-all" />
            <span className="block w-6 h-0.5 bg-white mb-1.5 transition-all" />
            <span className="block w-6 h-0.5 bg-white transition-all" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 px-4 pb-4 pt-2 bg-secondary">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-white/80 hover:text-white text-sm border-b border-white/10 last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => { trackWhatsAppClick('navbar'); setMenuOpen(false) }}
            className="mt-4 flex items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white"
          >
            Cotizar por WhatsApp
          </a>
        </div>
      )}
    </nav>
  )
}
