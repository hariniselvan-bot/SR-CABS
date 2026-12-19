(function () {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.hero').forEach(hero => requestAnimationFrame(() => hero.classList.add('is-ready')));

  if (window.AOS) {
    window.AOS.init({ duration: 560, easing: 'ease-out', once: true, offset: 50, disable: reduced });
  }

  if (window.gsap && window.ScrollTrigger && !reduced) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    document.querySelectorAll('.hero-media img, .inner-hero > img').forEach(image => {
      window.gsap.to(image, {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: { trigger: image.parentElement, start: 'top top', end: 'bottom top', scrub: .5 }
      });
    });
    document.querySelectorAll('.process-line path').forEach(path => {
      const length = path.getTotalLength();
      window.gsap.fromTo(path, { strokeDashoffset: length }, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.process', start: 'top 75%', end: 'bottom 60%', scrub: .4 }
      });
    });
  }

  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const node = entry.target;
        observer.unobserve(node);
        if (reduced) return;
        const end = Number(node.dataset.counter);
        const suffix = node.dataset.suffix || '';
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / 800, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          node.textContent = `${Math.round(end * eased)}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: .5 });
    counters.forEach(counter => observer.observe(counter));
  }
})();
