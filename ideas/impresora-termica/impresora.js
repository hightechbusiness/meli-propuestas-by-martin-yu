/* Sonido de impresora térmica sintetizado con Web Audio. Sin archivos de audio. */
(function (root) {
  'use strict';
  function create() {
    var C = root.AudioContext || root.webkitAudioContext;
    if (!C) return { play: function () {} };
    var ctx = new C(), noise = null;
    function buffer() {
      if (noise) return noise;
      noise = ctx.createBuffer(1, Math.round(ctx.sampleRate * .08), ctx.sampleRate);
      var d = noise.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);   /* ruido que se apaga */
      return noise;
    }
    return {
      /* steps: cantidad de golpes · gap: milisegundos entre golpes · delay: espera antes del primero */
      play: function (o) {
        o = o || {};
        var steps = o.steps || 7, gap = o.gap || 95, delay = o.delay || 0;
        if (ctx.state !== 'running') ctx.resume();
        for (var k = 0; k < steps; k++) {
          var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
          var t0 = ctx.currentTime + delay / 1000 + k * gap / 1000;
          s.buffer = buffer();
          f.type = 'bandpass'; f.frequency.value = 2600 + Math.random() * 500; f.Q.value = 1.4;   /* zona aguda del papel */
          g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.16, t0 + .006); g.gain.exponentialRampToValueAtTime(.001, t0 + .06);
          s.connect(f); f.connect(g); g.connect(ctx.destination); s.start(t0); s.stop(t0 + .08);
        }
      }
    };
  }
  root.ThermalPrinter = Object.freeze({ create: create });

  /* Demo de esta página */
  var btn = document.getElementById('print');
  if (!btn) return;
  var printer = null, paper = document.getElementById('paper'), range = document.getElementById('steps'), out = document.getElementById('stepsOut');
  range.addEventListener('input', function () { out.textContent = range.value + ' golpes'; });
  btn.addEventListener('click', function () {
    printer = printer || create();
    var steps = Number(range.value);
    printer.play({ steps: steps, gap: 95 });
    paper.style.animationDuration = (steps * 95 + 140) + 'ms';
    paper.classList.remove('out'); void paper.offsetWidth; paper.classList.add('out');
  });
})(window);
