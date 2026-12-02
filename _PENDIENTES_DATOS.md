# Checklist para el equipo — datos e imágenes por sustituir

Buscar en los HTML los marcadores `[ ... — equipo ]` y los datos de abajo. Todo lo listado aquí es **provisional**.

## Datos de contacto (verificar con cliente y reemplazar global)

| Dato | Valor actual (provisional) | Dónde vive |
|---|---|---|
| WhatsApp ventas | `wa.me/526693300777` (tomado del sitio Wix de Isla de Kos) | Todos los HTML (buscar `wa.me`) |
| Teléfono | `669 330 0777` | Footers de todas las páginas |
| Email | `ventas@smacdesarrollos.com` (inventado como placeholder; el Wix tenía `info@mysite.com`) | Footers + index contacto |
| Dirección física / oficina de ventas | No existe en el boceto | Agregar a footer + sección contacto |
| Horario de atención | No incluido | Definir con cliente |

## Imágenes por conseguir/sustituir

1. ~~**Coto Bahía**: cero assets reales.~~ **RESUELTO (2026-09-04).** Ya hay material propio: `video/bahia.mp4` (recorrido real) + `img/bahia/` con el render del acceso, los 3 modelos y 6 fotogramas del video (aérea, acceso, fachadas, alberca, amenidades). La página ya no usa el render de Venados.
   - Pendiente menor: los archivos de modelo vienen con el nombre cruzado (`perla-model.webp` muestra "Esmeralda Plus" y `esmeralda-model.webp` muestra "Perla"). El HTML ya está mapeado correcto; conviene renombrarlos en origen.
   - Pendiente menor: los fotogramas salen del video a 720p reescalados. Si el cliente tiene las fotos originales del dron, sustituirlas.
2. **Mini-webs de modelos Olympus** (`modelo-*.html`): cada una tiene 2 slots `[ Foto adicional — equipo / cliente ]` en la galería. Ideal: interior real o render adicional por modelo.
3. **Modelo Hera Plus**: usa el render de AFRODITA como imagen (no hay render propio). Confirmar con cliente.
4. **Home hero**: usa render de jardines de Olympus; evaluar foto aérea real de los desarrollos.
5. **Mapa de ubicación Olympus**: placeholder en `olympus.html#ubicacion` → embed de Google Maps con pin real.
6. **Recorridos virtuales Mylos**: MP4s en `Material Extra/Torre Mylos/` → subir a hosting/YouTube y embeber en `isla-mylos.html` (nota marcada en la página).

## Datos por validar con cliente

- Precios Bahía ($1.78 / $1.88 / $1.92 MDP — tomados del sitio Wix actual, pueden estar viejos). **Se retiraron de `coto-bahia.html`** el 2026-09-04: la página ahora comunica "proyecto entregado" y remite a WhatsApp/visita para precio y disponibilidad. Si se validan, volver a ponerlos en las tarjetas de `#modelos`.
- Tiempos de ubicación de Olympus (5–20 min, heredados del concepto GAIA — marcados como "aproximados").
- Amenidades finales de Isla Mylos (lista heredada de Isla de Kos, su proyecto gemelo).
- Testimonios Olympus: son reales del sitio actual (César Góngora, Ayerim Álvarez, Mónica Salazar) — pedir OK de uso.
- Página de **aviso de privacidad**: el link del footer apunta a `#`. Redactar/migrar la del sitio actual.

## Técnico (producción)

- Conectar submit de formularios a CRM/endpoint (`app.js`, busca `LEAD →`). Los UTM y `fbclid` ya se capturan en campos ocultos.
- Meta Pixel por página + evento `Lead` en submit (comentarios ya dejados en `app.js` y en los `<head>`).
- Favicon + OG image (no incluidos).
- Convertir imágenes a WebP + `loading="lazy"` al montar en hosting definitivo.
