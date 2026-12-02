(function () {
  if (window.__wbCursor) return;
  window.__wbCursor = true;

  if (!window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var style = document.createElement('style');
  style.textContent =
    'html.has-cursor,html.has-cursor *{cursor:none!important}' +
    '#smoothCursor{position:fixed;top:0;left:0;z-index:9999;width:18px;height:18px;' +
    'pointer-events:none;opacity:0;will-change:transform;transform:translate3d(-100px,-100px,0);' +
    'transition:opacity .2s ease;filter:drop-shadow(0 1px 2px rgba(0,0,0,.55))}' +
    '#smoothCursor svg{display:block;width:100%;height:100%;transform-origin:1.4px .9px;' +
    'transition:transform .16s cubic-bezier(.16,1,.3,1)}' +
    '#smoothCursor.hot svg{transform:scale(1.22)}' +
    '#smoothCursor.press svg{transform:scale(.9)}' +
    '@media (hover:none),(pointer:coarse),(prefers-reduced-motion:reduce){' +
    '#smoothCursor{display:none}' +
    'html.has-cursor,html.has-cursor *{cursor:auto!important}' +
    'html.has-cursor a,html.has-cursor button,html.has-cursor [role="button"]{cursor:pointer!important}}';
  document.head.appendChild(style);

  var el = document.createElement('div');
  el.id = 'smoothCursor';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg viewBox="0 0 20 20" fill="none"><path d="M1.5 1 1.5 17.5 6 13.1 8.8 19.2 11.4 18 8.6 11.9 15 11.9Z" fill="#fff" stroke="#111" stroke-width="1.1" stroke-linejoin="round"/></svg>';
  document.body.appendChild(el);

  var mx = innerWidth / 2, my = innerHeight / 2, active = false;

  function place() {
    el.style.transform = 'translate3d(' + (mx - 1.4) + 'px,' + (my - 0.9) + 'px,0)';
  }

  function onMove(e) {
    if (e.pointerType === 'touch') return;
    mx = e.clientX; my = e.clientY;
    if (!active) {
      active = true;
      document.documentElement.classList.add('has-cursor');
      el.style.opacity = '1';
    }
    place();
  }

  if ('onpointerrawupdate' in window) addEventListener('pointerrawupdate', onMove, { passive: true });
  addEventListener('pointermove', onMove, { passive: true });

  addEventListener('pointerdown', function () { el.classList.add('press'); });
  addEventListener('pointerup', function () { el.classList.remove('press'); });
  document.addEventListener('mouseleave', function () { el.style.opacity = '0'; });
  document.addEventListener('mouseenter', function () { if (active) el.style.opacity = '1'; });

  var hot = 'a,button,[role="button"],.card,.dt-btn,.filters button,label,summary,input,textarea,select,.ph.has-img';
  document.addEventListener('pointerover', function (e) {
    if (e.target.closest && e.target.closest(hot)) el.classList.add('hot');
  });
  document.addEventListener('pointerout', function (e) {
    var to = e.relatedTarget;
    if (!to || !to.closest || !to.closest(hot)) el.classList.remove('hot');
  });
})();
