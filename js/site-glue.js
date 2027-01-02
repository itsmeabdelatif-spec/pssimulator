(() => {
  const steamLogo = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#18598c"/><g fill="none" stroke="white"><circle cx="31" cy="16" r="9" stroke-width="3"/><circle cx="31" cy="16" r="5" stroke-width="2"/><circle cx="17" cy="32" r="6" stroke-width="2"/><path d="M2 25l15 7M20 29l7-7" stroke-width="6" stroke-linecap="round"/></g></svg>';
  const logos = { steam: steamLogo };
  window.openGate = async (kind, done) => {
    if (!logos[kind]) return;
    const from = document.activeElement;
    window.metroGate.open(from, kind, logos[kind], done);
  };
  window.cinema = { active: false, label: text => text, toggle() {} };
  if (window.psSeo && typeof window.psSeo.syncHead === 'function') window.psSeo.syncHead();
  addEventListener('DOMContentLoaded', note); if (document.readyState !== 'loading') setTimeout(note, 0);
  function note() {
    const status = document.querySelector('.offer-locker .locker-status');
    if (!status) return void setTimeout(note, 200);
    if (document.querySelector('.locker-note')) return;
    const p = document.createElement('p'); p.className = 'locker-note'; p.hidden = true;
    status.before(p);
    p.style.padding = '0 ' + getComputedStyle(status).paddingRight + ' 0 ' + getComputedStyle(status).paddingLeft;
    p.style.margin = '6px ' + getComputedStyle(status).marginRight + ' 0 ' + getComputedStyle(status).marginLeft;
  }
  const keys = { Escape: 'back', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
  addEventListener('keydown', e => {
    if (!document.querySelector('.offer-locker[open]') || e.target.tagName === 'VIDEO') return;
    e.stopImmediatePropagation();
    if (keys[e.key]) { e.preventDefault(); window.metroGate.handle(keys[e.key]); }
  }, true);

  // Mobile/tablet portrait-only "Rotate your device" sign on the Welcome user picker screen.
  function ensureRotateSign() {
    const welcome = document.querySelector('#views .welcome, #app .welcome, .welcome');
    if (!welcome || welcome.querySelector('.ws-rotate-sign')) return;
    const sign = document.createElement('div');
    sign.className = 'ws-rotate-sign';
    sign.setAttribute('role', 'note');
    sign.setAttribute('aria-label', 'Rotate your device to landscape');
    sign.innerHTML =
      '<div class="ws-rotate-icon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/>' +
          '<line x1="11" y1="18.5" x2="13" y2="18.5"/>' +
        '</svg>' +
      '</div>' +
      '<div class="ws-rotate-text">' +
        '<strong>Rotate your device</strong>' +
        '<span>Turn sideways for the full launcher view</span>' +
      '</div>';
    welcome.appendChild(sign);
  }

  function watchWelcomeScreen() {
    if (!document.body) return;
    ensureRotateSign();
    const observer = new MutationObserver(() => ensureRotateSign());
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    addEventListener('DOMContentLoaded', watchWelcomeScreen, { once: true });
  } else {
    watchWelcomeScreen();
  }
})();
