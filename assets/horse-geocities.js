(function () {
  'use strict';
  const mention = document.querySelector('.geo-trigger');
  if (!mention) return;
  const button = document.createElement('button');
  button.className = 'geo-toggle';
  button.type = 'button';
  button.textContent = mention.textContent;
  button.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-label', 'Toggle GeoCities mode');
  button.title = 'Make it GeoCities';
  mention.replaceWith(button);
  button.addEventListener('click', function () {
    const top = button.getBoundingClientRect().top;
    const enabled = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(enabled));
    button.title = enabled ? 'Back to the present' : 'Make it GeoCities';
    if (enabled) document.documentElement.dataset.geocities = 'on';
    else delete document.documentElement.dataset.geocities;
    window.scrollBy(0, button.getBoundingClientRect().top - top);
  });
})();
