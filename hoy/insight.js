/* MELI INSIGHT: consejos de uso y de venta, sin cifras ni datos de clientes.
   Se muestran en un orden mezclado y no se repiten hasta haberlos visto todos.
   El orden y la posición quedan sólo en este navegador. */
(function (root) {
  'use strict';
  var TIPS = [
    "Antes de la visita, revisá cómo cobra hoy el comercio.",
    "Llevá la propuesta armada: la conversación arranca con algo concreto.",
    "Preguntá qué medios usan más sus clientes antes de mostrar tasas.",
    "Si el comercio ya tiene Point, empezá por lo que mejora.",
    "Elegí bien la provincia: cambia las condiciones de referencia.",
    "Revisá la vigencia antes de compartir la propuesta.",
    "Prepará dos opciones: una simple y una completa.",
    "Poné el nombre del comercio: una propuesta personalizada se recuerda más.",
    "Mirá el rubro del comercio y pensá qué cobro usa más.",
    "Tené a mano tu tabla guardada para no cargar tasas en el mostrador.",
    "Guardá tu tabla una vez y cada propuesta sale en segundos.",
    "Descargá tu tabla y llevala a otro navegador.",
    "Dejá visibles sólo los medios que el comercio va a usar.",
    "Mostrá el precio con IVA: el comercio compara con lo que paga hoy.",
    "Compartí el PDF por WhatsApp sin salir de la pantalla.",
    "Si el comercio habla chino, armá la propuesta en su idioma.",
    "Revisá la vista previa antes de descargar: es lo que verá el cliente.",
    "Usá el Modo Fast cuando tenés poco tiempo en el mostrador.",
    "El Modo experto te deja ajustar cada medio por separado.",
    "Elegí el round y las cuotas que el comercio realmente va a ofrecer.",
    "Desactivá la financiación si el comercio no vende en cuotas.",
    "En QR podés elegir con qué paga el cliente: mostralo si el comercio lo usa.",
    "Completá tus datos de contacto para que el comercio te encuentre.",
    "Agregá un mensaje corto y personal antes de enviar.",
    "La categoría y el round no aparecen en el PDF del cliente.",
    "Abrí la historia desde la solapa si querés mostrar de dónde nace la herramienta.",
    "Si cambiás condiciones, guardá tu tabla para no perderlas.",
    "Importá tu tabla en la compu y en el celular para trabajar igual en los dos.",
    "Revisá que el plazo de acreditación sea el que el comercio necesita.",
    "Escuchá primero: la mejor propuesta responde a lo que el comercio necesita.",
    "Hablá de cuánto recibe, no sólo de la tasa.",
    "Una propuesta clara se decide más rápido que una larga.",
    "Mostrá una sola tabla, sin distracciones.",
    "Explicá el plazo de acreditación con un ejemplo del día a día.",
    "Si el comercio duda, ofrecé dejarle la propuesta por WhatsApp.",
    "Cerrá con un próximo paso concreto y una fecha.",
    "Preguntá qué le preocupa del cambio y respondé eso primero.",
    "Contá cómo es el cobro con Point en el mostrador.",
    "El comercio también cuida a sus clientes: hablá de cómo les resulta pagar.",
    "Una pregunta abierta vale más que tres explicaciones.",
    "Si el comercio compara, ayudalo a comparar lo mismo con lo mismo.",
    "Usá el nombre del comercio en la conversación y en la propuesta.",
    "Mostrá la propuesta en tu celular y después enviala.",
    "Dejá claro qué incluye y qué no incluye la propuesta.",
    "Si no es el momento, dejá la propuesta y agendá el seguimiento.",
    "Hablá simple: sin siglas ni términos internos.",
    "Mostrá cómo se ve el PDF que va a recibir.",
    "Agradecé el tiempo del comercio: una visita corta también suma.",
    "Preguntá quién decide y sumalo a la conversación.",
    "Volvé a escribir antes de que venza la propuesta.",
    "Un mensaje corto de seguimiento suele alcanzar.",
    "Si el comercio aceptó, enviale un resumen de lo acordado.",
    "Anotá lo que te dijo el comercio para la próxima visita.",
    "Revisá las propuestas que están por vencer.",
    "Después de una venta, preguntá cómo le fue con el primer cobro.",
    "Si la propuesta venció, armá una nueva con la fecha actualizada.",
    "Un \"¿pudiste verla?\" al día siguiente reabre la conversación.",
    "Si el comercio pidió pensarlo, proponé una fecha para volver a hablar.",
    "Compartí la propuesta con quien decide, no sólo con quien te atendió.",
    "Armá las propuestas de la ruta antes de salir.",
    "Agrupá las visitas por zona y ganá tiempo.",
    "Empezá el día por la propuesta que más chances tiene.",
    "Dejá tu tabla actualizada al final del día.",
    "Reservá un rato para seguimientos: ahí se cierran muchas ventas.",
    "Usá el celular para crear la propuesta en el mismo mostrador.",
    "Una propuesta enviada hoy vale más que una perfecta mañana.",
    "Probá con una propuesta corta y ajustá según la respuesta.",
    "El PDF se arma en tu navegador: los datos de la propuesta no salen de tu equipo.",
    "Antes de cada visita, pensá qué le vas a pedir al comercio.",
    "Point, QR y cuotas: mostrá sólo lo que suma a ese comercio.",
    "Si el comercio vende en mostrador, el cobro con Point es lo más visible.",
    "QR suma una forma más de pagar para sus clientes.",
    "Las cuotas ayudan cuando el comercio vende productos de ticket alto.",
    "Hablá de la acreditación: muchos comercios eligen por el plazo.",
    "Mostrá en un solo lugar todos los medios con los que puede cobrar.",
    "Si el comercio tiene picos de venta, pensá qué plazo le conviene.",
    "Explicá el ticket: el cliente se lleva su comprobante.",
    "Cada visita es una oportunidad para entender mejor al comercio.",
    "Hoy, una conversación más. Mañana, un comercio más.",
    "La constancia en el seguimiento hace la diferencia.",
    "Celebrá cada propuesta enviada: es un paso más.",
    "Aprendé de cada \"no\": te dice qué ajustar.",
    "Una buena pregunta abre más puertas que un buen descuento.",
    "Prepararte bien te da confianza en el mostrador.",
    "Compartí con tu equipo lo que te funciona.",
    "Si algo de la herramienta te frena, contalo: así mejora.",
    "Proponé una mejora desde GitHub o por correo.",
    "Las ideas del equipo también construyen la herramienta.",
    "La claridad genera confianza; la confianza, acuerdos.",
    "Tu forma de proponer también es parte de la propuesta.",
    "Escuchar bien es la mitad de la venta.",
    "Un comercio bien atendido recomienda.",
    "Volver a visitar también es vender.",
    "El mejor momento para enviar la propuesta es con la conversación fresca.",
    "Las propuestas simples viajan mejor por WhatsApp.",
    "Si el comercio está ocupado, dejá la propuesta y volvé en otro horario.",
    "Terminar el día con los seguimientos al día da tranquilidad.",
    "Leé la propuesta como si fueras el comercio: ¿se entiende en diez segundos?",
    "Una propuesta en el idioma del comercio genera cercanía.",
    "Los detalles cuentan: nombre, fecha y contacto completos.",
    "Pedí permiso antes de enviar por WhatsApp.",
    "Si el comercio pregunta algo que no sabés, anotalo y respondé después.",
    "Si el comercio te comparte cuánto vende, usalo para tus ejemplos.",
    "Hacé que el comercio sienta que la propuesta es suya.",
    "Antes de salir, revisá que tu tabla tenga las condiciones vigentes.",
    "Confirmá las condiciones aplicables antes de compartir una oferta.",
    "Una visita con propuesta impresa o en PDF se recuerda más que una charla sola.",
    "Ordená la propuesta de lo que más le importa al comercio a lo que menos.",
    "Si el comercio ya usa otro medio de cobro, preguntá qué le gustaría mejorar.",
    "Cerrá cada visita con un resumen de una línea."
  ];
  var KEY = 'meli-propuestas-insight-v1';
  function shuffled(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function load() {
    try {
      var s = JSON.parse(root.localStorage.getItem(KEY) || 'null');
      if (s && Array.isArray(s.order) && s.order.length === TIPS.length && typeof s.pos === 'number') return s;
    } catch (_) {}
    return { order: shuffled(TIPS.length), pos: 0 };
  }
  function next() {
    var s = load();
    if (s.pos >= s.order.length) {
      var last = s.order[s.order.length - 1];
      s.order = shuffled(TIPS.length);
      if (s.order[0] === last) s.order.push(s.order.shift());
      s.pos = 0;
    }
    var tip = TIPS[s.order[s.pos]];
    s.pos += 1;
    try { root.localStorage.setItem(KEY, JSON.stringify(s)); } catch (_) {}
    return tip;
  }
  root.MeliInsight = Object.freeze({ next: next, total: TIPS.length });
})(window);
