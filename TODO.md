# TODO — Atlanta Pinturas

## Pendiente: GA4 Analytics

**Qué hacer:**
1. Crear propiedad en [analytics.google.com](https://analytics.google.com)
2. Obtener el Measurement ID (formato `G-XXXXXXXXXX`)
3. Instalar `@next/third-parties` o `gtag` en el proyecto
4. Agregar el ID como variable de entorno: `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`
5. Inicializar GA4 en `app/layout.tsx`
6. Todos los eventos ya están tipados en `lib/analytics.ts` — solo conectar al `gtag`

**Eventos ya implementados (listos para GA4):**
- `whatsapp_cta_click` — por fuente (hero, fab, product, navbar, coverage, guarantee, referral, contact)
- `contact_form_submitted` — con rol y producto de interés
- `contact_form_error`
- `referral_cta_click`
- `product_card_click` — por producto
- `coverage_inquiry_click`

**Métricas manuales (no requieren código):**
- GBP calls + WhatsApp + direction requests → GBP Manager → pestaña Performance
- WhatsApp quote-to-order conversion → Google Sheet CRM (ver instrucciones en brief)
- Referral attributed customers → hoja de seguimiento de referidos
- Sean Ellis PMF score → encuesta manual por WhatsApp a top 20-30 cuentas
- Provincial distributor pipeline → Provincial Distribution Validation Report

---

## Pendiente: Contenido real

- [ ] Reemplazar imágenes de productos en `public/images/products/` con fotos reales en WebP
- [ ] Reemplazar avatares de testimonios (`lib/constants.ts`) con fotos reales de clientes
- [ ] Agregar embed real de Google Maps en `ContactSection.tsx`
- [ ] Actualizar dirección real del negocio en Footer y ContactSection
- [ ] Reemplazar logo de empresa en testimonio de Patricia M. con logo real de la constructora
- [ ] Verificar dominio en Resend para `RESEND_FROM_EMAIL`
- [ ] Reemplazar foto de instalaciones placeholder en `AboutSection.tsx`

---

## Pendiente: SEO / GBP

- [ ] Subir sitemap a Google Search Console tras deploy
- [ ] Conectar Google Business Profile con la URL del sitio
- [ ] Reemplazar `NEXT_PUBLIC_SITE_URL` con dominio real en producción
