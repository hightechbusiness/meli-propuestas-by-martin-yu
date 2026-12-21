/* "¿Qué hacemos hoy?": la portada de quien vuelve.
   La Point es la misma de la historia (historia/renderer.js). Al elegir una opción, la primera vez de la sesión
   se ve el cobro con su sonido y la pantalla de la Point se abre hacia el destino; después, sólo suena el cobro.
   Todo queda en este navegador: no se envían datos. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var TEAM_URL = 'https://propuestas-que-conectan.pages.dev/';
  var KEYS = { member: 'meli-propuestas-usa-equipo-v1', sound: 'meli-propuestas-sonido-v1', story: 'meli-propuestas-historia-vista-v1' };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (_) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (_) {} }
  };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var member = store.get(KEYS.member) === '1';
  /* Sonido: suena el primer cobro de cada sesión y después queda en pausa.
     Con ♪ cada persona lo vuelve a activar (y queda activado) o lo apaga del todo. */
  var SESSION_SOUND = 'meli-propuestas-sonido-sesion';
  var soundPref = store.get(KEYS.sound);                 /* 'on' elegido · '0' apagado · vacío = automático */
  if (soundPref === '1') soundPref = 'on';
  var sessionHeard = false;
  try { sessionHeard = window.sessionStorage.getItem(SESSION_SOUND) === '1'; } catch (_) {}
  var soundOn = soundPref === 'on' || (soundPref !== '0' && !sessionHeard);
  /* Llegar a "Hoy" también cuenta como historia vista: la próxima vez se entra directo. */
  store.set(KEYS.story, '1');

  /* ---------- destinos ---------- */
  var DEST = {
    create: { url: '../inicial/', color: '#0c1424', label: 'Crear propuesta' },
    table: { url: '../inicial/#mi-tabla', color: '#0c1424', label: 'Mi tabla guardada' },
    team: { url: TEAM_URL, color: '#f4f6f9', label: member ? 'Herramienta del equipo' : 'Herramientas del equipo' }
  };

  /* ---------- tarjetas: quien usa el equipo ve el equipo primero ---------- */
  /* El equipo tiene color propio (borde iris que gira y luces conectadas), en chico y en grande. */
  var NET_S = '<svg class="net" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><line x1="10" y1="48" x2="38" y2="30"/><line x1="38" y1="30" x2="70" y2="40"/><line x1="70" y1="40" x2="92" y2="14"/><circle cx="10" cy="48" r="1.2"/><circle cx="38" cy="30" r="1.2"/><circle cx="70" cy="40" r="1.2"/><circle cx="92" cy="14" r="1.2"/></svg>';
  var NET_L = '<svg class="net" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="12" y1="80" x2="34" y2="58"/><line x1="34" y1="58" x2="62" y2="70"/><line x1="62" y1="70" x2="86" y2="40"/><line x1="86" y1="40" x2="70" y2="16"/><circle cx="12" cy="80" r="1"/><circle cx="34" cy="58" r="1"/><circle cx="62" cy="70" r="1"/><circle cx="86" cy="40" r="1"/><circle cx="70" cy="16" r="1"/></svg>';
  function card(kind, cls, ic, title, text, go) {
    var team = kind === 'team';
    if (team) cls += ' team';
    return '<a class="card ' + cls + '" href="' + DEST[kind].url + '" data-go="' + kind + '">' + (team ? (go ? NET_L : NET_S) : '') + '<span class="ar" aria-hidden="true">↗</span>' +
      '<span><span class="ic">' + ic + '</span><h2>' + title + '</h2><p>' + text + '</p></span>' + (go ? '<span class="go">' + go + '</span>' : '') + '</a>';
  }
  $('#acciones').innerHTML = member
    ? card('team', 'main', 'TODAS LAS TASAS', 'Herramienta del equipo', 'Creá propuestas con todas las condiciones, PNG, PDF y más diseños.', 'Entrar') +
      card('create', '', 'VERSIÓN INICIAL', 'Crear propuesta', 'Condiciones de referencia, en PDF.') +
      card('table', '', 'TUS TASAS', 'Mi tabla guardada', 'Retomá tus tasas y plazos en un toque.')
    : card('create', 'main', 'LO MÁS RÁPIDO', 'Crear propuesta', 'Modo Fast: elegí la zona y la categoría, y descargá el PDF.', 'Empezar') +
      card('table', '', 'TUS TASAS', 'Mi tabla guardada', 'Retomá tus tasas y plazos en un toque.') +
      card('team', '', 'EQUIPO · <b>1 CLIC</b>', 'Herramientas del equipo', 'Todas las tasas, PNG y más diseños.');
  if (member) $('#footNote').textContent = 'O tocá el botón de la Point: entrás desde ahí.';

  /* ---------- saludo y MELI INSIGHT ---------- */
  var h = new Date().getHours();
  $('#greeting').textContent = h < 6 ? 'Buenas noches' : h < 13 ? 'Buen día' : h < 20 ? 'Buenas tardes' : 'Buenas noches';
  function showTip() {
    if (!window.MeliInsight) return;
    var el = $('#tip');
    el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap');
    el.textContent = window.MeliInsight.next();
  }
  showTip();
  $('#tipNext').addEventListener('click', showTip);

  /* ---------- sonido: el mismo cobro de la historia + impresora térmica sintetizada ---------- */
  var soundBtn = $('#sound');
  var soundHint = document.createElement('span');
  soundHint.className = 'sound-hint'; soundHint.setAttribute('aria-hidden', 'true'); soundHint.textContent = 'Sonido en pausa · ♪ para activarlo';
  soundBtn.insertAdjacentElement('beforebegin', soundHint);
  function paintSound() {
    soundBtn.setAttribute('aria-pressed', String(soundOn));
    soundBtn.title = soundOn ? 'Sonido del cobro: activado' : 'Sonido en pausa: tocá para activarlo';
  }
  paintSound();
  /* quien vuelve en la misma sesión ve, por unos segundos, que el sonido quedó en pausa */
  if (!soundOn && soundPref !== '0') { soundHint.classList.add('show'); setTimeout(function () { soundHint.classList.remove('show'); }, 4500); }
  soundBtn.addEventListener('click', function () {
    soundOn = !soundOn; soundPref = soundOn ? 'on' : '0'; store.set(KEYS.sound, soundPref); paintSound();
    soundHint.classList.remove('show');
    if (soundOn) { unlock(); setTimeout(function () { chime(0); }, 150); }
  });
  /* después del primer cobro con sonido, en modo automático, queda en pausa por el resto de la sesión */
  function heardOnce() {
    if (soundPref === 'on' || !soundOn) return;
    try { window.sessionStorage.setItem(SESSION_SOUND, '1'); } catch (_) {}
    soundOn = false; paintSound();
  }
  var actx = null, chimeBuf = null, noiseBuf = null;
  function unlock() {
    if (!soundOn) return;
    try {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      actx = actx || new C(); if (actx.state !== 'running') actx.resume();
      var data = window.AgreementAudio && window.AgreementAudio.dataBase64;
      if (!chimeBuf && data) {
        var b = atob(data), u = new Uint8Array(b.length);
        for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
        actx.decodeAudioData(u.buffer, function (x) { chimeBuf = x; }, function () {});
      }
    } catch (_) {}
  }
  function chime(delay) {
    if (!soundOn || !actx || !chimeBuf) return false;
    var s = actx.createBufferSource(), g = actx.createGain(); g.gain.value = .9; s.buffer = chimeBuf; s.connect(g); g.connect(actx.destination);
    s.start(actx.currentTime + delay / 1000); return true;
  }
  function printer(delay, steps, gap) {
    if (!soundOn || !actx) return;
    try {
      if (!noiseBuf) { noiseBuf = actx.createBuffer(1, actx.sampleRate * .08, actx.sampleRate); var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); }
      for (var k = 0; k < steps; k++) {
        var s = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain(), t0 = actx.currentTime + delay / 1000 + k * gap / 1000;
        s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = 2600 + Math.random() * 500; f.Q.value = 1.4;
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.16, t0 + .006); g.gain.exponentialRampToValueAtTime(.001, t0 + .06);
        s.connect(f); f.connect(g); g.connect(actx.destination); s.start(t0); s.stop(t0 + .08);
      }
    } catch (_) {}
  }
  window.addEventListener('pointerdown', unlock, { capture: true });
  window.addEventListener('keydown', unlock, { capture: true });

  /* ---------- la Point de la historia ---------- */
  var dev = $('#dev'), canvas = document.createElement('canvas'), R = null;
  var pointImg = new Image(), logoImg = new Image();
  var VW = 1000, VH = 760, IDLE = .655, PAID = .905;
  var ST = { cur: IDLE, anim: null, last: 0, slow: 0, dirty: true, still: reduced, devC: null };
  var pointTf = null;
  canvas.setAttribute('aria-hidden', 'true');
  function startStage() {
    if (typeof window.AcuerdoRenderer !== 'function') { fallback(); return; }
    try { R = new window.AcuerdoRenderer(canvas, logoImg, pointImg); } catch (_) { fallback(); return; }
    var draw = R.ctx.drawImage.bind(R.ctx);
    R.ctx.drawImage = function (img) { if (img === R.pointTexture && arguments.length === 3) pointTf = R.ctx.getTransform(); return draw.apply(null, arguments); };
    dev.appendChild(canvas);
    pointImg.onload = logoImg.onload = function () { ST.dirty = true; };
    /* al volver a la pestaña (o con "atrás") el renderer rearma la Point: acá sólo se vuelve a dibujar */
    R.onRestore = function () { if (!busy) layout(1); ST.dirty = true; };
    pointImg.src = '../historia/assets/point-smart-2-cutout.webp';
    logoImg.src = '../historia/assets/mercado-pago.png';
    layout(1);
    dev.insertAdjacentHTML('beforeend', '<button type="button" class="hit" id="hit" hidden></button>');
    $('#hit').addEventListener('click', function (e) { go(member ? 'team' : 'create', e.currentTarget); });
    requestAnimationFrame(frame);
  }
  function fallback() {
    dev.innerHTML = '<img class="fallback" src="../historia/assets/point-smart-2-cutout.webp" alt="">';
  }
  /* encuadre cerrado y centrado sobre la Point (su centro se mide la primera vez que se dibuja) */
  function layout(boost) {
    if (!R) return;
    var phone = window.innerWidth <= 760, c = ST.devC || { x: 705, y: 400 }, w = phone ? 340 : 410, hh = phone ? 590 : 635;
    var x0 = c.x - w / 2, y0 = c.y - hh / 2 - 18;
    var bw = dev.clientWidth, bh = dev.clientHeight, s = Math.min(bw / w, bh / hh);
    R.resize(VW, VH, Math.min(window.devicePixelRatio || 1, 2) * s * (boost || 1));
    canvas.style.transform = 'translate(' + ((bw - w * s) / 2 - x0 * s) + 'px,' + ((bh - hh * s) / 2 - y0 * s) + 'px) scale(' + s + ')';
    ST.dirty = true;
  }
  window.addEventListener('resize', function () { if (!busy) layout(1); });
  function frame(now) {
    requestAnimationFrame(frame);
    if (!R || document.hidden) return;
    var changed = ST.dirty;
    if (ST.anim) { var a = ST.anim, k = Math.min(1, (now - a.t0) / a.dur); ST.cur = a.from + (a.to - a.from) * k; changed = true; if (k >= 1) { ST.anim = null; a.done(); } }
    if (!changed && ST.still) return;
    if (!ST.anim && !changed && now - ST.last < 33) return;   /* en reposo: hasta 30 cuadros por segundo */
    ST.last = now;
    var t0 = performance.now();
    R.render(ST.cur, ST.still ? 0 : now / 1000, { mode: 'flow', still: ST.still, comparison: { amount: 10000 } });
    ST.dirty = false;
    if (!ST.devC && pointTf && R.pointTexture && ST.cur === IDLE) {
      var m = pointTf, tx = R.pointTexture.width / 2, ty = R.pointTexture.height / 2;
      ST.devC = { x: (m.a * tx + m.c * ty + m.e) / R.dpr, y: (m.b * tx + m.d * ty + m.f) / R.dpr }; layout(1);
    }
    if (!busy) placeHit();
    /* calidad automática: si dibujar tarda demasiado, la franja queda quieta y se anima sólo al cobrar */
    if (!ST.still) { ST.slow = performance.now() - t0 > 28 ? ST.slow + 1 : Math.max(0, ST.slow - 1); if (ST.slow > 30) ST.still = true; }
  }
  /* rectángulo en pantalla de una zona de la foto original (1254 px) */
  function photoRect(x0, y0, x1, y1) {
    if (!pointTf || !R.pointBounds || !canvas.isConnected) return null;
    var r = canvas.getBoundingClientRect(), kx = r.width / canvas.width, ky = r.height / canvas.height, b = R.pointBounds, m = pointTf, xs = [], ys = [];
    [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].forEach(function (p) { var tx = p[0] - b.left, ty = p[1] - b.top; xs.push(r.left + (m.a * tx + m.c * ty + m.e) * kx); ys.push(r.top + (m.b * tx + m.d * ty + m.f) * ky); });
    return { left: Math.min.apply(null, xs), top: Math.min.apply(null, ys), right: Math.max.apply(null, xs), bottom: Math.max.apply(null, ys) };
  }
  var COBRAR = [471, 919, 789, 966], DISPLAY = [452, 330, 810, 1046], BODY = [418, 120, 862, 1165];
  /* el botón azul de la Point dice la acción principal */
  function placeHit() {
    var hit = $('#hit'); if (!hit) return;
    var c = photoRect.apply(null, COBRAR); if (!c) { hit.hidden = true; return; }
    var d = dev.getBoundingClientRect(), w = c.right - c.left, hh = c.bottom - c.top;
    var label = member ? (w >= 120 ? 'Herramienta del equipo' : 'Entrar al equipo') : 'Crear propuesta';
    hit.classList.toggle('team-btn', member);
    if (hit.dataset.label !== label) { hit.dataset.label = label; hit.innerHTML = label + ' <i aria-hidden="true">›</i>'; hit.setAttribute('aria-label', label); }
    hit.hidden = false;
    hit.style.left = (c.left - d.left) + 'px'; hit.style.top = (c.top - d.top) + 'px'; hit.style.width = w + 'px'; hit.style.height = hh + 'px';
    hit.style.fontSize = Math.max(7.5, Math.min(hh * .5, w / ((label.length + 2) * .56))) + 'px';
  }

  /* ---------- el cobro y la pantalla que se abre ---------- */
  var busy = false;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduced ? Math.round(ms * .5) : ms); }); };
  function playCobro() {
    return new Promise(function (done) {
      var dur = 2500, at = function (p) { return (p - IDLE) / (PAID - IDLE) * dur; };
      if (reduced) { ST.cur = .87; ST.dirty = true; chime(0); heardOnce(); setTimeout(done, 900); return; }
      chime(at(.825)); printer(at(.835), 7, (at(.9) - at(.835)) / 7); heardOnce();
      ST.anim = { from: IDLE, to: PAID, t0: performance.now(), dur: dur, done: done };
    });
  }
  function centerPoint() {
    var b = photoRect.apply(null, BODY), d = dev.getBoundingClientRect(); if (!b || reduced) return Promise.resolve();
    var vw = window.innerWidth, vh = window.innerHeight, bh = b.bottom - b.top, bw = b.right - b.left;
    var k = Math.max(1, Math.min(1.7, vh * .66 / bh, vw * .9 / (bw * 2)));
    layout(k);
    var dc = { x: d.left + d.width / 2, y: d.top + d.height / 2 }, bc = { x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 }, fc = { x: vw / 2, y: vh * .53 };
    dev.style.transform = 'translate(' + (fc.x - dc.x - k * (bc.x - dc.x)) + 'px,' + (fc.y - dc.y - k * (bc.y - dc.y)) + 'px) scale(' + k + ')';
    return wait(820);
  }
  function expand(color) {
    return new Promise(function (done) {
      var r = photoRect.apply(null, DISPLAY); if (!r || reduced) { done(); return; }
      var el = document.createElement('div'); el.className = 'portal';
      el.style.left = r.left + 'px'; el.style.top = r.top + 'px'; el.style.width = (r.right - r.left) + 'px'; el.style.height = (r.bottom - r.top) + 'px';
      document.body.appendChild(el); void el.offsetWidth;
      el.style.left = '0px'; el.style.top = '0px'; el.style.width = window.innerWidth + 'px'; el.style.height = window.innerHeight + 'px'; el.style.borderRadius = '0px'; el.style.backgroundColor = color;
      setTimeout(done, 720);
    });
  }
  function go(kind, el) {
    if (busy) return; busy = true;
    var dest = DEST[kind];
    if (kind === 'team') { store.set(KEYS.member, '1'); }
    var leave = function () { window.location.href = dest.url; };
    if (el) el.classList.add('press');
    wait(110).then(function () {
      if (el) el.classList.remove('press');
      /* el cobro animado se ve siempre; sin la Point dibujada, sólo suena y se entra */
      if (!R || !pointTf) { var ok = chime(0); heardOnce(); return wait(ok ? 320 : 60).then(leave); }
      document.body.classList.add('focus');
      return centerPoint().then(function () { return wait(120); }).then(playCobro).then(function () { return wait(300); })
        .then(function () { return expand(dest.color); }).then(leave);
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-go]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); go(a.dataset.go, a);
  });
  /* volver con "atrás": la página aparece como estaba, sin la pantalla abierta */
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    busy = false; document.body.classList.remove('focus'); dev.style.transform = '';
    var p = document.querySelector('.portal'); if (p) p.remove();
    ST.anim = null; ST.cur = IDLE; layout(1);
  });

  if (document.readyState === 'complete') startStage(); else window.addEventListener('load', startStage);
})();
