(function () {
  'use strict';
  document.querySelectorAll('[data-slider]').forEach(slider => {
    const track = slider.querySelector('.testimonial-track');
    const slides = Array.from(slider.querySelectorAll('.testimonial-slide'));
    const previous = slider.querySelector('[data-slide-prev]');
    const next = slider.querySelector('[data-slide-next]');
    const dots = Array.from(slider.querySelectorAll('[data-slide-dot]'));
    let index = 0;

    function show(newIndex) {
      index = (newIndex + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((slide, i) => {
        slide.setAttribute('aria-hidden', String(i !== index));
        slide.querySelectorAll('a, button').forEach(control => { control.tabIndex = i === index ? 0 : -1; });
      });
      dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === index)));
    }
    previous?.addEventListener('click', () => show(index - 1));
    next?.addEventListener('click', () => show(index + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    slider.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') show(index - 1);
      if (event.key === 'ArrowRight') show(index + 1);
    });
    show(0);
  });
})();
