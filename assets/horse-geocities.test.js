/** @jest-environment jsdom */

describe('Horse page time machine', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.geocities;
    document.body.innerHTML = '<button class="geo-toggle" aria-pressed="false" hidden><span class="geo-toggle-label">Make it GeoCities</span></button><div class="post-content"><p>The horse stays.</p></div>';
  });

  const load = () => jest.isolateModules(() => require('./horse-geocities.js'));

  it('starts normal, changes presentation twice, and preserves the article and focus', () => {
    const article = document.querySelector('.post-content');
    const original = article.innerHTML;
    const button = document.querySelector('button');
    load();
    expect(button.hidden).toBe(false);
    expect(document.documentElement.hasAttribute('data-geocities')).toBe(false);
    button.focus();
    button.click();
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(document.documentElement.dataset.geocities).toBe('on');
    expect(button.textContent).toContain('Back to the present');
    expect(document.activeElement).toBe(button);
    button.click();
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(document.documentElement.hasAttribute('data-geocities')).toBe(false);
    expect(button.textContent).toContain('Make it GeoCities');
    expect(article.innerHTML).toBe(original);
  });

  it('does nothing on a page without the opt-in control', () => {
    document.body.innerHTML = '<p>A different essay.</p>';
    expect(load).not.toThrow();
    expect(document.documentElement.hasAttribute('data-geocities')).toBe(false);
    expect(document.body.textContent).toBe('A different essay.');
  });
});
