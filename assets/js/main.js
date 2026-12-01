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
  var NYITVATARTAS_ALAP = {
    1: [6, 21], 2: [6, 21], 3: [6, 21], 4: [6, 21], 5: [6, 21],
    6: [7, 19], 0: [7, 19]
  };

  // A Tichy a hét minden napján 6-19, ezért a jelzőn data-hetkoznap és
  // data-hetvege attribútummal felírható más nyitvatartás.
  function oraPar(ertek) {
    if (!ertek) { return null; }
    var reszek = String(ertek).split('-');
    if (reszek.length !== 2) { return null; }
    var nyit = parseInt(reszek[0], 10);
    var zar = parseInt(reszek[1], 10);
    if (isNaN(nyit) || isNaN(zar)) { return null; }
    return [nyit, zar];
  }

  function nyitvatartas(jelzo) {
    var hetkoznap = oraPar(jelzo.getAttribute('data-hetkoznap'));
    var hetvege = oraPar(jelzo.getAttribute('data-hetvege'));
    if (!hetkoznap && !hetvege) { return NYITVATARTAS_ALAP; }
    hetkoznap = hetkoznap || NYITVATARTAS_ALAP[1];
    hetvege = hetvege || NYITVATARTAS_ALAP[6];
    return {
      1: hetkoznap, 2: hetkoznap, 3: hetkoznap, 4: hetkoznap, 5: hetkoznap,
      6: hetvege, 0: hetvege
    };
  }

  function kettoJegy(n) { return (n < 10 ? '0' : '') + n; }

  function nyitvatartasKiir() {
    var jelzo = document.getElementById('nyitvatartas-jelzo');
    if (!jelzo) { return; }

    var cimke = jelzo.querySelector('.status__label');
    var reszlet = jelzo.querySelector('.status__detail');
    var most = new Date();
    var nap = most.getDay();
    var perc = most.getHours() * 60 + most.getMinutes();
    var rend = nyitvatartas(jelzo);
    var ma = rend[nap];
    var holnap = rend[(nap + 1) % 7];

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

  function aktualisSavKiemelese(id) {
    var tabla = document.getElementById(id);
    if (!tabla) { return; }

    var fejek = tabla.querySelectorAll('thead th[data-ora]');
    if (fejek.length < 2) { return; }

    // az uszodában kétórás sávok vannak, a Tichyn egyórás időpontok
    var lepes = parseInt(fejek[1].getAttribute('data-ora'), 10)
              - parseInt(fejek[0].getAttribute('data-ora'), 10);
    if (!(lepes > 0)) { lepes = 1; }

    var ora = new Date().getHours();
    var oszlop = -1;

    for (var i = 0; i < fejek.length; i++) {
      var kezdet = parseInt(fejek[i].getAttribute('data-ora'), 10);
      if (ora >= kezdet && ora < kezdet + lepes) { oszlop = i; break; }
    }

    // a rajzon a 10:00-as oszlop a kiemelt, nyitvatartáson kívül ezt hagyjuk
    if (oszlop === -1) { oszlop = 2; }

    Array.prototype.forEach.call(tabla.querySelectorAll('tbody tr'), function (sor) {
      var cellak = sor.querySelectorAll('td');
      if (cellak[oszlop]) { cellak[oszlop].classList.add('is-now'); }
    });
  }

  aktualisSavKiemelese('savtabla');
  aktualisSavKiemelese('palyatabla');

  /* ---- 4. Napváltó a sávbeosztás oldalon -------------------------------- */

  // JavaScript nélkül mind a hét nap egymás alatt látszik. Ha van JavaScript,
  // előjön a napválasztó, és csak a kiválasztott nap marad a képernyőn.
  function napvaltoInditasa() {
    var valaszto = document.getElementById('napvalaszto');
    var tarolo = document.getElementById('napok');
    if (!valaszto || !tarolo) { return; }

    var gombok = valaszto.querySelectorAll('.daytab');
    var panelek = tarolo.querySelectorAll('.daypanel');
    var ma = new Date().getDay();
    var mostOra = new Date().getHours();

    function valaszt(nap) {
      var i;
      for (i = 0; i < gombok.length; i++) {
        var aktiv = Number(gombok[i].getAttribute('data-nap')) === nap;
        gombok[i].setAttribute('aria-pressed', aktiv ? 'true' : 'false');
      }
      for (i = 0; i < panelek.length; i++) {
        panelek[i].hidden = Number(panelek[i].getAttribute('data-nap')) !== nap;
      }
      oraKiemelese(nap);
    }

    function oraKiemelese(nap) {
      var i, j;
      for (i = 0; i < panelek.length; i++) {
        var sorok = panelek[i].querySelectorAll('tbody tr');
        var mai = Number(panelek[i].getAttribute('data-nap')) === ma && nap === ma;
        for (j = 0; j < sorok.length; j++) {
          var ez = mai && Number(sorok[j].getAttribute('data-ora')) === mostOra;
          var cellak = sorok[j].querySelectorAll('td');
          for (var k = 0; k < cellak.length; k++) {
            if (ez) { cellak[k].classList.add('is-now'); }
            else { cellak[k].classList.remove('is-now'); }
          }
        }
      }
    }

    for (var i = 0; i < gombok.length; i++) {
      gombok[i].addEventListener('click', function () {
        valaszt(Number(this.getAttribute('data-nap')));
      });
    }

    valaszto.hidden = false;
    valaszt(ma);
  }

  napvaltoInditasa();

  /* ---- 5. Napnevek az előrejelzésben ------------------------------------ */

  // A káptalanfüredi időjárás-blokkban a napok nevei a mai dátumból jönnek.
  var NAPNEVEK = ['Vasárnap', 'Hétfő', 'Kedd', 'Szerda',
                  'Csütörtök', 'Péntek', 'Szombat'];

  Array.prototype.forEach.call(
    document.querySelectorAll('[data-nap-eltolas]'),
    function (el) {
      var eltolas = parseInt(el.getAttribute('data-nap-eltolas'), 10);
      if (isNaN(eltolas)) { return; }
      if (eltolas === 1) { el.textContent = 'Holnap'; return; }
      el.textContent = NAPNEVEK[(new Date().getDay() + eltolas) % 7];
    }
  );
})();
