/* Enciende la franja por un momento, como cuando se aprueba un cobro. */
(function () {
  'use strict';
  var stage = document.getElementById('stage'), label = document.getElementById('label'), timer = null;
  document.getElementById('light').addEventListener('click', function () {
    stage.classList.add('on'); label.textContent = 'Encendida';
    clearTimeout(timer);
    timer = setTimeout(function () { stage.classList.remove('on'); label.textContent = 'En reposo'; }, 1800);
  });
})();
