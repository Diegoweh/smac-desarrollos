# Boceto funcional SMAC — notas para el equipo Proyecta

**Estado:** v1 para revisión Zeta ↔ Claude. NO es producto final.
**Abrir:** doble clic a `index.html` (funciona local, sin servidor).

## Estructura

| Página | Rol | Nivel |
|---|---|---|
| `index.html` | Marca paraguas SMAC + portafolio | Completa |
| `olympus.html` | LP conversión Meta (acento dorado) | Completa · patrón a replicar |
| `isla-venados.html` | LP conversión Meta (acento turquesa) | Completa |
| `isla-mylos.html` | Portafolio/entregado | Ligera |
| `coto-bahia.html` | Portafolio/entregado | Ligera |

## Decisiones ya tomadas con Zeta (v2)

- Identidad: SMAC sobria (papel/tinta/piedra) + **acento por proyecto** vía `body[data-accent]` en `styles.css`. Sección "La desarrolladora" del home en **azules SMAC** con iconografía SVG.
- **Isla Venados sin precios ni tabla de disponibilidad** (lista desactualizada). Unidades como cards independientes con zoom de plano (lightbox). Precios solo vía asesor. Bahía conserva precios del sitio actual — validar.
- **Olympus: cada modelo tiene mini-web propia** (`modelo-<slug>.html`): hero, specs, distribución PB/PA, galería ampliable (2 slots para fotos adicionales del cliente) y CTA "Agendar cita" que preselecciona el modelo en el formulario (`?modelo=slug`).
- **Todos los CTAs de contacto**: primario → formulario del sitio; secundario → WhatsApp directo (`wa.me/526693300777` — ⚠️ confirmar número oficial de ventas).
- Formulario multipaso 4 pasos (Perfil → Inversión → Cita → Contacto), heredado del concepto GAIA semi-aprobado por cliente. Home tiene formulario general corto.
- Sin claims de ROI sin fuente (regla de oro #5).

## Pendientes técnicos (producción)

1. **Formulario:** conectar submit a CRM/endpoint (hoy es demo, ver `app.js`). Campos UTM ocultos ya capturan `utm_*` y `fbclid`.
2. **Meta Pixel** por página + evento `Lead` en submit (comentado en `app.js` y `<head>`).
3. Mapa interactivo en Olympus (placeholder marcado).
4. Recorridos virtuales MP4 en Mylos (archivos en `../Material Extra/Torre Mylos/`).
5. Fotos reales de Coto Bahía (no hay assets; solicitar a cliente).
6. Ficha técnica AFRODITA no existe (solo render); confirmar con cliente si el modelo sigue vivo.
7. Validar vigencia de precios Bahía (tomados del sitio actual) y lista Venados (25/02/2026).
8. WhatsApp CTA + teléfono real de ventas (hoy: 669 330 0777 del sitio actual).
9. Optimizar imágenes a WebP + lazy loading al montar en hosting definitivo.
