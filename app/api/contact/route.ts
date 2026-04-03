import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { ContactFormSchema } from '@/lib/types'
import { validateServerEnv } from '@/lib/env'

export async function POST(request: NextRequest) {
  let env: ReturnType<typeof validateServerEnv>
  try {
    env = validateServerEnv()
  } catch {
    return NextResponse.json({ success: false, error: 'Error de configuración del servidor.' }, { status: 500 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, error: 'Solicitud inválida.' }, { status: 400 })
  }

  const parsed = ContactFormSchema.safeParse(body)
  if (!parsed.success) {
    const fields: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (key) fields[String(key)] = issue.message
    }
    return NextResponse.json({ success: false, error: 'Por favor revisa los campos del formulario.', fields }, { status: 400 })
  }

  const data = parsed.data

  // Honeypot check
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ success: true, message: 'Tu mensaje fue enviado. Te contactamos en menos de 24 horas.' })
  }

  const resend = new Resend(env.RESEND_API_KEY)

  const roleLabels: Record<string, string> = {
    maestro_pintor: 'Maestro Pintor',
    contratista: 'Contratista / Empresa',
    distribuidor: 'Interesado en ser distribuidor',
    otro: 'Otro',
  }
  const productLabels: Record<string, string> = {
    latex: 'Látex',
    esmalte: 'Esmalte Sintético',
    trafico: 'Pintura para Tráfico',
    especiales: 'Recubrimientos Especiales',
    varios: 'Varios',
  }

  const html = `
    <h2>Nueva consulta — Atlanta Pinturas</h2>
    <table style="border-collapse:collapse;width:100%">
      <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Nombre</td><td style="padding:8px;border:1px solid #eee">${data.name}</td></tr>
      <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Teléfono</td><td style="padding:8px;border:1px solid #eee">${data.phone}</td></tr>
      <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Empresa</td><td style="padding:8px;border:1px solid #eee">${data.company ?? '—'}</td></tr>
      <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Tipo</td><td style="padding:8px;border:1px solid #eee">${roleLabels[data.role] ?? data.role}</td></tr>
      <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Producto</td><td style="padding:8px;border:1px solid #eee">${productLabels[data.productInterest] ?? data.productInterest}</td></tr>
      <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Mensaje</td><td style="padding:8px;border:1px solid #eee">${data.message}</td></tr>
    </table>
  `

  try {
    await resend.emails.send({
      from: env.RESEND_FROM_EMAIL,
      to: env.RESEND_TO_EMAIL,
      subject: `Nueva consulta de ${data.name} — Atlanta Pinturas`,
      html,
    })
  } catch (err) {
    console.error('[contact] Resend error:', err)
    return NextResponse.json(
      { success: false, error: 'No pudimos enviar tu mensaje. Por favor intenta nuevamente o contáctanos por WhatsApp.' },
      { status: 500 }
    )
  }

  return NextResponse.json({ success: true, message: 'Tu mensaje fue enviado. Te contactamos en menos de 24 horas.' })
}
