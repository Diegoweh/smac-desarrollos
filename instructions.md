# SMAC Website Work Guide (smac.proyecta.com.mx)

**To:** Diego  
**From:** Zeta / Proyecta  
**Date:** 2026-07-31

---

# How to use this guide

Work through the blocks **in order of priority**.

**Do not start the next block until the current one has been completed and reviewed.**

Each task specifies:
- **What** to change
- **Where** to change it
- **How** to implement it

Mark each checkbox as you complete the work.

---

# BLOCK 1 — TODAY (Before the client meeting) (~1–2 hours)

These are visible issues in the first scroll that the client can notice immediately. None of these require new design work.

## 1.1 Update Olympus Hero Metadata

- [x] **Location:** `olympus.html` → `hero-meta`

**Current:**

> 7 modelos · 148 – 260 m²

Since the Hera model (132 m²) has been added, change it to:

> **8 modelos · 132 – 260 m²**

---

## 1.2 Remove Internal Notes from Production

Convert these internal notes into HTML comments.

Do **not** delete them.

### isla-mylos.html

- [x] Convert:

> "— El equipo integrará aquí los recorridos virtuales…"

into:

```html
<!-- El equipo integrará aquí los recorridos virtuales… -->
```

### coto-bahia.html

- [x] Convert:

> "— Equipo: sustituir con fotografía real… validar vigencia."

into an HTML comment.

---

## 1.3 Clean the Homepage Footer

- [x] **Location:** `index.html` → `.foot-base`

Remove:

> Boceto funcional v1 · Proyecta Igniting Marketing

Leave only the copyright.

---

## 1.4 Resolve Coto Bahía in Homepage

**Decision belongs to Zeta.**

Do **not** implement until confirmed.

Current issue:

The homepage hero states:

- 4 projects in the city
- +128 families in Coto Bahía

However, Coto Bahía is no longer shown in the portfolio.

Possible solutions:

- [x] **Option A (recommended)**

Add a small portfolio card at the end tagged:

> Entregado

This reinforces the company's completed projects.

- [ ] **Option B**

Adjust hero metrics so they no longer reference a fourth project.

Confirm with Zeta before modifying.

---

## 1.5 Remove Excessive Italic Accent Styling

The class:

```html
<em class="acc">
```

appears throughout almost every heading.

This makes the site feel AI/template generated.

Rule:

- Keep it ONLY in each page's Hero H1.
- Remove it from every H2 and H3.

Including:

- Portfolio
- Sections
- Forms
- CTAs

Implementation:

Simply remove the `<em>` wrapper while leaving the text unchanged.

Do **not** modify CSS.

---

## 1.6 Fix Anchor Scroll Offset

- [x] **Location:** `styles.css`

Add:

```css
section[id],
[id]{
    scroll-margin-top:90px;
}
```

Verify:

```
olympus.html#amenidades
```

Currently lands underneath the fixed navigation.

---

## 1.7 Remove Emoji from Forms

Affected pages:

- [x] `olympus.html`
- [x] `isla-venados.html`

Inside `.form-head`

Replace the emoji with either:

- a small inline SVG lock icon
    - stroke 1.5
    - 14px

OR

remove it completely.

---

## 1.8 Temporary Favicon & Open Graph

### Favicon

- [x] SMAC logo
- 32×32
- Apple Touch Icon 180×180

### Open Graph

Each page should include:

```html
<meta property="og:title" content="...">

<meta property="og:description" content="...">

<meta property="og:image"
content="https://smac.proyecta.com.mx/assets/og-olympus.jpg">
```

Each project should reference its own OG image.

Reason:

The site will be shared via WhatsApp during the meeting.

Without an OG image, the preview looks unfinished.

Temporary images are acceptable.

Use:

**1200×630**

Export them from the existing renders.

---

# BLOCK 2 — Required Before Launching Meta Ads

Without these items, **no campaigns should go live.**

More than 90% of traffic will be mobile.

---

## 2.1 Mobile Navigation (Critical)

Current issue:

Below **900px**:

```css
.nav-links {
    display:none;
}
```

No hamburger menu exists.

Users cannot navigate to:

- Models
- Amenities
- Location

### Required

- [x] Build a hamburger menu

Include:

- 3–4 navigation links
- CTA
- WhatsApp button

Maintain existing visual style.

No external libraries.

Background should use:

- `--paper`
or
- `--ink`

Large serif typography.

---

## 2.2 Connect Forms

Currently leads only reach:

```javascript
console.log()
```

Tasks:

- [x] Locate `LEAD` inside `app.js`
- [ ] Connect submit to final endpoint

Confirm with Zeta whether the destination is:

- Webhook
- Google Sheets intermediary
- CRM

Create thank-you pages:

- [x] `/gracias-olympus.html`
- [x] `/gracias-venados.html`

Redirect users there instead of displaying `.success`.

Install Meta Pixel:

- [ ] PageView on every page
- [ ] Lead event on successful submit

Comments already exist inside:

- `app.js`
- `<head>`

Future:

- [ ] Add Conversion API after backend endpoint exists.

UTMs and `fbclid` are already captured.

Verify they are sent to the CRM.

---

## 2.3 Improve Mobile Form Inputs

- [x] Increase input font-size

From:

```
15px
```

To:

```
16px
```

Prevents iOS zoom.

Add:

```html
autocomplete="name"

autocomplete="tel"

inputmode="tel"

autocomplete="email"
```

Also:

- [x] Validate phone numbers (10 digits).

---

## 2.4 Replace Placeholder Contact Information

Current values are placeholders.

WhatsApp:

```
52 669 330 0777
```

Email:

```
ventas@smacdesarrollos.com
```

After confirmation from Zeta:

- [ ] Replace all occurrences of:

```
wa.me
```

and

```
669 330 0777
```

throughout every HTML page.

Also:

- [ ] Add office address
- [ ] Add office hours
- [ ] Confirm Bahía pricing
- [ ] Confirm permission to use the three testimonials

---

## 2.5 Reduce Page Weight

Meta Ads penalize slow landing pages.

Tasks:

- [x] Convert JPG images (200–380 KB) into WebP (~70–100 KB)
- [x] Add `loading="lazy"` to every image outside the first viewport
- [x] Define width and height on every image
- [x] Optimize hero images

Preferred:

Replace CSS background images with:

```html
<img fetchpriority="high">
```

using:

```css
object-fit:cover;
```

Otherwise provide mobile versions (~800px).

---

## 2.6 Mobile Viewport & Sticky CTA

Hero:

- [x] Replace

```
min-height:92vh
```

or

```
96vh
```

with:

```
100svh
```

Keep `100vh` as fallback.

Sticky CTA:

- [x] Hide when the form enters the viewport

Use:

```
IntersectionObserver
```

Target:

```
#visita

#cita
```

Also:

- [x] Add safe-area support:

```css
padding-bottom: env(safe-area-inset-bottom);
```

---

## 2.7 Privacy Policy

Required by Mexican law (LFPDPPP).

Create:

- [x] `/aviso-de-privacidad.html`

Use the standard template.

Text will be provided by Zeta.

Replace all footer links currently pointing to:

```
#
```

---

## 2.8 Basic Technical SEO

- [x] Canonical URL on every page
- [x] `sitemap.xml`
- [x] `robots.txt`

Schema:

Homepage:

```
Organization
```

Projects:

```
ApartmentComplex

Residence
```

---

# BLOCK 3 — Mobile UX Improvements (Same Week)

After campaigns are approved.

- [x] Convert `hero-meta` into a 2×2 grid below 760px.
- [x] Simplify form progress indicator below 640px.
- [x] Reduce Hero H1 minimum clamp from 42px to approximately 34px.
- [x] Reduce mosaic minimum height from 260px to ~200px on mobile.
- [x] Lock body scroll when lightbox opens.
- [x] Olympus hero should only have two CTAs:
    - Schedule Visit
    - WhatsApp
- [x] "View Models" becomes a text link.
- [x] Isla Venados should include a Google Maps embed, following the Olympus implementation.

---

# BLOCK 4 — Design Polish (Backlog)

Priority order:

1. [x] Reduce reveal animations. Keep them only on cards and images.
2. [x] Reduce uppercase letter spacing from 0.24–0.28em to approximately 0.12–0.16em.
3. [x] Replace inline styles with reusable CSS classes.
4. [x] Create two overlay opacity levels instead of using one global overlay.
5. [ ] Replace translateY hover animations with subtle image scaling. *(Se implementó y se revirtió — el look no convenció en las cards de modelos/unidades. Revisar con Zeta si se descarta.)*
6. [x] Standardize border radius (remove pill shapes).
7. [ ] Replace duplicated renders in Isla Venados gallery.
8. [ ] Upload Torre Mylos walkthrough videos (Dept. A & K) to YouTube Unlisted or Vimeo and embed them.
9. [x] Improve AA contrast by changing:

```
#8a8378
```

to approximately

```
#6f695f
```

10. [ ] If confirmed, merge Torre Médica and Locales placeholders into a single "Upcoming Projects" section.
11. [ ] Replace all placeholder marketing headlines with Zeta's final copy.

---

# Working Rules

1. Do **not** modify:
   - Project accent color system (`data-accent`)
   - 4-step form
   - Page structure
   - Fraunces + Inter typography

2. All contact information remains provisional until confirmed by Zeta.

3. Never publish new pricing, dimensions or dates without validation.

4. QA every completed block on:
   - Real iPhone
   - Safari
   - or Safari simulator

Chrome Responsive Mode alone is **not** sufficient.

---

# Workflow

After completing each block:

- Notify Zeta through WhatsApp or ClickUp.
- Wait for approval before starting the next block.

---

**Proyecta — Igniting Marketing**

**Internal SMAC Development Guide**

**Date:** 2026-07-31

Working document.

All contact information remains provisional until client validation.