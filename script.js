(() => {
  'use strict';

  /* Header: estado ao rolar */
  const header = document.querySelector('[data-header]');
  const setHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  setHeader();
  window.addEventListener('scroll', setHeader, { passive: true });

  /* Reveal on scroll — lento, digno */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* Rastreamento — dataLayer + Meta Pixel (quando instalado) */
  window.dataLayer = window.dataLayer || [];
  const track = (event, data = {}) => {
    const payload = { event, page_path: location.pathname, ...data };
    window.dataLayer.push(payload);
    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', event, data);
    }
  };

  document.querySelectorAll('.js-cta').forEach((link) => {
    link.addEventListener('click', () => {
      track('ibex_cta_click', {
        cta_location: link.dataset.cta || 'unknown',
        destination: 'whatsapp'
      });
    });
  });

  const milestones = [25, 50, 75, 90];
  const reached = new Set();
  const trackDepth = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const depth = Math.round((window.scrollY / max) * 100);
    milestones.forEach((milestone) => {
      if (depth >= milestone && !reached.has(milestone)) {
        reached.add(milestone);
        track('ibex_scroll_depth', { percent: milestone });
      }
    });
  };
  window.addEventListener('scroll', trackDepth, { passive: true });

  window.setTimeout(() => track('ibex_time_on_page', { seconds: 15 }), 15000);
  window.setTimeout(() => track('ibex_time_on_page', { seconds: 30 }), 30000);

  /* Lightbox — <dialog> nativo (Esc fecha sozinho) */
  const dialog = document.querySelector('[data-lightbox-dialog]');
  const dialogImage = document.querySelector('[data-lightbox-image]');
  const closeButton = document.querySelector('[data-lightbox-close]');

  document.querySelectorAll('[data-lightbox]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!dialog || !dialogImage) return;
      dialogImage.src = button.dataset.lightbox;
      dialog.showModal();
      track('ibex_case_slide_open', { image: button.dataset.lightbox });
    });
  });

  closeButton?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (event) => {
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right
      || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) dialog.close();
  });

  /* Carrossel: rolagem horizontal com setas do teclado */
  const slider = document.querySelector('.case-slider');
  slider?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { slider.scrollBy({ left: 300, behavior: 'smooth' }); event.preventDefault(); }
    if (event.key === 'ArrowLeft') { slider.scrollBy({ left: -300, behavior: 'smooth' }); event.preventDefault(); }
  });
})();
