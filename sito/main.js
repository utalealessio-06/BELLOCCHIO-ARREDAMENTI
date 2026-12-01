(() => {
  const PHONE = '393281652603';
  const EMAIL = 'info@bellocchioarredamenti.it';

  /* Header con ombra allo scroll */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Menu mobile */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 960px)').addEventListener('change', () => setMenu(false));

  /* "Chiedi info" precompila l'ambiente nel modulo */
  const select = document.getElementById('f-amb');
  document.querySelectorAll('[data-ambiente]').forEach((el) => {
    el.addEventListener('click', () => { select.value = el.dataset.ambiente; });
  });

  /* Modulo: invio via WhatsApp o email (nessun server necessario) */
  const form = document.getElementById('form');
  const err = document.getElementById('form-error');
  let via = 'whatsapp';
  form.querySelectorAll('button[type="submit"]').forEach((b) =>
    b.addEventListener('click', () => { via = b.dataset.via; })
  );

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    const missing = [];
    [f.nome, f.telefono].forEach((el) => {
      const bad = !el.value.trim();
      el.classList.toggle('is-invalid', bad);
      if (bad) missing.push(el.labels[0].textContent);
    });
    if (missing.length) return showError(`Compila: ${missing.join(', ')}.`, f.nome.value.trim() ? f.telefono : f.nome);
    if (!document.getElementById('f-privacy').checked) return showError("Per continuare accetta l'informativa privacy.");
    err.hidden = true;

    const text =
      `Ciao Bellocchio Arredamenti, vorrei un preventivo.\n\n` +
      `Nome: ${f.nome.value.trim()}\n` +
      `Telefono: ${f.telefono.value.trim()}\n` +
      (f.email.value.trim() ? `Email: ${f.email.value.trim()}\n` : '') +
      `Interesse: ${f.ambiente.value}\n` +
      (f.messaggio.value.trim() ? `\n${f.messaggio.value.trim()}` : '');

    if (via === 'email') {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Richiesta preventivo – ' + f.ambiente.value)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
  });

  function showError(msg, focusEl) {
    err.textContent = msg;
    err.hidden = false;
    if (focusEl) focusEl.focus();
  }

  /* Animazioni d'ingresso leggere */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const targets = document.querySelectorAll('.section__head, .room, .step, .value, .feature__copy, .about__copy, .about__media, .contact__info, .form-card');
    targets.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach((el) => io.observe(el));
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
