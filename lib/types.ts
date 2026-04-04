import { z } from 'zod'

export const ContactFormSchema = z.object({
  name: z.string().min(2, 'Ingresa tu nombre completo').max(100),
  phone: z.string().regex(/^9\d{8}$/, 'Número de WhatsApp inválido (debe ser 9 dígitos empezando con 9)'),
  company: z.string().max(100).optional(),
  role: z.enum(['maestro_pintor', 'contratista', 'distribuidor', 'otro'], {
    errorMap: () => ({ message: 'Selecciona una opción' }),
  }),
  productInterest: z.enum(['latex', 'esmalte', 'trafico', 'especiales', 'varios'], {
    errorMap: () => ({ message: 'Selecciona un producto' }),
  }),
  message: z.string().min(10, 'El mensaje es muy corto (mínimo 10 caracteres)').max(1000),
  website: z.string().max(0).optional(), // honeypot
})

export type ContactFormInput = z.infer<typeof ContactFormSchema>

export interface ContactFormResponse {
  success: true
  message: string
}

export interface ContactFormError {
  success: false
  error: string
  fields?: Record<string, string>
}

export interface Product {
  id: string
  name: string
  description: string
  sizes: string[]
  imageSrc: string
  whatsappMessage: string
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  location: string
  projectType: string
  badge?: 'Constructora' | 'Provincia'
  avatar?: string       // URL foto de perfil
  companyLogo?: string  // URL logo de empresa
  company?: string      // Nombre de la empresa
}

export interface CoverageData {
  limaDistricts: string[]
  provinces: { name: string; region: string }[]
}

export interface NavLink {
  label: string
  href: string
}

export interface Stat {
  value: string
  label: string
}

export interface Guarantee {
  icon: 'clock' | 'tag' | 'checkmark'
  title: string
  body: string
}
