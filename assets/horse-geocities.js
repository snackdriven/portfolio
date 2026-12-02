(function () {
  'use strict';
  const button = document.querySelector('.geo-toggle');
  if (!button) return;
  const label = button.querySelector('.geo-toggle-label');
  button.hidden = false;
  button.addEventListener('click', function () {
    const enabled = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(enabled));
    label.textContent = enabled ? 'Back to the present' : 'Make it GeoCities';
    if (enabled) document.documentElement.dataset.geocities = 'on';
    else delete document.documentElement.dataset.geocities;
  });
})();
