/* SMAC boceto v1 — nav, reveal, formulario multipaso, lightbox */

// ==== CONFIG PRODUCCIÓN (Bloque 2.2) ====
// TODO ZETA: confirmar destino de leads (webhook / Google Sheets / CRM) y pegar la URL aquí.
const LEAD_ENDPOINT = '';
// TODO ZETA: pegar el ID del Meta Pixel aquí para activar PageView + Lead.
const META_PIXEL_ID = '';
// Página de gracias por proyecto (redirect en vez de .success)
const GRACIAS = { 'olympus': 'gracias-olympus.html', 'isla-venados': 'gracias-venados.html' };

// ---- Meta Pixel (se activa solo cuando META_PIXEL_ID tiene valor)
if (META_PIXEL_ID) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}

// ---- nav scroll
const nav = document.querySelector('.nav');
const navLogo = nav ? nav.querySelector('.logo-img') : null;
const onScroll = () => {
  const scrolled = window.scrollY > 40;
  nav.classList.toggle('scrolled', scrolled);
  if (navLogo && nav.classList.contains('on-dark')) {
    navLogo.src = scrolled ? 'img/smac-logo.svg' : 'img/smac-logo-white.svg';
  }
};
window.addEventListener('scroll', onScroll); onScroll();

// ---- menú móvil (hamburguesa) — se construye desde los links existentes de la nav
const navInner = document.querySelector('.nav-inner');
if (navInner) {
  const links = [...document.querySelectorAll('.nav-links a')];
  const cta = document.querySelector('.nav-cta');
  const wa = document.querySelector('a[href*="wa.me"]');

  const burger = document.createElement('button');
  burger.className = 'nav-burger';
  burger.setAttribute('aria-label', 'Abrir menú');
  burger.innerHTML = '<span></span><span></span>';
  navInner.appendChild(burger);

  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.innerHTML =
    '<button class="mm-close" aria-label="Cerrar menú">×</button>' +
    '<nav class="mm-links">' + links.map(a => `<a href="${a.getAttribute('href')}">${a.textContent}</a>`).join('') + '</nav>' +
    '<div class="mm-actions">' +
      (cta ? `<a class="btn btn-solid" href="${cta.getAttribute('href')}">${cta.textContent}</a>` : '') +
      (wa ? `<a class="btn btn-wa" href="${wa.href}" target="_blank" rel="noopener">WhatsApp</a>` : '') +
    '</div>';
  document.body.appendChild(menu);

  const closeMenu = () => { menu.classList.remove('open'); document.body.style.overflow = ''; };
  burger.addEventListener('click', () => { menu.classList.add('open'); document.body.style.overflow = 'hidden'; });
  menu.querySelector('.mm-close').addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
}

// ---- sticky CTA: se oculta cuando el formulario entra al viewport
const stickyCta = document.querySelector('.sticky-cta');
const formTarget = document.querySelector('#visita, #cita');
if (stickyCta && formTarget) {
  new IntersectionObserver(es => es.forEach(e =>
    stickyCta.classList.toggle('hide', e.isIntersecting)
  )).observe(formTarget);
}

// ---- reveal escalonado: en rejillas, cada tarjeta entra con un pequeño retraso
['.models', '.icon-grid', '.testi-grid', '.gal-3', '.spec-strip', '.plantas', '.stats', '.proj-2col'].forEach(sel =>
  document.querySelectorAll(sel).forEach(grid => {
    grid.classList.remove('rv');
    [...grid.children].forEach((c, i) => {
      c.classList.add('rv');
      c.style.transitionDelay = (i % 4) * 90 + 'ms';
    });
  })
);

// ---- reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// ---- UTM capture (para Meta)
const params = new URLSearchParams(location.search);
['utm_source','utm_medium','utm_campaign','utm_content','fbclid'].forEach(k => {
  const v = params.get(k);
  if (v) document.querySelectorAll(`input[name="${k}"]`).forEach(i => i.value = v);
});

// ---- steps-bar: en móvil solo el paso activo muestra su etiqueta
document.querySelectorAll('.steps-bar span').forEach(s => {
  const parts = s.textContent.split('·');
  if (parts.length === 2) s.innerHTML = `${parts[0].trim()}<span class="sb-label"> · ${parts[1].trim()}</span>`;
});

// ---- formulario multipaso
document.querySelectorAll('.lead-form').forEach(form => {
  const steps = [...form.querySelectorAll('.step')];
  const bar = form.closest('.form-shell').querySelectorAll('.steps-bar span');
  let cur = 0;
  const data = {};

  const show = i => {
    steps.forEach((s, j) => s.classList.toggle('active', j === i));
    bar.forEach((b, j) => {
      b.classList.toggle('active', j === i);
      b.classList.toggle('done', j < i);
    });
    cur = i;
  };

  // option chips (single-select por grupo)
  form.querySelectorAll('.opt-grid').forEach(grid => {
    grid.addEventListener('click', e => {
      const opt = e.target.closest('.opt'); if (!opt) return;
      grid.querySelectorAll('.opt').forEach(o => o.classList.remove('sel'));
      opt.classList.add('sel');
      data[grid.dataset.name] = opt.dataset.value;
    });
  });

  form.querySelectorAll('[data-next]').forEach(btn => btn.addEventListener('click', e => {
    e.preventDefault();
    // exigir selección en chips del paso actual
    const pend = [...steps[cur].querySelectorAll('.opt-grid')].filter(g => !data[g.dataset.name]);
    if (pend.length) { pend[0].style.outline = '1px solid #c0392b'; setTimeout(()=>pend[0].style.outline='',1200); return; }
    if (cur < steps.length - 1) show(cur + 1);
  }));
  form.querySelectorAll('[data-back]').forEach(btn => btn.addEventListener('click', e => {
    e.preventDefault(); if (cur > 0) show(cur - 1);
  }));

  // mensaje de error bajo un campo
  const fieldError = (input, msg) => {
    input.style.borderColor = '#c0392b';
    const field = input.closest('.field');
    let err = field.querySelector('.err-msg');
    if (!err) { err = document.createElement('span'); err.className = 'err-msg'; field.appendChild(err); }
    err.textContent = msg;
    input.addEventListener('input', () => { input.style.borderColor = ''; err.remove(); }, { once: true });
    input.focus();
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (cur < steps.length - 1) { // Enter anticipado → avanza en vez de enviar
      form.querySelector('.step.active [data-next]')?.click(); return;
    }
    const req = steps[cur].querySelectorAll('input[required]');
    for (const i of req) { if (!i.value.trim()) { fieldError(i, 'Campo requerido'); return; } }

    // teléfono: 10 dígitos (acepta +52 / 52 al inicio)
    const tel = form.querySelector('input[name="telefono"]');
    if (tel) {
      let digits = tel.value.replace(/\D/g, '');
      if (digits.length === 12 && digits.startsWith('52')) digits = digits.slice(2);
      if (digits.length !== 10) { fieldError(tel, 'Escribe un teléfono de 10 dígitos'); return; }
      data.telefono_normalizado = digits;
    }

    new FormData(form).forEach((v, k) => data[k] = v);
    data.pagina = location.pathname;
    data.fecha_envio = new Date().toISOString();

    if (LEAD_ENDPOINT) {
      // keepalive: el POST sobrevive a la redirección
      fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        keepalive: true
      }).catch(() => {});
    } else {
      console.log('LEAD →', data); // TODO ZETA: definir LEAD_ENDPOINT (Bloque 2.2)
    }

    const gracias = GRACIAS[data.proyecto];
    if (gracias) { location.href = gracias; return; } // el evento Lead se dispara en la página de gracias

    // formulario general (index): éxito inline
    if (window.fbq) fbq('track', 'Lead');
    form.style.display = 'none';
    const sb = form.closest('.form-shell').querySelector('.steps-bar');
    if (sb) sb.style.visibility = 'hidden';
    form.closest('.form-shell').querySelector('.success').classList.add('show');
  });
});

// ---- preselección de modelo vía ?modelo= (desde las mini-webs de modelo)
const pm = params.get('modelo');
if (pm) document.querySelectorAll('select[name="modelo"]').forEach(s => {
  if ([...s.options].some(o => o.value === pm)) s.value = pm;
});

// ---- lightbox fichas técnicas
const lb = document.querySelector('.lightbox');
if (lb) {
  const img = lb.querySelector('img');
  const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  document.querySelectorAll('[data-ficha]').forEach(m => m.addEventListener('click', () => {
    img.src = m.dataset.ficha; lb.classList.add('open');
    document.body.style.overflow = 'hidden'; // bloquear scroll del body con el lightbox abierto
  }));
  lb.addEventListener('click', e => { if (e.target !== img) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
}
