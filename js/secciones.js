// Secciones: entradas de títulos y de "Qué hacemos" (portado de demo-etapa2-final.html, mismos tiempos).
// Todo ocurre una sola vez. Sin JavaScript el contenido ya está visible: estas clases solo animan.
(function () {
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches,
      SIM = '*#&/+=?%{}[]';
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.tit, #que-hacemos .intro, #que-hacemos .serv').forEach(function (x) { x.classList.add('ver', 'pasa'); });
    return;
  }

  // Símbolos que se convierten en el ícono, como las letras del hero
  function icono(el, i) {
    if (quieto) return;
    var c = el.querySelector('.ico'), m = c.querySelector('.sim'), k = 5;
    setTimeout(function v() {
      if (k--) { c.classList.add('S'); m.textContent = SIM[Math.random() * SIM.length | 0]; setTimeout(v, 95); }
      else c.classList.remove('S');
    }, i * 110 + 80);
  }

  function mirar(sel, margen, f) {
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { o.unobserve(e.target); e.target.classList.add('ver'); if (f) f(e.target); }
      });
    }, { rootMargin: '0px 0px -' + margen + ' 0px', threshold: .3 });
    document.querySelectorAll(sel).forEach(function (x) { o.observe(x); });
  }

  // Títulos: el haz compartido se activa con .pasa
  mirar('.tit', '22%', function (x) { x.classList.add('pasa'); });
  mirar('#que-hacemos .intro', '15%');
  mirar('#que-hacemos .serv', '12%', function (x) {
    var n = innerWidth > 991 ? +x.style.getPropertyValue('--n') : 0;
    if (innerWidth <= 991) x.style.setProperty('--n', 0);
    icono(x, n);
  });
})();
