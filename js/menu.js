/* Мобильное меню с клавиатурным управлением. */
(function () {
  'use strict';
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (!burger || !menu) return;
  function openMenu() {
    menu.classList.add('mobile-menu--open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    menu.querySelector('[data-menu-close]').focus();
  }
  function closeMenu(restoreFocus) {
    menu.classList.remove('mobile-menu--open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (restoreFocus) burger.focus();
  }
  burger.addEventListener('click', function () {
    burger.getAttribute('aria-expanded') === 'true' ? closeMenu(true) : openMenu();
  });
  menu.addEventListener('click', function (event) {
    if (event.target.closest('[data-menu-close]')) closeMenu(true);
    else if (event.target.closest('a')) closeMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (!menu.classList.contains('mobile-menu--open')) return;
    if (event.key === 'Escape') { closeMenu(true); return; }
    if (event.key === 'Tab') {
      const focusable = Array.from(menu.querySelectorAll('a[href], button:not([disabled])'));
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (event) {
    if (event.matches && menu.classList.contains('mobile-menu--open')) closeMenu(false);
  });
})();
