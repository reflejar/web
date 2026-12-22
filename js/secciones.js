// Secciones: entradas de títulos y de "Qué hacemos" (portado de demo-etapa2-final.html, mismos tiempos).
// Todo ocurre una sola vez. Sin JavaScript el contenido ya está visible: estas clases solo animan.
(function () {
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches,
      SIM = '*#&/+=?%{}[]';
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.tit, #que-hacemos .intro, #nos .intro, #que-hacemos .serv').forEach(function (x) { x.classList.add('ver', 'pasa'); });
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

  // escalon (opcional): demora entre los que entran juntos, en ms
  function mirar(sel, margen, f, escalon) {
    var o = new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        o.unobserve(e.target);
        var x = e.target, ms = quieto ? 0 : (escalon || 0) * k++;
        function ya() { x.classList.add('ver'); if (f) f(x); }
        if (ms) setTimeout(ya, ms); else ya();
      });
    }, { rootMargin: '0px 0px -' + margen + ' 0px', threshold: .3 });
    document.querySelectorAll(sel).forEach(function (x) { o.observe(x); });
  }

  // Títulos: el haz compartido se activa con .pasa
  mirar('.tit', '22%', function (x) { x.classList.add('pasa'); });
  mirar('#que-hacemos .intro', '15%');
  mirar('#nos .intro', '12%');
  mirar('#que-hacemos .serv', '12%', function (x) {
    var n = innerWidth > 991 ? +x.style.getPropertyValue('--n') : 0;
    if (innerWidth <= 991) x.style.setProperty('--n', 0);
    icono(x, n);
  });

  // Para js/nosotros.js
  window.Reflejar = { mirar: mirar, simbolo: function () { return SIM[Math.random() * SIM.length | 0]; }, quieto: quieto };
})();

// Menú: marca la sección visible (aria-current) y cierra el menú desplegado al elegir
(function () {
  var L = [].slice.call(document.querySelectorAll('#mainNav .lk[href^="#"]'));
  if (!L.length || !('IntersectionObserver' in window)) return;
  var act = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      L.forEach(function (a) {
        if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  // El hero y el contacto no tienen link: al llegar a ellos no queda nada marcado
  document.querySelectorAll('#hero, #que-hacemos, #proyectos, #alianzas, #equipo, #contacto').forEach(function (x) { act.observe(x); });

  var menu = document.getElementById('navbarResponsive');
  document.querySelectorAll('#mainNav .nav-link[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (menu && menu.classList.contains('show') && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });
})();

// Menú con el celular acostado: al bajar más de 40px queda solo el botón; al tocarlo vuelve la
// barra con el menú abierto, que se cierra al elegir un link, al volver a tocar o al seguir bajando.
(function () {
  var nav = document.getElementById('mainNav');
  var menu = document.getElementById('navbarResponsive');
  if (!nav || !menu) return;
  var mq = window.matchMedia('(orientation: landscape) and (max-height: 500px) and (max-width: 991px)');
  var desde = null;
  function cerrar() { if (menu.classList.contains('show') && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(menu).hide(); }
  function revisar() {
    if (!mq.matches) { nav.classList.remove('corta'); return; }
    nav.classList.toggle('corta', window.scrollY > 40);
    if (desde !== null && Math.abs(window.scrollY - desde) > 30) cerrar();
  }
  menu.addEventListener('show.bs.collapse', function () { if (mq.matches) { nav.classList.add('abierto'); desde = window.scrollY; } });
  menu.addEventListener('hidden.bs.collapse', function () { nav.classList.remove('abierto'); desde = null; });
  window.addEventListener('scroll', revisar, { passive: true });
  if (mq.addEventListener) mq.addEventListener('change', revisar); else mq.addListener(revisar);
  revisar();
})();
