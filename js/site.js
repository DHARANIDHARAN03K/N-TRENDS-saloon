document.addEventListener('DOMContentLoaded', function () {
  var button = document.querySelector('.nt-menu');
  var links = document.querySelector('.nt-links');
  if (!button || !links) return;

  var mobile = window.matchMedia('(max-width: 720px)');

  function setMenuOpen(open) {
    var shouldOpen = Boolean(open && mobile.matches);
    links.classList.toggle('is-open', shouldOpen);
    links.hidden = !shouldOpen;
    button.setAttribute('data-open', shouldOpen ? 'true' : 'false');
    button.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    button.setAttribute('aria-label', shouldOpen ? 'Close navigation' : 'Open navigation');
  }

  setMenuOpen(false);

  button.addEventListener('click', function () {
    setMenuOpen(!links.classList.contains('is-open'));
  });

  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenuOpen(false);
    });
  });

  document.addEventListener('pointerdown', function (event) {
    if (!links.classList.contains('is-open')) return;
    if (links.contains(event.target) || button.contains(event.target)) return;
    setMenuOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && links.classList.contains('is-open')) {
      setMenuOpen(false);
      button.focus();
    }
  });

  window.addEventListener('resize', function () {
    setMenuOpen(false);
  });

  window.addEventListener('blur', function () {
    setMenuOpen(false);
  });

  window.addEventListener('pagehide', function () {
    setMenuOpen(false);
  });

  window.addEventListener('pageshow', function () {
    setMenuOpen(false);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') setMenuOpen(false);
  });
});
