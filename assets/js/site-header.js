(function () {
  'use strict';
  const scriptRoot = new URL('../../', document.currentScript.src).href;
  const items = [
    ['Product','product'], ['Capabilities','capabilities'],
    ['Solutions','solutions'], ['Parent app','parent-app'],
    ['Security','security'], ['Pricing','pricing'],
    ['Resources','resources'], ['About','about']
  ];
  function init() {
    const mount = document.getElementById('site-header');
    if (!mount || mount.querySelector('#kv-header')) return;
    const root = mount.getAttribute('data-root') ?? scriptRoot;
    const base = root && !root.endsWith('/') ? root + '/' : root;
    const file = location.pathname.split('/').pop().toLowerCase();
    const active = file === 'fees.html' ? 'product.html' : file;
    const links = items.map(([label, slug]) => {
      const page = slug + '.html';
      return `<a href="${base}pages/${page}"${active === page ? ' aria-current="page"' : ''}>${label}</a>`;
    });
    const demo = `<a class="kv-cta" href="${base}pages/demo.html">Book a demo</a>`;
    mount.innerHTML = `
      <header class="kv-header" id="kv-header">
        <div class="kv-bar">
          <a class="kv-brand" href="${base}index.html">
            <img class="kv-logo" src="${base}assets/img/logo-220.png"
              srcset="${base}assets/img/logo-220.png 1x, ${base}assets/img/logo-440.png 2x"
              width="220" height="48" alt="Knowva Systems School ERP home">
          </a>
          <nav class="kv-nav" aria-label="Main navigation">${links.join('')}</nav>
          <div class="kv-actions">
            ${demo}
            <button type="button" class="kv-toggle" id="kv-toggle" aria-expanded="false"
              aria-controls="kv-drawer" aria-label="Open menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path class="kv-icon-open" d="M4 6h16M4 12h16M4 18h16"/>
                <path class="kv-icon-close" d="M6 6l12 12M18 6L6 18"/>
              </svg>
            </button>
          </div>
        </div>
        <div class="kv-drawer" id="kv-drawer" hidden>
          <nav aria-label="Mobile navigation">
            <ul class="kv-drawer-list">${links.map(a => '<li>'+a+'</li>').join('')}</ul>
          </nav>
          <div class="kv-drawer-cta">${demo}</div>
        </div>
      </header>`;
    const toggle = mount.querySelector('#kv-toggle');
    const drawer = mount.querySelector('#kv-drawer');
    function setOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (open) drawer.scrollTop = 0;
    }
    toggle.addEventListener('click', () => setOpen(drawer.hidden));
    document.addEventListener('click', e => {
      if (!drawer.hidden && !toggle.contains(e.target)) setOpen(false);
    });
    document.addEventListener('focusin', e => {
      if (!drawer.hidden && !mount.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', e => {
      if (!drawer.hidden && e.key === 'Escape') {
        setOpen(false);
        toggle.focus();
      }
    });
    matchMedia('(min-width: 1200px)').addEventListener('change', () => setOpen(false));
    window.addEventListener('pageshow', () => setOpen(false));
  }
  if (document.getElementById('site-header')) init();
  else document.addEventListener('DOMContentLoaded', init, {once:true});
})();
