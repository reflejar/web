// institucional.html: "cambiar" que cambia, verbos que se encienden y números de los valores
// (portado de demo-nosotros-v7.html, mismos tiempos). Usa mirar() y los símbolos de js/secciones.js.
// Nada queda en bucle: "cambiar" da cuatro vueltas al cargar y los verbos se encienden al llegar;
// los dos se repiten al pasar el mouse. Al regresar (ver mirar() en js/secciones.js), los números
// de los valores y los verbos repiten su versión corta; "cambiar" y las líneas de la misión no.
// Sin JavaScript el texto ya está completo y quieto.
(function () {
  var R = window.Reflejar, D = document;
  if (!R) { D.querySelectorAll('#nos .mis li, #nos .vals li').forEach(function (x) { x.classList.add('ver'); }); return; }
  var q = R.quieto, az = R.simbolo;

  R.mirar('#nos .mis li', '8%', null, 90);
  // Números de los valores: símbolos que se convierten en el número (k vueltas)
  function numero(x, k, luego) {
    var m = x.querySelector('.num');
    luego(function v() {
      if (k--) { m.classList.add('S'); m.textContent = az(); luego(v, 95); }
      else { m.classList.remove('S'); m.textContent = m.dataset.n; }
    }, 60);
    return function () { m.classList.remove('S'); m.textContent = m.dataset.n; };
  }
  R.mirar('#nos .vals li', '8%', function (x) { if (!q) numero(x, 4, setTimeout); }, 90, function (x, s, r) {
    return numero(x, 2, r.luego);
  });

  // Verbos: la luz los recorre una sola vez, letra por letra
  function encender(b, on) {
    var t = b.dataset.v;
    (b._t || []).forEach(clearTimeout); b._t = [];
    if (!on) { b.textContent = t; b.style.width = b.style.transform = ''; return; }
    // El verbo encendido no puede ocupar más que el apagado: así nada se corre ni baja de renglón
    var w0 = b.getBoundingClientRect().width;
    b.innerHTML = t.split('').map(function () { return '<span class="t"></span>'; }).join('');
    [].forEach.call(b.children, function (s, i) { s.textContent = t[i]; });
    var w1 = b.scrollWidth;
    b.style.width = w0 + 'px';
    b.style.transform = w1 > w0 ? 'scaleX(' + (w0 / w1) + ')' : '';
    [].forEach.call(b.children, function (s, i) {
      var c = t[i]; s.className = '';
      if (c === ',') return;
      b._t.push(
        setTimeout(function () { s.className = 's'; s.textContent = az(); }, i * 26),
        setTimeout(function () { s.className = 't'; s.textContent = c; }, i * 26 + 85)
      );
    });
  }

  // "cambiar": cuatro vueltas de tipografía y queda en Titillium
  var cam = D.querySelector('#apertura .cam'), CT = 'cambiar', ocupado = false;
  function cambiar() {
    if (q || ocupado) return;
    ocupado = true;
    if (cam.children.length === 0) {
      cam.textContent = '';
      CT.split('').forEach(function (c) { var s = D.createElement('span'); s.className = 'T'; s.textContent = c.toUpperCase(); cam.appendChild(s); });
    }
    var P = ['IIIIIII', 'TTTBBBB', 'RIBTIRT', 'TTTTTTT'];
    P.forEach(function (p, v) {
      [].forEach.call(cam.children, function (s, i) {
        setTimeout(function () {
          if (s.className === p[i] && v < 3) return;
          var w = s.getBoundingClientRect().width;
          s.className = 'S'; s.style.width = w + 'px'; s.textContent = az();
          setTimeout(function () { s.textContent = az(); }, 85);
          setTimeout(function () { s.style.width = ''; s.className = p[i]; s.textContent = p[i] === 'T' ? CT[i].toUpperCase() : CT[i]; }, 170);
        }, v * 980 + i * 55);
      });
    });
    setTimeout(function () { ocupado = false; }, 4200);
  }

  var vs = [].slice.call(D.querySelectorAll('#nos .vb'));
  // Todas las fuentes que se usan en las variantes, cargadas antes de empezar
  var F = ['400 1em Lora', 'italic 500 1em Lora', '700 1em Lora', '900 1em "Titillium Web"'];
  Promise.all(F.map(function (f) { return D.fonts.load(f); })).then(function () {
    if (q) return;
    setTimeout(cambiar, 900);
    cam.addEventListener('pointerenter', cambiar);
    // Verbos: la luz los recorre al llegar; al regresar, la misma pasada más corta (60 %)
    function pasada(paso, luego) {
      vs.forEach(function (b, i) {
        luego(function () { encender(b, true); }, 400 * paso + i * 480 * paso);
        luego(function () { encender(b, false); }, 400 * paso + i * 480 * paso + 620 * paso);
      });
      return function () { vs.forEach(function (b) { encender(b, false); }); };
    }
    R.mirar('#nos .verbos', '15%', function () { pasada(1, setTimeout); }, 0, function (x, s, r) {
      return pasada(.6, r.luego);
    }, .5);
    vs.forEach(function (b) {
      b.parentNode.addEventListener('pointerenter', function () { encender(b, true); });
      b.parentNode.addEventListener('pointerleave', function () { encender(b, false); });
    });
  });
})();
