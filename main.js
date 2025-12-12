document.addEventListener('DOMContentLoaded', () => {
  initCarousels();
  initCertificateToggles();
});

function initCertificateToggles() {
  const toggles = document.querySelectorAll('[data-toggle-image]');
  if (!toggles.length) return;

  toggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-image');
      const target = document.getElementById(targetId);
      if (!target) return;

      const isVisible = target.classList.toggle('is-visible');
      btn.textContent = isVisible ? 'إخفاء الشهادة' : 'إظهار الشهادة';
    });
  });
}

function initCarousels() {
  const carousels = document.querySelectorAll('[data-carousel]');
  carousels.forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll('[data-carousel-slide]'));
    if (!slides.length) return;

    let index = 0;
    const dotsContainer = carousel.querySelector('[data-carousel-dots]');
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    
    const dots = dotsContainer ? Array.from(dotsContainer.querySelectorAll('.dot')) : [];

    const render = () => {
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
    };

    const goTo = (i) => {
      index = (i + slides.length) % slides.length;
      render();
    };

    prevBtn?.addEventListener('click', () => goTo(index - 1));
    nextBtn?.addEventListener('click', () => goTo(index + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

    render();
  });
}

