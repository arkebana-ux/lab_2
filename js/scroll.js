/* Плавное появление блоков, индикатор прокрутки и учебные формы. */
(function () {
  'use strict';
  const items = document.querySelectorAll('[data-animate]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    items.forEach(function (el) {
      el.classList.add('animate-ready');
      observer.observe(el);
    });
  }
  const bar = document.querySelector('[data-progress]');
  if (bar) {
    let ticking = false;
    function update() {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (height > 0 ? Math.min(100, window.scrollY / height * 100) : 0) + '%';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
  document.querySelectorAll('[data-demo-form]').forEach(function (form) {
    const submit = form.querySelector('[data-demo-submit]');
    if (submit) submit.type = 'submit';
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const status = form.querySelector('[role="status"]');
      if (status) status.textContent = 'Демонстрация завершена: данные не отправлены и не сохранены.';
      form.reset();
    });
  });
})();
