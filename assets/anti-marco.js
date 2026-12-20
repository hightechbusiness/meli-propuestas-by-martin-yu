/* Si otro sitio mete esta página dentro de un marco, se sale del marco (GitHub Pages no permite el encabezado frame-ancestors). */
(function () {
  if (window.top === window.self) return;
  if (/^https:\/\/(hightechbusiness\.github\.io|propuestas-que-conectan\.pages\.dev)\//.test(document.referrer || '')) return;
  try { window.top.location.replace(window.self.location.href); } catch (e) { document.documentElement.style.visibility = 'hidden'; }
})();
