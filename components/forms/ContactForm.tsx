'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ContactFormSchema, type ContactFormInput } from '@/lib/types'
import { trackContactFormSubmitted, trackContactFormError } from '@/lib/analytics'
import { buildWhatsAppUrl } from '@/lib/constants'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [apiError, setApiError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(ContactFormSchema),
  })

  const onSubmit = async (data: ContactFormInput) => {
    setStatus('loading')
    setApiError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json() as { success: boolean; message?: string; error?: string }
      if (json.success) {
        setStatus('success')
        trackContactFormSubmitted(data.role, data.productInterest)
        reset()
      } else {
        setStatus('error')
        setApiError(json.error ?? 'Error al enviar. Intenta nuevamente.')
        trackContactFormError(json.error ?? 'unknown')
      }
    } catch {
      setStatus('error')
      setApiError('No pudimos enviar tu mensaje. Por favor intenta nuevamente.')
      trackContactFormError('network_error')
    }
  }

  const inputClass = 'w-full rounded-lg border border-neutral-200 bg-neutral-100 px-4 py-3 text-neutral-900 placeholder-neutral-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary min-h-[44px] text-sm'
  const labelClass = 'block text-sm font-medium text-neutral-900 mb-1'
  const errorClass = 'mt-1 text-xs text-error'

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col h-full gap-5">
      <div className="space-y-5 flex-1">
        {/* Honeypot */}
        <input
          type="text"
          style={{ display: 'none' }}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          {...register('website')}
        />

        {/* Name */}
        <div>
          <label htmlFor="name" className={labelClass}>Nombre completo *</label>
          <input
            id="name"
            type="text"
            placeholder="Juan Pérez"
            className={inputClass}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />
          {errors.name && <p id="name-error" className={errorClass} role="alert">{errors.name.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className={labelClass}>WhatsApp / Teléfono *</label>
          <input
            id="phone"
            type="tel"
            placeholder="987 654 321"
            className={inputClass}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            {...register('phone')}
          />
          {errors.phone && <p id="phone-error" className={errorClass} role="alert">{errors.phone.message}</p>}
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" className={labelClass}>Empresa u Obra (opcional)</label>
          <input
            id="company"
            type="text"
            placeholder="Constructora Ejemplo SAC"
            className={inputClass}
            {...register('company')}
          />
        </div>

        {/* Role */}
        <div>
          <label htmlFor="role" className={labelClass}>¿Cómo nos contactas? *</label>
          <select
            id="role"
            className={inputClass}
            aria-describedby={errors.role ? 'role-error' : undefined}
            {...register('role')}
          >
            <option value="">Selecciona una opción</option>
            <option value="maestro_pintor">Maestro Pintor</option>
            <option value="contratista">Contratista / Empresa</option>
            <option value="distribuidor">Interesado en ser distribuidor</option>
            <option value="otro">Otro</option>
          </select>
          {errors.role && <p id="role-error" className={errorClass} role="alert">{errors.role.message}</p>}
        </div>

        {/* Product */}
        <div>
          <label htmlFor="productInterest" className={labelClass}>Producto de interés *</label>
          <select
            id="productInterest"
            className={inputClass}
            aria-describedby={errors.productInterest ? 'product-error' : undefined}
            {...register('productInterest')}
          >
            <option value="">Selecciona un producto</option>
            <option value="latex">Látex</option>
            <option value="esmalte">Esmalte Sintético</option>
            <option value="trafico">Pintura para Tráfico</option>
            <option value="especiales">Recubrimientos Especiales</option>
            <option value="varios">Varios</option>
          </select>
          {errors.productInterest && <p id="product-error" className={errorClass} role="alert">{errors.productInterest.message}</p>}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className={labelClass}>Mensaje *</label>
          <textarea
            id="message"
            rows={4}
            placeholder="Cuéntanos sobre tu proyecto..."
            className={`${inputClass} min-h-[120px] resize-y`}
            aria-describedby={errors.message ? 'message-error' : undefined}
            {...register('message')}
          />
          {errors.message && <p id="message-error" className={errorClass} role="alert">{errors.message.message}</p>}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full rounded-lg bg-primary py-3 font-semibold text-white hover:bg-primary/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 disabled:pointer-events-none min-h-[44px] flex items-center justify-center gap-2"
      >
        {status === 'loading' ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Enviando...
          </>
        ) : 'Enviar Consulta'}
      </button>

      {/* Success */}
      {status === 'success' && (
        <div className="rounded-lg border border-success bg-success/10 p-4" role="alert">
          <p className="text-sm font-medium text-success">
            ✓ ¡Mensaje enviado! Te contactamos en menos de 24 horas. Para urgencias, escríbenos por WhatsApp.
          </p>
          <a
            href={buildWhatsAppUrl('Hola Atlanta Pinturas, quisiera más información sobre mi consulta.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-success underline"
          >
            Ir a WhatsApp →
          </a>
        </div>
      )}

      {/* Error */}
      {status === 'error' && (
        <div className="rounded-lg border border-error bg-error/10 p-4" role="alert">
          <p className="text-sm text-error">{apiError}</p>
        </div>
      )}
    </form>
  )
}
