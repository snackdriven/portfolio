/** @jest-environment jsdom */

describe('Horse page time machine', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.geocities;
    document.body.innerHTML = '<div class="post-content"><p>A <span class="geo-trigger">GeoCities page</span> for a horse.</p></div>';
    window.scrollBy = jest.fn();
  });

  const load = () => jest.isolateModules(() => require('./horse-geocities.js'));

  it('starts normal, changes presentation twice, and preserves the article and focus', () => {
    const article = document.querySelector('.post-content');
    const original = article.textContent;
    load();
    const button = article.querySelector('button');
    expect(button.textContent).toBe('GeoCities page');
    expect(button.getAttribute('aria-label')).toBe('Toggle GeoCities mode');
    expect(document.documentElement.hasAttribute('data-geocities')).toBe(false);
    button.focus();
    button.click();
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(document.documentElement.dataset.geocities).toBe('on');
    expect(button.title).toBe('Back to the present');
    expect(document.activeElement).toBe(button);
    button.click();
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(document.documentElement.hasAttribute('data-geocities')).toBe(false);
    expect(button.title).toBe('Make it GeoCities');
    expect(article.textContent).toBe(original);
  });

  it('does nothing on a page without the opt-in control', () => {
    document.body.innerHTML = '<p>A different essay.</p>';
    expect(load).not.toThrow();
    expect(document.documentElement.hasAttribute('data-geocities')).toBe(false);
    expect(document.body.textContent).toBe('A different essay.');
  });
});
