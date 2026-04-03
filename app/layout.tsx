import type { Metadata } from 'next'
import { Barlow_Condensed, Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFAB from '@/components/ui/WhatsAppFAB'
import { FEATURE_FLAGS } from '@/lib/constants'
import './globals.css'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Atlanta Pinturas | Pinturas para Obra en Lima y Provincias',
  description:
    'Fabricación directa de pinturas látex, esmaltes y recubrimientos para maestros pintores y contratistas en Lima y provincias. 30+ años de experiencia. Precio directo sin intermediarios.',
  keywords:
    'pinturas Lima, pinturas para obra, pintura látex Peru, distribuidor pinturas Lima, pinturas para maestros pintores, pinturas para construcción',
  openGraph: {
    title: 'Atlanta Pinturas | Pinturas para Obra en Lima y Provincias',
    description:
      '30+ años fabricando pinturas para el contratista peruano. Precio directo. Entrega en Lima y provincias.',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'Atlanta Pinturas S.A.C.',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630 }],
    locale: 'es_PE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atlanta Pinturas | Pinturas para Obra en Lima y Provincias',
    description: '30+ años fabricando pinturas para el contratista peruano.',
    images: ['/images/og-image.jpg'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: process.env.NEXT_PUBLIC_SITE_URL },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Atlanta Pinturas S.A.C.',
  description: 'Fabricante y distribuidor de pinturas látex, esmaltes y recubrimientos en Lima, Perú.',
  url: process.env.NEXT_PUBLIC_SITE_URL,
  telephone: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lima',
    addressCountry: 'PE',
  },
  areaServed: ['Lima', 'Trujillo', 'Arequipa', 'Cusco', 'Piura', 'Chiclayo'],
  priceRange: 'S/.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {FEATURE_FLAGS.SHOW_GOOGLE_STRUCTURED_DATA && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        )}
      </head>
      <body className="font-body bg-white text-neutral-900 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFAB />
        <Analytics />
      </body>
    </html>
  )
}
