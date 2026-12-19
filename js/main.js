(function () {
  'use strict';
  document.querySelectorAll('[data-year]').forEach(node => { node.textContent = new Date().getFullYear(); });

  const preloader = document.querySelector('[data-preloader]');
  if (preloader) {
    const progress = preloader.querySelector('[data-load-progress]');
    let value = 12;
    function setProgress(next) {
      value = Math.max(value, next);
      if (progress) progress.textContent = `${value}%`;
    }
    const heroImage = document.querySelector('.hero-media img');
    if (heroImage && heroImage.decode) heroImage.decode().then(() => setProgress(72)).catch(() => setProgress(72));
    window.addEventListener('load', () => setProgress(100), { once: true });
    const started = performance.now();
    function finish() {
      const elapsed = performance.now() - started;
      window.setTimeout(() => {
        setProgress(100);
        preloader.classList.add('is-done');
        preloader.setAttribute('aria-hidden', 'true');
      }, Math.max(0, 520 - elapsed));
    }
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    window.setTimeout(() => {
      preloader.classList.add('is-done');
      preloader.setAttribute('aria-hidden', 'true');
    }, 1250);
  }

  document.querySelectorAll('[data-fleet-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const section = button.closest('[data-fleet]');
      const filter = button.dataset.fleetFilter;
      section.querySelectorAll('[data-fleet-filter]').forEach(control => control.setAttribute('aria-pressed', String(control === button)));
      section.querySelectorAll('[data-vehicle-card]').forEach(card => {
        card.hidden = filter !== 'all' && card.dataset.vehicleCard !== filter;
      });
    });
  });

  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const mainImage = gallery.querySelector('[data-gallery-main]');
    gallery.querySelectorAll('[data-gallery-thumb]').forEach(button => {
      button.addEventListener('click', () => {
        gallery.querySelectorAll('[data-gallery-thumb]').forEach(thumb => thumb.setAttribute('aria-pressed', String(thumb === button)));
        mainImage.style.opacity = '0';
        window.setTimeout(() => {
          mainImage.src = button.dataset.galleryThumb;
          mainImage.alt = button.dataset.alt || mainImage.alt;
          mainImage.style.opacity = '1';
        }, 160);
      });
    });
  });

  const modal = document.querySelector('[data-tariff-modal]');
  let modalReturnFocus = null;
  function openModal() {
    if (!modal) return;
    modalReturnFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => modal.querySelector('[data-modal-close]').focus());
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (modalReturnFocus) modalReturnFocus.focus();
  }
  document.querySelectorAll('[data-open-tariff]').forEach(button => button.addEventListener('click', openModal));
  modal?.querySelectorAll('[data-modal-close]').forEach(button => button.addEventListener('click', closeModal));
  modal?.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeModal();
    if (window.SRA11y) window.SRA11y.trapFocus(modal, event);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal?.classList.contains('is-open')) closeModal();
  });

  document.querySelectorAll('[data-newsletter-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const status = form.parentElement.querySelector('.form-note');
      if (!window.SRValidation.validate(input)) {
        status.textContent = 'Please enter a valid email address.';
        input.focus();
        return;
      }
      try { localStorage.setItem('srCabsNewsletterDemo', input.value.trim()); } catch (_) { /* Browser storage may be unavailable. */ }
      status.textContent = 'Demo preference saved in this browser only. No subscription has been sent.';
      status.setAttribute('role', 'status');
    });
  });

  document.querySelectorAll('[data-password-toggle]').forEach(button => {
    button.addEventListener('click', () => {
      const input = button.parentElement.querySelector('input');
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(show));
      button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
  });

  document.querySelectorAll('[data-demo-auth]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const status = form.querySelector('.form-status');
      if (!window.SRValidation.validateForm(form)) {
        status.textContent = 'Please review the highlighted fields.';
        status.className = 'form-status error';
        return;
      }
      const register = form.dataset.demoAuth === 'register';
      status.textContent = register
        ? 'Frontend demo only: no account was created and no data was transmitted. Use WhatsApp or call SR CABS to book.'
        : 'Frontend demo only: no sign-in occurred. Connect a secure backend before enabling customer accounts.';
      status.className = 'form-status success';
    });
  });
})();
