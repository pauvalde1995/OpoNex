// Entrada animada d'opovers.com (versió estàtica del prototip). Sense dependències.
(function () {
  var root = document.documentElement;
  var state = { entered: false, unlocked: false, docked: false };

  // Dies per a l'examen teòric de Bombers (30/01/2027)
  var exam = new Date(2027, 0, 30);
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var days = Math.max(0, Math.round((exam - today) / 86400000));
  document.querySelectorAll('.js-days').forEach(function (el) { el.textContent = String(days); });

  function vals() {
    var on = state.entered, open = state.unlocked;
    return {
      vY: on ? '0em' : '-1.85em',
      vS: on ? 1 : 2,
      slotW: on ? '1.04em' : '0.6em',
      vLetterOp: on ? 0 : 1,
      wordMT: on ? '0em' : '2.35em',
      seekAnim: on ? 'none' : 'seek 1.8s ease-in-out 1.6s infinite',
      hintOp: on ? 0 : 1,
      triggerPE: open ? 'none' : 'auto',
      wordOp: state.docked ? 0 : 1,
      logoOp: state.docked ? 1 : 0,
      dlOp: on ? 1 : 0,
      dlY: on ? '0' : '16px',
      dlPE: on ? 'auto' : 'none',
      introH: open ? '82vh' : '100vh',
      rootH: open ? 'auto' : '100vh',
      rootOy: open ? 'visible' : 'hidden',
      navY: open ? '0' : '-100%',
      navOpacity: open ? 1 : 0,
      mainOpacity: open ? 1 : 0,
      mainY: open ? '0' : '40px'
    };
  }
  function apply() {
    var v = vals();
    for (var k in v) root.style.setProperty('--' + k, String(v[k]));
  }

  function enter() {
    if (state.entered) return;
    state.entered = true; apply();
    setTimeout(function () { state.unlocked = true; apply(); dock(); }, 1350);
  }
  var btn = document.getElementById('enter-btn');
  if (btn) {
    btn.addEventListener('click', enter);
    btn.addEventListener('wheel', enter, { passive: true });
    btn.addEventListener('touchstart', enter, { passive: true });
  }
  // Teclat: fletxa avall, espai o Retorn també entren
  window.addEventListener('keydown', function (e) {
    if (!state.entered && (e.key === 'ArrowDown' || e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown')) enter();
  });
  // Si s'entra amb un enllaç a una secció (#study…), no fem esperar l'entrada
  if (location.hash && location.hash !== '#entrada') {
    state.entered = true; state.unlocked = true;
  }
  // Qui prefereix menys moviment entra directament
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    state.entered = true; state.unlocked = true;
  }

  // En fer scroll, el nom s'encongeix en travessar la barra i el logo del menú el substitueix
  var raf = 0;
  function dock() {
    if (!state.unlocked) return;
    var w = document.getElementById('intro-word');
    var l = document.getElementById('nav-logo');
    if (!w || !l) return;
    var s = window.scrollY || document.documentElement.scrollTop || 0;
    w.style.transform = '';
    var wr = w.getBoundingClientRect(), lr = l.getBoundingClientRect();
    var cx = wr.left + wr.width / 2, cy = wr.top + wr.height / 2;
    var lx = lr.left + lr.width / 2, ly = lr.top + lr.height / 2;
    var total = cy + s - ly;
    if (total <= 0 || !wr.width) return;
    var zone = Math.min(total, Math.max(240, wr.height / 2 + (lr.bottom - ly) + 120));
    var p = Math.min(1, Math.max(0, (s - (total - zone)) / zone));
    var k = lr.width / wr.width;
    var e = p * p * (3 - 2 * p);
    w.style.transform = 'translateX(' + ((lx - cx) * e) + 'px) scale(' + (1 + (k - 1) * e) + ')';
    var docked = p >= 1;
    if (docked !== state.docked) { state.docked = docked; apply(); }
  }
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; dock(); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  apply();
  if (state.unlocked) requestAnimationFrame(dock);
})();
