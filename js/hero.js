// Hero: letras vivas con frenada gradual. Portado tal cual de demo-hero-reflejar-v5.html.
(function () {
  // ---------- Lo que se puede ajustar ----------
  var FRENO = 10;           // al final, las letras cambian 10 veces mas espaciado que al principio
  var FRENADA = 45000;      // ms que tarda en llegar a ese paso suave
  var PAUSA = 2100;         // ms que descansa cada composicion
  var RETOQUE = 520;        // ms entre correcciones sueltas durante el descanso
  var RETOQUE_CHICO = 800;  // idem, para "contexto"
  var SIMBOLO = 85;         // ms que dura cada simbolo (constante: no se frena)
  var SIMBOLOS = '*#&/+=?%{}[]';
  // Una letra de estilo por caracter. R regular, I italica, B bold, C bold italica,
  // T Titillium Black (siempre mayuscula), ? al azar.
  var COMPOSICIONES = [
    {l1: 'TTTTTTTTTTTTTT', l2: 'IIIIIIIII', ctx: 'RRRRRRRRR'},
    {l1: 'TTTTTTTIIIIIII', l2: 'RRRRTTTTT', ctx: 'IIIIIIIIR'},
    {l1: '??????????????', l2: '?????????', ctx: 'RRRTTTTTR'},
    {l1: 'IIIIIIIIIIIIII', l2: 'TTTTTTTTT', ctx: 'TTTTTTTTR'},
    {l1: 'BBBBRRRRTTTTTT', l2: 'TTTTCCCCC', ctx: 'BBBIIIIIR'},
    {l1: '??????????????', l2: '?????????', ctx: 'CCCCCCCCR'}
  ];
  var TEXTOS = {l1: 'Materializamos', l2: 'tus ideas', ctx: 'contexto.'};
  // ---------------------------------------------
  var FUENTES = {R: '400 100px Lora', I: 'italic 500 100px Lora', B: '700 100px Lora', C: 'italic 700 100px Lora', T: '900 100px "Titillium Web"'};
  var hero = document.getElementById('hero'), boton = document.getElementById('pausa');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)');
  var pausado = false, inicio = 0, relojes = [], piezas = {}, pincel = document.createElement('canvas').getContext('2d'), cache = {};

  function azar(t) { return t[Math.floor(Math.random() * t.length)]; }
  function luego(f, ms) {                        // tiempo real: simbolos
    var id = setTimeout(function () { relojes.splice(relojes.indexOf(id), 1); f(); }, ms); relojes.push(id);
  }
  // Tiempo que se estira: cuando cambia cada letra. Se frena de forma continua, sin escalones.
  var LN = Math.log(FRENO), TOPE = FRENADA / LN * (1 - 1 / FRENO);
  function avance() { return Math.min(1, (performance.now() - inicio) / FRENADA); }   // 0 al empezar, 1 en el paso suave
  function estirado(t) { return t < FRENADA ? FRENADA / LN * (1 - Math.exp(-LN * t / FRENADA)) : TOPE + (t - FRENADA) / FRENO; }
  function real(v) { return v < TOPE ? -FRENADA / LN * Math.log(1 - v * LN / FRENADA) : FRENADA + (v - TOPE) * FRENO; }
  function programar(f, ms) { var t = performance.now() - inicio; luego(f, real(estirado(t) + ms) - t); }
  function medir(t, e) {
    var k = e + t; if (cache[k] === undefined) { pincel.font = FUENTES[e]; cache[k] = pincel.measureText(t).width / 100; } return cache[k];
  }

  function simbolo(ancho) {                       // solo los que entran en el lugar de la letra
    var ok = SIMBOLOS.split('').filter(function (c) { return medir(c, 'T') * .86 <= ancho; });
    return ok.length ? azar(ok) : '/';
  }

  function crear(el) {
    var id = el.dataset.id, base = el.firstElementChild.className, escala = el.closest('h1') ? 1.1 : 1;
    el.textContent = '';
    var ls = TEXTOS[id].split('').map(function (c) {
      var o = document.createElement('span'), g = document.createElement('span');
      o.className = 'l'; o.appendChild(g); el.appendChild(o);
      return {c: c, o: o, g: g, e: base, turno: 0};
    });
    function car(l) { return l.e === 'T' ? l.c.toUpperCase() : l.c; }
    function f(l) { return l.e === 'T' ? 1 : escala; }
    function pintar(l) { l.g.className = 'g ' + l.e; l.g.style.width = ''; l.g.textContent = car(l); }
    function ubicar() {                         // posiciones en em: aguantan cualquier tamano
      var x = 0;
      ls.forEach(function (l, n) {
        var s = ls[n + 1], a = medir(car(l), l.e) * f(l);
        if (s && s.e === l.e) a += (medir(car(l) + car(s), l.e) - medir(car(l), l.e) - medir(car(s), l.e)) * f(l);
        else if (s && s.c !== ' ' && l.c !== ' ' && s.c !== '.') a += /[IC]/.test(l.e) ? .05 : .015;
        l.a = a; l.o.style.transform = 'translateX(' + x.toFixed(4) + 'em)'; x += a;
      });
      return x;
    }
    // Simbolo(s) y despues la letra nueva
    function corregir(n, e, veces) {
      var l = ls[n], t = ++l.turno;
      if (l.c === ' ') { l.e = e; ubicar(); return; }
      (function vuelta(k) {
        if (t !== l.turno) return;
        if (k) {
          l.g.className = 'g S'; l.g.style.width = (l.a / .86).toFixed(3) + 'em'; l.g.textContent = simbolo(l.a);
          luego(function () { vuelta(k - 1); }, SIMBOLO); return;
        }
        l.e = e; pintar(l); ubicar();
        l.g.animate([{transform: 'translateY(.16em) scale(.9,.78)'}, {transform: 'none'}], {duration: 260, easing: 'cubic-bezier(.2,1.4,.4,1)'});
      })(veces);
    }
    function componer(patron) {
      var reparto = 420 + 1700 * avance();      // al principio, en rafaga; al final, de a una
      ls.forEach(function (l, n) {
        var e = patron[n] === '?' ? azar('RIBCT') : patron[n];
        if (e !== l.e) programar(function () { corregir(n, e, 1 + Math.floor(Math.random() * 3)); }, n * 28 * (1 - avance()) + Math.random() * reparto);
      });
    }
    function retocar(estilos) {
      var n; do { n = Math.floor(Math.random() * ls.length); } while (/[ .]/.test(ls[n].c));
      var e; do { e = azar(estilos); } while (e === ls[n].e);
      corregir(n, e, 2);
    }
    function fijar(patron) {
      ls.forEach(function (l, n) { l.turno++; l.e = patron ? patron[n] : base; pintar(l); }); ubicar();
    }
    fijar(); if (el.classList.contains('en-linea')) el.style.width = (Math.max.apply(0, 'RIBCT'.split('').map(function (e) { return medir(e === 'T' ? TEXTOS[id].toUpperCase() : TEXTOS[id], e); })) + .1).toFixed(3) + 'em';
    return {componer: componer, retocar: retocar, fijar: fijar};
  }

  function parar() { relojes.forEach(clearTimeout); relojes = []; }
  function suelto(id, estilos, t) { programar(function () { piezas[id].retocar(estilos); }, t); }
  function ciclo(n) {
    var c = COMPOSICIONES[n];
    piezas.l1.componer(c.l1); piezas.l2.componer(c.l2);
    programar(function () { piezas.ctx.componer(c.ctx); }, 500);
    var fin = 900 + PAUSA, t, k;
    for (t = 1100, k = 0; t < fin - 300; t += RETOQUE, k++) suelto(k % 3 === 1 ? 'l2' : 'l1', 'RIBCT', t);
    for (t = 1500; t < fin - 100; t += RETOQUE_CHICO) suelto('ctx', 'RIBCT', t);
    programar(function () { ciclo((n + 1) % COMPOSICIONES.length); }, 900 + PAUSA);
  }
  function actualizar() {
    parar();
    hero.classList.toggle('en-marcha', !pausado);   // la trama (CSS) corre solo con esta clase
    for (var k in piezas) piezas[k].fijar();
    if (!pausado && !quieto.matches && !document.hidden) luego(function () { inicio = performance.now(); ciclo(1); }, 1400);
  }
  Promise.all(Object.keys(FUENTES).map(function (e) { return document.fonts.load(FUENTES[e]); })).then(function () {
    hero.querySelectorAll('.vivo').forEach(function (el) { piezas[el.dataset.id] = crear(el); });
    boton.hidden = false;
    boton.onclick = function () { pausado = !pausado; boton.textContent = pausado ? 'Reanudar' : 'Pausar'; actualizar(); };
    document.addEventListener('visibilitychange', actualizar);
    quieto.addEventListener('change', actualizar);
    actualizar();
  });
})();
