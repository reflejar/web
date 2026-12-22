// institucional.html: "cambiar" que cambia, verbos que se encienden y números de los valores
// (portado de demo-nosotros-v7.html, mismos tiempos). Usa mirar() y los símbolos de js/secciones.js.
// Nada queda en bucle: "cambiar" da cuatro vueltas al cargar y los verbos se encienden una vez;
// los dos se repiten al pasar el mouse. Sin JavaScript el texto ya está completo y quieto.
(function () {
  var R = window.Reflejar, D = document;
  if (!R) { D.querySelectorAll('#nos .mis li, #nos .vals li').forEach(function (x) { x.classList.add('ver'); }); return; }
  var q = R.quieto, az = R.simbolo;

  R.mirar('#nos .mis li', '8%', null, 90);
  R.mirar('#nos .vals li', '8%', function (x) {
    if (q) return;
    var m = x.querySelector('.num'), k = 4;
    setTimeout(function v() {
      if (k--) { m.classList.add('S'); m.textContent = az(); setTimeout(v, 95); }
      else { m.classList.remove('S'); m.textContent = m.dataset.n; }
    }, 60);
  }, 90);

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
    var o = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      o.disconnect();
      vs.forEach(function (b, i) {
        setTimeout(function () { encender(b, true); }, 400 + i * 480);
        setTimeout(function () { encender(b, false); }, 400 + i * 480 + 620);
      });
    }, { rootMargin: '0px 0px -15% 0px', threshold: .5 });
    o.observe(D.querySelector('#nos .verbos'));
    vs.forEach(function (b) {
      b.parentNode.addEventListener('pointerenter', function () { encender(b, true); });
      b.parentNode.addEventListener('pointerleave', function () { encender(b, false); });
    });
  });
})();
