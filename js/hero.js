// Hero: letras vivas y el isotipo que manda (la luz llega primero). Portado tal cual de demo-hero-reflejar-v8.html.
(function () {
  // ---------- Lo que se puede ajustar ----------
  var FRENO = 10;           // al final, las letras cambian 10 veces mas espaciado que al principio
  var FRENADA = 45000;      // ms que tarda en llegar a ese paso suave
  var PAUSA = 2100;         // ms que descansa cada composicion
  var RETOQUE = 700;        // ms entre correcciones sueltas durante el descanso
  var RETOQUE_CHICO = 800;  // idem, para "contexto"
  var SIMBOLO = 85;         // ms que dura cada simbolo (constante: no se frena)
  var SIMBOLOS = '*#&/+=?%{}[]';
  // Una letra de estilo por caracter. R regular, I italica, B bold, C bold italica,
  // T Titillium Black (siempre mayuscula), ? al azar.
  var COMPOSICIONES = [           // 8 armadas y 2 al azar
    {l1: 'TTTTTTTTTTTTTT', l2: 'IIIIIIIII', ctx: 'RRRRRRRRR'},
    {l1: 'TTTTTTTIIIIIII', l2: 'RRRRTTTTT', ctx: 'IIIIIIIIR'},
    {l1: 'IIIIIIIIIIIIII', l2: 'TTTTTTTTT', ctx: 'RRRTTTTTR'},
    {l1: 'RRRRRTTTTTTTTT', l2: 'TTTTIIIII', ctx: 'TTTTTTTTR'},
    {l1: '??????????????', l2: '?????????', ctx: 'IIIIIIIIR'},
    {l1: 'TTTTIIIIIITTTT', l2: 'IIIIRRRRR', ctx: 'TTTIIIIIR'},
    {l1: 'BBBBBBBIIIIIII', l2: 'TTTTTTTTT', ctx: 'BBBBBBBBR'},
    {l1: 'IIIIIIITTTTTTT', l2: 'BBBBIIIII', ctx: 'IIITTTTTR'},
    {l1: 'TTTTTTTTTTRRRR', l2: 'IIIITTTTT', ctx: 'RRRRRRRRR'},
    {l1: '??????????????', l2: '?????????', ctx: 'TTTTTTTTR'}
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

  // ---------- El isotipo manda: primero la luz, despues la letra ----------
  // Se enciende el punto, el haz recorre el rayo y, al llegar a la punta, cambia el texto.
  // Cambio de composicion: salen los cinco. Correccion suelta: sale uno.
  var LLEGA = 430;          // ms desde que se enciende el punto hasta que la luz toca la punta
  var hazes = [].slice.call(hero.querySelectorAll('.iso-haz')), foco = hero.querySelector('.iso-foco'), sombra = hero.querySelector('.iso-sombra');
  var ocupado = [0, 0, 0, 0, 0], focoHasta = 0;
  function encender(lista, golpe) {
    var ahora = performance.now();
    lista = lista.filter(function (n) { return hazes[n] && ahora >= ocupado[n]; });
    if (!lista.length) return;
    if (ahora >= focoHasta) {
      focoHasta = ahora + 420;
      foco.animate([{opacity: 1, transform: 'scale(0)', easing: 'cubic-bezier(.16,1,.3,1)'}, {opacity: 1, transform: 'scale(1)', offset: .5}, {opacity: 1, transform: 'scale(1)'}], 460);
      sombra.animate([{opacity: 1, transform: 'scale(0)'}, {opacity: 1, transform: 'scale(0)', offset: .35, easing: 'cubic-bezier(.6,0,.15,1)'}, {opacity: 1, transform: 'scale(1)'}], 460);
    }
    lista.forEach(function (n) {
      var g = hazes[n], luz = g.querySelector('.iso-luz'), a = getComputedStyle(g).getPropertyValue('--a').trim();
      ocupado[n] = ahora + 820;
      function t(x) { return 'rotate(' + a + ') scale(' + x + ',1) rotate(calc(' + a + ' * -1))'; }
      // Un bloque de luz a todo el ancho y dos ecos mas finos que lo siguen
      luz.style.strokeDasharray = '.03 .04 .065 .045 .3 3';
      luz.animate([{opacity: 1, strokeDashoffset: .48}, {opacity: 1, strokeDashoffset: -1}], {duration: 640, delay: 110, easing: 'cubic-bezier(.4,0,.3,1)'});
      g.animate([{transform: t(1)}, {transform: t(1), offset: .36, easing: 'cubic-bezier(.16,1,.3,1)'}, {transform: t(golpe), offset: .62, easing: 'cubic-bezier(.5,0,.2,1)'}, {transform: t(1)}], 1000);
    });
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
    var conLuz = !!el.closest('h1');
    function pedir(n, e, veces) {               // correccion suelta: un rayo, y al llegar cambia la letra
      if (!conLuz) { corregir(n, e, veces); return; }
      if (ls[n].c !== ' ') encender([Math.min(4, Math.floor(n / ls.length * 5))], 1.1);
      luego(function () { corregir(n, e, veces); }, LLEGA);
    }
    function componer(patron, rafaga) {
      var reparto = 420 + 1700 * avance();      // al principio, en rafaga; al final, de a una
      ls.forEach(function (l, n) {
        var e = patron[n] === '?' ? azar('RIBCT') : patron[n];
        if (e !== l.e) programar(function () { (rafaga ? corregir : pedir)(n, e, 1 + Math.floor(Math.random() * 3)); }, n * 28 * (1 - avance()) + Math.random() * reparto);
      });
    }
    function retocar(estilos) {
      var n; do { n = Math.floor(Math.random() * ls.length); } while (/[ .]/.test(ls[n].c));
      var e; do { e = azar(estilos); } while (e === ls[n].e);
      pedir(n, e, 2);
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
    if (avance() < .5) {                          // al principio: los cinco rayos y cambia todo
      encender([0, 1, 2, 3, 4], 1.12);
      luego(function () { piezas.l1.componer(c.l1, true); piezas.l2.componer(c.l2, true); }, LLEGA);
    } else { piezas.l1.componer(c.l1); piezas.l2.componer(c.l2); }   // despues: de a una letra, cada una con su rayo
    programar(function () { piezas.ctx.componer(c.ctx); }, 650);
    var fin = 900 + PAUSA, t, k;
    for (t = 1500, k = 0; t < fin - 300; t += RETOQUE, k++) suelto(k % 3 === 1 ? 'l2' : 'l1', 'RIBCT', t);
    for (t = 1500; t < fin - 100; t += RETOQUE_CHICO) suelto('ctx', 'RIBCT', t);
    programar(function () { ciclo((n + 1) % COMPOSICIONES.length); }, 900 + PAUSA);
  }
  function actualizar() {
    parar();
    for (var k in piezas) piezas[k].fijar();
    if (!pausado && !quieto.matches && !document.hidden) luego(function () { inicio = performance.now(); ciclo(1); }, 2300);
  }
  Promise.all(Object.keys(FUENTES).map(function (e) { return document.fonts.load(FUENTES[e]); })).then(function () {
    hero.querySelectorAll('.vivo').forEach(function (el) { piezas[el.dataset.id] = crear(el); });
    boton.hidden = false;
    boton.onclick = function () { pausado = !pausado; boton.classList.toggle('en-pausa', pausado); boton.setAttribute('aria-label', pausado ? 'Reanudar animación' : 'Pausar animación'); actualizar(); };
    document.addEventListener('visibilitychange', actualizar);
    quieto.addEventListener('change', actualizar);
    actualizar();
  });
})();
