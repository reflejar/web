// Proyectos y productos: filtro por eje, descripciones, entradas y señal de deslizamiento.
// Portado de demo-proyectos-final-v4.html (mismos tiempos y curvas). El contenido está en el HTML.
(function () {
  var sec = document.getElementById('proyectos');
  if (!sec) return;
  var quieto = matchMedia('(prefers-reduced-motion: reduce)'),
      celular = matchMedia('(max-width: 767.98px)'),
      tactil = matchMedia('(hover: none)');
  var EJES = [].map.call(sec.querySelectorAll('.eje[data-k]'), function (b) { return b.getAttribute('aria-label'); });
  var items = [].slice.call(sec.querySelectorAll('.item[data-e]')),
      total = items.length;

  // ---- Descripciones: el botón abre la tarjeta; el link va aparte, en el panel
  function cerrarTodas(salvo) {
    items.forEach(function (o) {
      if (o !== salvo && o.classList.contains('abierta')) {
        o.classList.remove('abierta');
        o.querySelector('.abrir').setAttribute('aria-expanded', 'false');
      }
    });
  }
  items.forEach(function (x) {
    var b = x.querySelector('.abrir'), panel = x.querySelector('.panel');
    function abrir() {
      var v = !x.classList.contains('abierta');
      cerrarTodas(x);
      x.classList.toggle('abierta', v);
      b.setAttribute('aria-expanded', v);
    }
    // Con mouse se abre por hover (como la demo); el clic solo cuenta en táctil o con teclado (detail 0)
    b.addEventListener('click', function (ev) { if (ev.detail === 0 || tactil.matches) abrir(); });
    // Tocar el panel (fuera del link) lo vuelve a cerrar en pantallas táctiles
    panel.addEventListener('click', function (ev) { if (!ev.target.closest('a') && tactil.matches) abrir(); });
    x.querySelector('.pie').addEventListener('click', function () { if (celular.matches) abrir(); });
    x.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && x.classList.contains('abierta')) { abrir(); b.focus(); }
    });
  });

  // ---- Filtro
  var ul = sec.querySelector('.filtro ul'), cuenta = sec.querySelector('.cuenta'),
      bs = [].slice.call(ul.querySelectorAll('.eje[data-k]')), todos = ul.querySelector('.todos .eje'),
      activo = null, timers = [], SIM = '*#&/+?[]';
  bs.forEach(function (b, k) { b.addEventListener('click', function () { elegir(activo === k ? null : k); }); });
  todos.addEventListener('click', function () { if (activo !== null) elegir(null); });

  function escribir(b, n) { // la palabra se corrige letra por letra, como el título del hero
    var s = b.firstChild;
    if (quieto.matches) { b.setAttribute('aria-pressed', true); return; }
    s.textContent = '';
    var ls = n.split('').map(function (ch) { var o = document.createElement('span'); o.textContent = ch; s.appendChild(o); return o; });
    ls.forEach(function (o, i) {
      if (n[i] === ' ') return;
      timers.push(setTimeout(function () { o.className = 's'; o.textContent = SIM[Math.random() * SIM.length | 0]; }, i * 18),
                  setTimeout(function () { o.className = 't'; o.textContent = n[i]; }, i * 18 + 85));
    });
    timers.push(setTimeout(function () { s.textContent = n; b.setAttribute('aria-pressed', true); }, n.length * 18 + 90));
  }

  function elegir(k) {
    timers.forEach(clearTimeout); timers = []; activo = k;
    bs.forEach(function (b, i) { b.setAttribute('aria-pressed', false); b.firstChild.textContent = EJES[i]; });
    todos.setAttribute('aria-pressed', k === null);
    sec.classList.toggle('filtrando', k !== null);
    var si = 0;
    items.forEach(function (x) {
      var v = k !== null && x.dataset.e.split(' ').indexOf('' + k) > -1, t = x.querySelector('.tarjeta');
      x.classList.toggle('si', v); t.classList.remove('pasa');
      x.querySelectorAll('u').forEach(function (u) { u.classList.toggle('on', +u.dataset.k === k); });
      if (v) {
        void t.offsetWidth; t.querySelector('.haz').style.setProperty('--t', 150 + si * 90 + 'ms'); t.classList.add('pasa');
        var q = x.querySelector('.pie'); q.classList.remove('pasa'); void q.offsetWidth;
        q.querySelector('.haz').style.setProperty('--t', 100 + si * 110 + 'ms'); q.classList.add('pasa');
        si++;
      }
    });
    sec.querySelectorAll('.grupo').forEach(function (g) { g.classList.toggle('vacio', k !== null && !g.querySelector('.si')); });
    var suave = quieto.matches ? 'auto' : 'smooth';
    if (k === null && celular.matches) ul.scrollTo({ left: 0, behavior: suave });
    if (k !== null) escribir(bs[k], EJES[k]);
    if (k !== null && celular.matches) {
      ul.scrollTo({ left: bs[k].parentNode.offsetLeft - ul.offsetLeft - 60, behavior: suave });
      filas.forEach(function (g) { g.scrollTo({ left: 0, behavior: suave }); });
    }
    cuenta.textContent = k === null ? '' : si + (si === 1 ? ' resultado' : ' resultados') + ' de ' + total;
    seguirAvance(600);
  }

  // ---- Celular: con Tab, la tarjeta que recibe el foco se desliza hasta quedar visible
  var filas = [].slice.call(sec.querySelectorAll('.grilla'));
  filas.forEach(function (g) {
    g.addEventListener('focusin', function (ev) {
      if (!celular.matches) return;
      var x = ev.target.closest('.item'); if (!x) return;
      var a = x.offsetLeft - g.offsetLeft - 16, izq = g.scrollLeft, der = izq + g.clientWidth - 32;
      if (a < izq || a + x.offsetWidth > der) g.scrollTo({ left: a, behavior: quieto.matches ? 'auto' : 'smooth' });
    });
  });

  // ---- Señal de deslizamiento: el tramo mide lo que se ve de la fila y avanza con lo deslizado
  function avance(g) {
    var barra = g.parentNode.querySelector('.avance');
    if (!barra) return;
    var sw = g.scrollWidth, cw = g.clientWidth, hace = celular.matches && sw > cw + 1;
    barra.classList.toggle('activa', hace);
    if (!hace) return;
    var w = barra.clientWidth, f = cw / sw, max = sw - cw,
        x = max > 0 ? Math.min(1, Math.max(0, g.scrollLeft / max)) * w * (1 - f) : 0;
    var s = barra.firstChild;
    s.style.setProperty('--f', f.toFixed(4));
    s.style.setProperty('--x', x.toFixed(2) + 'px');
  }
  function todasLasBarras() { filas.forEach(avance); }
  var hasta = 0;
  function seguirAvance(ms) { // durante la transición del filtro el ancho de la fila cambia
    var corre = hasta > performance.now();
    hasta = Math.max(hasta, performance.now() + ms);
    if (corre) return;
    (function paso() { todasLasBarras(); if (performance.now() < hasta) requestAnimationFrame(paso); })();
  }
  filas.forEach(function (g) {
    g.addEventListener('scroll', function () { avance(g); }, { passive: true });
  });
  addEventListener('resize', todasLasBarras);
  addEventListener('orientationchange', function () { seguirAvance(600); });
  if (celular.addEventListener) celular.addEventListener('change', todasLasBarras);
  addEventListener('load', todasLasBarras);
  todasLasBarras();

  // ---- Entradas, una sola vez
  var h = sec.querySelector('h2');
  if (!('IntersectionObserver' in window)) {
    h.classList.add('ver'); items.concat(sec.querySelector('.item.fija')).forEach(function (x) { x.classList.add('ver'); });
    return;
  }
  new IntersectionObserver(function (es, o) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ver'); if (e.target === h) h.classList.add('pasa'); o.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -45% 0px', threshold: 1 }).observe(h);
  var io = new IntersectionObserver(function (es, o) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ver'); o.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px', threshold: .12 });
  sec.querySelectorAll('.item').forEach(function (x) { io.observe(x); });
})();
