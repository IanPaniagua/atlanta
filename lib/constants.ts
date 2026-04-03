import type { Product, Testimonial, CoverageData, NavLink, Guarantee } from './types'

export const FEATURE_FLAGS = {
  SHOW_REFERRAL_SECTION: true,
  SHOW_PROVINCIAL_COVERAGE: true,
  SHOW_DISTRIBUTOR_CTA: true,
  SHOW_GOOGLE_STRUCTURED_DATA: true,
} as const

export const WHATSAPP_BASE_URL = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`
}

export const PRODUCTS: Product[] = [
  {
    id: 'latex',
    name: 'Látex Interior y Exterior',
    description: 'Alta cobertura y resistencia a la intemperie. Para todo tipo de superficie.',
    sizes: ['Cuarto de galón', 'Galón', 'Balde 4 gal', 'Balde 20 gal'],
    imageSrc: '/images/products/latex.webp',
    whatsappMessage: 'Hola, quisiera cotizar Látex Interior/Exterior de Atlanta Pinturas.',
  },
  {
    id: 'esmalte',
    name: 'Esmalte Sintético',
    description: 'Acabado brillante duradero para madera y metal. Secado rápido.',
    sizes: ['Cuarto de galón', 'Galón', 'Balde 4 gal'],
    imageSrc: '/images/products/esmalte.webp',
    whatsappMessage: 'Hola, quisiera cotizar Esmalte Sintético de Atlanta Pinturas.',
  },
  {
    id: 'trafico',
    name: 'Pintura para Tráfico',
    description: 'Demarcación de pavimentos, estacionamientos y pistas. Alta visibilidad.',
    sizes: ['Galón', 'Balde 4 gal', 'Balde 20 gal'],
    imageSrc: '/images/products/trafico.webp',
    whatsappMessage: 'Hola, quisiera cotizar Pintura para Tráfico de Atlanta Pinturas.',
  },
  {
    id: 'especiales',
    name: 'Recubrimientos Especiales',
    description: 'Impermeabilizantes, anticorrosivos y acabados técnicos para obra civil.',
    sizes: ['Galón', 'Balde 4 gal', 'Balde 20 gal'],
    imageSrc: '/images/products/especiales.webp',
    whatsappMessage: 'Hola, quisiera cotizar Recubrimientos Especiales de Atlanta Pinturas.',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Llevo 8 años usando Atlanta en todos mis proyectos. La cobertura es pareja, el precio me permite ganar bien, y siempre me entregan a tiempo. No cambio.',
    name: 'Roberto C.',
    role: 'Maestro Pintor',
    location: 'San Juan de Lurigancho, Lima',
    projectType: 'Edificios residenciales',
  },
  {
    id: '2',
    quote: 'Para una constructora pequeña como la nuestra, el precio de Sherwin-Williams simplemente no cuadra en el presupuesto. Con Atlanta completamos proyectos con calidad profesional a precio justo.',
    name: 'Ing. Patricia M.',
    role: 'Supervisora de Obra',
    location: 'Surco, Lima',
    projectType: 'Proyecto de 24 departamentos',
    badge: 'Constructora',
  },
  {
    id: '3',
    quote: 'Me recomendaron Atlanta por WhatsApp hace dos años. Desde el primer pedido quedé satisfecho. Ahora se los recomiendo yo a mis colegas. Aquí en Trujillo nos cuesta mucho conseguir pinturas a buen precio.',
    name: 'Marco A.',
    role: 'Maestro Pintor',
    location: 'Trujillo, La Libertad',
    projectType: 'Viviendas unifamiliares',
    badge: 'Provincia',
  },
  {
    id: '4',
    quote: 'Lo que más valoro es que el precio que me dicen es el precio que pago. Sin sorpresas en la factura. Para calcular un proyecto necesito saber exactamente cuánto me va a costar cada galón.',
    name: 'Carlos H.',
    role: 'Contratista',
    location: 'Callao, Lima',
    projectType: 'Obras de mediana escala',
  },
  {
    id: '5',
    quote: 'Probé Atlanta por recomendación de un compañero. Usé látex en 3 pisos de un edificio en Jesús María. Rendimiento igual a las marcas caras. Precio mucho mejor. Voy a seguir pidiendo.',
    name: 'Luis F.',
    role: 'Maestro Pintor',
    location: 'Breña, Lima',
    projectType: 'Edificio de 3 pisos',
  },
]

export const COVERAGE: CoverageData = {
  limaDistricts: [
    'San Juan de Lurigancho', 'Los Olivos', 'Surco', 'Miraflores', 'San Isidro',
    'Callao', 'Villa El Salvador', 'Ate', 'San Martín de Porres', 'Jesús María',
    'Breña', 'Lince', 'La Victoria', 'Cercado de Lima', 'Comas',
  ],
  provinces: [
    { name: 'Trujillo', region: 'La Libertad' },
    { name: 'Arequipa', region: 'Arequipa' },
    { name: 'Cusco', region: 'Cusco' },
    { name: 'Piura', region: 'Piura' },
    { name: 'Chiclayo', region: 'Lambayeque' },
  ],
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Productos', href: '#productos' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Cobertura', href: '#cobertura' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

export const GUARANTEES: Guarantee[] = [
  {
    icon: 'clock',
    title: 'Entrega en Fecha',
    body: 'Te confirmamos una fecha de entrega y la cumplimos. Si no llegamos a tiempo, la siguiente orden tiene prioridad absoluta.',
  },
  {
    icon: 'tag',
    title: 'Precio Exacto',
    body: 'El precio que te cotizamos es el precio que pagas. Sin cargos adicionales, sin ajustes de último minuto, sin sorpresas en la factura.',
  },
  {
    icon: 'checkmark',
    title: 'Cobertura Garantizada',
    body: 'Nuestras pinturas cubren lo que dicen en la especificación. Si tienes un problema de rendimiento en tu primer pedido, lo reponemos.',
  },
]
