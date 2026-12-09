document.addEventListener('DOMContentLoaded', function () {
  var button = document.querySelector('.nt-menu');
  var links = document.querySelector('.nt-links');
  if (!button || !links) return;
  button.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      links.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
    });
  });
});
