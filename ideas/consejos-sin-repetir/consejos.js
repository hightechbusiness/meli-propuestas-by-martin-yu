/* Recorre una lista en orden mezclado, sin repetir hasta mostrarla completa.
   El orden y la posición se guardan en localStorage con la clave que elijas. */
(function (root) {
  'use strict';
  function shuffled(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }   /* Fisher–Yates */
    return a;
  }
  function create(key, items) {
    function load() {
      try {
        var s = JSON.parse(root.localStorage.getItem(key) || 'null');
        if (s && Array.isArray(s.order) && s.order.length === items.length && typeof s.pos === 'number') return s;
      } catch (_) {}
      return { order: shuffled(items.length), pos: 0 };
    }
    function save(s) { try { root.localStorage.setItem(key, JSON.stringify(s)); } catch (_) {} }
    return {
      next: function () {
        var s = load();
        if (s.pos >= s.order.length) {
          var last = s.order[s.order.length - 1];
          s.order = shuffled(items.length);
          if (s.order[0] === last) s.order.push(s.order.shift());   /* no repetir en el cambio de vuelta */
          s.pos = 0;
        }
        var item = items[s.order[s.pos]];
        s.pos += 1; save(s);
        return item;
      },
      seen: function () { return load().pos; },
      reset: function () { try { root.localStorage.removeItem(key); } catch (_) {} }
    };
  }
  root.NoRepeat = Object.freeze({ create: create });

  /* Demo de esta página */
  var el = document.getElementById('tip');
  if (!el) return;
  var list = [
    'Escuchá primero: la mejor propuesta responde a lo que el comercio necesita.',
    'Una propuesta clara se decide más rápido que una larga.',
    'Hablá de cuánto recibe, no sólo de la tasa.',
    'Cerrá con un próximo paso concreto y una fecha.',
    'Un mensaje corto de seguimiento suele alcanzar.',
    'Dejá visibles sólo los medios que el comercio va a usar.',
    'Revisá la vista previa antes de descargar: es lo que verá el cliente.',
    'Una pregunta abierta vale más que tres explicaciones.'
  ];
  var r = create('ideas-consejos-demo-v1', list), count = document.getElementById('count');
  function show() {
    el.textContent = r.next();
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    count.textContent = r.seen() + ' de ' + list.length + ' en esta vuelta';
  }
  document.getElementById('next').addEventListener('click', show);
  document.getElementById('reset').addEventListener('click', function () { r.reset(); show(); });
  show();
})(window);
