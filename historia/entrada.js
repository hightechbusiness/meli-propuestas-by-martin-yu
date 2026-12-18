/* Entrada: la historia se ve una sola vez. Quien ya la vio entra directo a "Hoy".
   Sólo usa el almacenamiento de este navegador; no envía datos. */
(function () {
  'use strict';
  var KEY = 'meli-propuestas-historia-vista-v1';
  var seen = false;
  try { seen = window.localStorage.getItem(KEY) === '1'; } catch (_) {}
  var wantsStory = /[?&]historia(=|&|$)/.test(window.location.search);
  if (seen && !wantsStory) { window.location.replace('hoy/'); return; }

  function markSeen() { try { window.localStorage.setItem(KEY, '1'); } catch (_) {} }

  document.addEventListener('DOMContentLoaded', function () {
    var stage = document.getElementById('stage');
    /* Cuenta como vista al llegar al cierre, al saltar al cierre o al salir hacia una herramienta. */
    if (stage && window.MutationObserver) {
      new MutationObserver(function () { if (Number(stage.dataset.scene) >= 10) markSeen(); })
        .observe(stage, { attributes: true, attributeFilter: ['data-scene'] });
    }
    document.addEventListener('click', function (event) {
      if (event.target.closest('#skip-animation, .story-create, .final-actions a, .hoy-link')) markSeen();
    }, true);
    /* Quien vuelve a mirarla tiene "Hoy" a mano en el encabezado. */
    if (seen) {
      var actions = document.querySelector('.header-actions');
      if (actions) {
        var link = document.createElement('a');
        link.className = 'hoy-link';
        link.href = 'hoy/';
        link.setAttribute('aria-label', 'Volver a Hoy');
        link.innerHTML = '<span aria-hidden="true">←</span><span class="hoy-text"> Hoy</span>';
        actions.insertBefore(link, actions.firstChild);
      }
    }
  });
})();
