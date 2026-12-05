/* Тема: системная настройка до явного выбора пользователя. */
(function () {
  'use strict';
  const key = 'theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let chosen = null;
  try { chosen = localStorage.getItem(key); } catch (_) { /* storage may be unavailable */ }
  if (chosen !== 'dark' && chosen !== 'light') chosen = null;

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    });
  }
  apply(chosen || (system.matches ? 'dark' : 'light'));
  document.addEventListener('click', function (event) {
    if (!event.target.closest('[data-theme-toggle]')) return;
    chosen = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, chosen); } catch (_) { /* keep choice for this page */ }
    apply(chosen);
  });
  system.addEventListener('change', function (event) {
    if (!chosen) apply(event.matches ? 'dark' : 'light');
  });
})();
