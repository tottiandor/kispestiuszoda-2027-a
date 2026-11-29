/* Kispesti Uszoda, 2027-es weboldal, "A" (Sportklub) irány
   Három apróság, ami a bemutatón életre kelti az oldalt:
   1. a főmenü nyitása és zárása,
   2. a "Most nyitva" jelző a tényleges nyitvatartásból,
   3. a sávtáblában az aktuális idősáv kiemelése. */

(function () {
  'use strict';

  /* ---- 0. Belépő logóanimáció ------------------------------------------ */

  // A megjelenést és az eltűnést a CSS intézi, hogy JavaScript nélkül is
  // lefusson. Itt csak kivesszük az elemet, miután elhalványult.
  var intro = document.getElementById('intro-anim');
  if (intro) {
    setTimeout(function () {
      if (intro.parentNode) { intro.parentNode.removeChild(intro); }
    }, 2100);
  }

  /* ---- 1. Főmenü -------------------------------------------------------- */

  var menu = document.getElementById('fomenu');
  var nyitGomb = document.getElementById('menu-nyit');
  var zarGomb = document.getElementById('menu-zar');

  function menuNyit() {
    menu.hidden = false;
    document.body.classList.add('menu-open');
    nyitGomb.setAttribute('aria-expanded', 'true');
    zarGomb.focus();
  }

  function menuZar() {
    menu.hidden = true;
    document.body.classList.remove('menu-open');
    nyitGomb.setAttribute('aria-expanded', 'false');
    nyitGomb.focus();
  }

  if (menu && nyitGomb && zarGomb) {
    nyitGomb.addEventListener('click', menuNyit);
    zarGomb.addEventListener('click', menuZar);

    // a panelen kívülre kattintva is bezárul
    menu.addEventListener('click', function (e) {
      if (e.target === menu) { menuZar(); }
    });

    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { menuZar(); }
    });

    // horgonyra kattintva záruljon be, hogy látszódjon a cél
    Array.prototype.forEach.call(menu.querySelectorAll('a[href^="#"]'), function (a) {
      a.addEventListener('click', function () { menuZar(); });
    });
  }

  /* ---- 2. Nyitvatartás -------------------------------------------------- */

  // hétfőtől vasárnapig, nyitás és zárás órában
  var NYITVATARTAS = {
    1: [6, 21], 2: [6, 21], 3: [6, 21], 4: [6, 21], 5: [6, 21],
    6: [7, 19], 0: [7, 19]
  };

  function kettoJegy(n) { return (n < 10 ? '0' : '') + n; }

  function nyitvatartasKiir() {
    var jelzo = document.getElementById('nyitvatartas-jelzo');
    if (!jelzo) { return; }

    var cimke = jelzo.querySelector('.status__label');
    var reszlet = jelzo.querySelector('.status__detail');
    var most = new Date();
    var nap = most.getDay();
    var perc = most.getHours() * 60 + most.getMinutes();
    var ma = NYITVATARTAS[nap];
    var holnap = NYITVATARTAS[(nap + 1) % 7];

    if (perc >= ma[0] * 60 && perc < ma[1] * 60) {
      jelzo.classList.remove('is-closed');
      cimke.textContent = 'Most nyitva';
      reszlet.textContent = 'ma ' + kettoJegy(ma[1]) + ':00-ig';
    } else if (perc < ma[0] * 60) {
      jelzo.classList.add('is-closed');
      cimke.textContent = 'Most zárva';
      reszlet.textContent = 'ma ' + kettoJegy(ma[0]) + ':00-tól nyitunk';
    } else {
      jelzo.classList.add('is-closed');
      cimke.textContent = 'Most zárva';
      reszlet.textContent = 'holnap ' + kettoJegy(holnap[0]) + ':00-tól nyitunk';
    }

    jelzo.hidden = false;
  }

  nyitvatartasKiir();

  /* ---- 3. Aktuális idősáv a sávtáblában --------------------------------- */

  function aktualisSavKiemelese() {
    var tabla = document.getElementById('savtabla');
    if (!tabla) { return; }

    var fejek = tabla.querySelectorAll('thead th[data-ora]');
    var ora = new Date().getHours();
    var oszlop = -1;

    for (var i = 0; i < fejek.length; i++) {
      var kezdet = parseInt(fejek[i].getAttribute('data-ora'), 10);
      if (ora >= kezdet && ora < kezdet + 2) { oszlop = i; break; }
    }

    // a rajzon a 10:00-as oszlop a kiemelt, nyitvatartáson kívül ezt hagyjuk
    if (oszlop === -1) { oszlop = 2; }

    Array.prototype.forEach.call(tabla.querySelectorAll('tbody tr'), function (sor) {
      var cellak = sor.querySelectorAll('td');
      if (cellak[oszlop]) { cellak[oszlop].classList.add('is-now'); }
    });
  }

  aktualisSavKiemelese();
})();
