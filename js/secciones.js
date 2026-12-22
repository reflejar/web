// Secciones: entradas de títulos y de "Qué hacemos" (portado de demo-etapa2-final.html, mismos tiempos).
// La primera vez que se baja, cada entrada ocurre como siempre. Cuando un elemento sale POR COMPLETO
// de la pantalla queda listo para una versión corta "de regreso" (.regreso), que solo repite la luz
// o los símbolos sobre el contenido ya visible: .ver nunca se saca. No se repite antes de 1,2 s ni
// con lo que pasa de largo (tiene que quedar en pantalla 120 ms). Con movimiento reducido no se
// repite nada. Sin JavaScript el contenido ya está visible: estas clases solo animan.
(function () {
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches,
      SIM = '*#&/+=?%{}[]';
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.tit, #que-hacemos .intro, #nos .intro, #que-hacemos .serv').forEach(function (x) { x.classList.add('ver', 'pasa'); });
    return;
  }
  function simbolo() { return SIM[Math.random() * SIM.length | 0]; }

  // Dirección del scroll: .sube invierte el sentido de la luz al volver
  var yAnt = scrollY, sube = false, tMovio = 0;
  addEventListener('scroll', function () { var y = scrollY; if (y !== yAnt) { sube = y < yAnt; yAnt = y; tMovio = performance.now(); } }, { passive: true });

  // Un elemento que salió por completo de la pantalla queda listo para el regreso
  function limpiar(r) {
    clearTimeout(r.espera);
    r.timers.forEach(clearTimeout); r.timers = [];
    if (r.fin) { r.fin(); r.fin = null; }
    if (r.x.classList.contains('regreso')) r.x.classList.replace('regreso', 'volvio');
    r.x.classList.remove('sube');
  }
  var fuera = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var r = e.target._r;
      if (!e.isIntersecting && r && r.vio) { r.listo = true; limpiar(r); }
    });
  }, { threshold: 0 });

  function regresar(r) {
    var ahora = performance.now();
    if (!r.listo || ahora - r.ult < 1200) return;
    // soloSube: solo si se viene subiendo (un deslizamiento horizontal o un filtro no cuentan)
    if (r.soloSube && (!sube || ahora - tMovio > 500)) return;
    if (r.puede && !r.puede(r.x)) return;
    r.listo = false; r.ult = ahora;
    limpiar(r);
    var x = r.x;
    x.classList.remove('volvio');
    x.classList.toggle('sube', sube);
    void x.offsetWidth;
    x.classList.add('regreso');
    // r.luego(fn, ms): un timer que se limpia si el elemento sale o el regreso se repite
    r.fin = r.vuelta(x, sube, r) || null;
    r.timers.push(setTimeout(function () { x.classList.replace('regreso', 'volvio'); x.classList.remove('sube'); }, 800));
  }

  // escalon (opcional): demora entre los que entran juntos, en ms
  // vuelta (opcional): versión corta al regresar; puede devolver una función que la deja quieta
  // umbral (opcional): fracción visible para contar como adentro (.3 si no se da)
  // extra (opcional): { soloSube: true, puede: función que puede frenar el regreso }
  function mirar(sel, margen, f, escalon, vuelta, umbral, extra) {
    var o = new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (e) {
        var x = e.target, r = x._r;
        if (!e.isIntersecting) { r.dentro = false; clearTimeout(r.espera); return; }
        r.dentro = true;
        if (!r.vio) {
          r.vio = true; r.ult = performance.now();
          var ms = quieto ? 0 : (escalon || 0) * k++;
          var ya = function () { x.classList.add('ver'); if (f) f(x); };
          if (ms) setTimeout(ya, ms); else ya();
          return;
        }
        if (!r.vuelta || quieto || !r.listo) return;
        clearTimeout(r.espera);
        r.espera = setTimeout(function () { if (r.dentro) regresar(r); }, 120);
      });
    }, { rootMargin: '0px 0px -' + margen + ' 0px', threshold: umbral == null ? .3 : umbral });
    document.querySelectorAll(sel).forEach(function (x) {
      var r = x._r = { x: x, vio: false, listo: false, dentro: false, ult: 0, timers: [], vuelta: vuelta,
                       soloSube: extra && extra.soloSube, puede: extra && extra.puede };
      r.luego = function (fn, ms) { r.timers.push(setTimeout(fn, ms)); };
      o.observe(x);
      if (vuelta && !quieto) fuera.observe(x);
    });
  }

  // Símbolos que se convierten en el ícono, como las letras del hero (k vueltas)
  function icono(el, i, k, luego) {
    if (quieto) return;
    var c = el.querySelector('.ico'), m = c.querySelector('.sim');
    (luego || setTimeout)(function v() {
      if (k--) { c.classList.add('S'); m.textContent = simbolo(); (luego || setTimeout)(v, 95); }
      else c.classList.remove('S');
    }, i);
  }

  // Títulos: el haz compartido se activa con .pasa; al regresar lo repite .regreso (CSS)
  function nada() {}
  mirar('.tit', '22%', function (x) { x.classList.add('pasa'); }, 0, nada);
  // Resaltados: la luz vuelve a marcar la frase (CSS, con --mw = ancho de cada resaltado)
  function marcas(x) { x.querySelectorAll('mark').forEach(function (m) { m.style.setProperty('--mw', m.offsetWidth + 'px'); }); }
  mirar('#que-hacemos .intro', '15%', null, 0, marcas);
  mirar('#nos .intro', '12%', null, 0, marcas);
  mirar('#que-hacemos .serv', '12%', function (x) {
    var n = innerWidth > 991 ? +x.style.getPropertyValue('--n') : 0;
    if (innerWidth <= 991) x.style.setProperty('--n', 0);
    icono(x, n * 110 + 80, 5);
  }, 0, function (x, s, r) {
    icono(x, 0, 3, r.luego);
    return function () { x.querySelector('.ico').classList.remove('S'); };
  });

  // Destello al subir en los nombres de Proyectos y de Equipo: una copia del nombre (oculta para
  // lectores de pantalla) en #232323 sobre #CFFF92, que una franja recorre de derecha a izquierda.
  // En una misma fila, 90 ms entre uno y otro, empezando por el de la derecha.
  var NOMBRES = '#proyectos .pie b, #equipo .card-title';
  document.querySelectorAll(NOMBRES).forEach(function (n) {
    var d = document.createElement('span');
    d.className = 'dest'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = n.innerHTML;
    n.appendChild(d);
  });
  function libre(n) { // sin mouse ni foco encima, tarjeta cerrada y no escondida por un filtro
    var c = n.closest('.item, .card');
    if (!c || c.matches(':hover') || c.contains(document.activeElement)) return false;
    if (c.classList.contains('abierta')) return false;
    if (c.classList.contains('item') && document.getElementById('proyectos').classList.contains('filtrando') && !c.classList.contains('si')) return false;
    return true;
  }
  mirar(NOMBRES, '5%', null, 0, function (n) {
    var a = n.getBoundingClientRect(), k = 0;
    document.querySelectorAll(NOMBRES).forEach(function (o) {
      var b = o.getBoundingClientRect();
      if (o !== n && Math.abs(b.top - a.top) < 24 && b.left > a.left && b.bottom > 0 && b.top < innerHeight && libre(o)) k++;
    });
    n.style.setProperty('--d', k * 90 + 'ms');
  }, 1, { soloSube: true, puede: libre });


  window.Reflejar = { mirar: mirar, simbolo: simbolo, quieto: quieto };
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
  document.querySelectorAll('#inicio, #que-hacemos, #proyectos, #alianzas, #equipo, #contacto').forEach(function (x) { act.observe(x); });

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
