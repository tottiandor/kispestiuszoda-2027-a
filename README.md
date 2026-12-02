# Kispesti Uszoda és Sportközpont, 2027-es weboldal, „A” (Sportklub) irány

A három létesítmény főoldalának működő, reszponzív prototípusa, az uszoda
aloldalaival együtt. A Design vászon „Főoldalak” lapján lévő rajzokból készült:
a `SportklubUszoda` és a `SportklubUszodaMobil` (asztali és mobil), a
`SportklubTichy` és a `SportklubKaptalanfured` artboardból, az arculati
kézikönyv színeivel és betűivel.

Ez egy bemutatóra készült prototípus, nem a végleges oldal. Statikus HTML,
keretrendszer és build nélkül, hogy bárhol megnyitható legyen.

## Megnyitás

Élőben: <https://tottiandor.github.io/kispestiuszoda-2027-a/>

Helyben elég kettőt kattintani az `index.html` fájlra. Ha szerverről kell futnia:

```
python -m http.server 8000
```

utána a böngészőben `http://localhost:8000`.

## Oldalak

| | |
|---|---|
| `index.html` | főoldal |
| `belepok-es-arak.html` | belépők és árak |
| `tanfolyamok.html` | tanfolyamok és nyári tábor |
| `savbeosztas.html` | heti sávbeosztás |
| `nyitvatartas.html` | napi rend, ünnepek, téli leállás |
| `hazirend.html` | a házirend kivonata |
| `tichy.html` | Tichy Lajos Sportközpont főoldala |
| `kaptalanfured.html` | Káptalanfüredi Tábor főoldala |
| `tichy-palyaberles.html` | pályabérlés és árak |
| `tichy-palyabeosztas.html` | a műfüves pálya heti beosztása |
| `tichy-rendezvenyek.html` | sportrendezvények és naptár |
| `kaptalanfured-udules.html` | szállás, árak, foglalás |
| `kaptalanfured-tabor.html` | csoportos tábor |
| `kaptalanfured-kornyek.html` | környék és túrák |

## Három létesítmény, egy stíluslap

Mind a három oldal ugyanazt a `style.css`-t és ugyanazokat a komponenseket
használja, csak a márkaszínek cserélődnek. Ezt a `<body>`-n lévő osztály
kapcsolja: `tema-tichy` zöldre, `tema-kaptalanfured` narancsra vált. A
narancs alapon a szöveg sötét, ezért Káptalanfüreden a főkép aljára világos
fátyol kerül a sötét helyett, hogy a címsor olvasható maradjon. A rajzon ez
még sötét címsor volt sötét fátyolon, az nem működött volna.

## Belépő logóanimáció

A főoldal a közös ernyőlogóval indul, amiből nagyjából másfél másodperc alatt
az uszoda saját logója marad meg. A vásznon lévő `Logoanim` artboardból jött át,
ugyanazokkal az időzítésekkel. Tisztán CSS, tehát JavaScript nélkül is lefut és
eltűnik; a JavaScript csak kiveszi utána az elemet a DOM-ból. Aki a rendszerében
kérte a mozgás csökkentését, annak egyáltalán nem játszódik le. Az aloldalak
animáció nélkül, egyből a tartalommal nyílnak.

## Mit mutat

- Intézményi sáv a három létesítménnyel (Uszoda, Tichy, Káptalanfüred)
- Fejléc logóval, nyitvatartás-jelzővel, menüvel és belépőjegy gombbal
- Teljes szélességű főkép a „Úszni jó. Kispesten.” címsorral
- Kék bevezető sáv a nyitvatartással és a legfontosabb számokkal
- Három számozott blokk: belépők, tanfolyamok, sávbeosztás
- „Ma a medencében” sávtábla, mobilon oldalra húzható
- Hírkártyák a másik két létesítményből
- Lábléc elérhetőségekkel, közérdekű linkekkel, partnerlogók helyével
- Mobilon alul tapadó gyorssáv: hívás, útvonal, e-mail

Három dolog tényleg működik, nem csak kép:

1. a főmenü nyílik és záródik (Esc, kívülre kattintás, horgonyok),
2. a „Most nyitva” jelző a valódi nyitvatartásból számol (hétköznap 6-21,
   hétvégén 7-19),
3. a sávtáblában és a Tichy pályatáblájában az aktuális idősáv kap kiemelést,
4. a káptalanfüredi előrejelzésben a napok nevei a mai dátumból jönnek.

A Tichy nyitvatartása más, mint az uszodáé: a jelzőn lévő `data-hetkoznap` és
`data-hetvege` attribútummal állítható, oldalanként.

## Ami még helyőrző

- **Fotók.** A négy kép ideiglenes, a rajzokból átvett helyőrző. A képeken lévő
  fehér feliratok mondják meg, milyen saját fotó kerül majd a helyükre.
- **Árak.** Az árak oldalon a jelenleg érvényes, 2026-os díjtételek szerepelnek,
  a `Dijtetelek_2027_dontes-elokeszito.docx` piaci összehasonlító táblázatából.
  A javasolt 2027-es árak szándékosan nincsenek az oldalon, mert a repó nyilvános,
  a díjtételekről pedig még nem született döntés. A szögletes zárójeles részek
  (időszakok, életkori határ, fizetési módok) olyan adatok,
  amiket nem találtam meg sehol, ezekre az intézménytől kell pontos szöveg.
- **Hírek.** A három kártya címe a kispestisport.hu és a kaptalanfurediudulo.hu
  friss híreiből töltődik majd.
- **Tanfolyamok.** A nyári intenzív tanfolyam és a napközis tábor időpontjai és
  díjai a 2026-os A5 szóróról valók
  (`Tanfolyam-tábor/2026/260415_kispesti_uszoda_A5_szoro_nyomda.pdf`), a délutáni
  csoportok kezdési időpontjai pedig az `Oktatói ÓRAREND_2026_2027.xlsx`-ből.
  A tanév közbeni tanfolyamok díja és a csoportbeosztás sehol nem szerepelt,
  ezért helyőrző.
- **Sávbeosztás.** Mintaadat, nem a valós heti beosztás. A két medence és a
  jelölésrendszer a mostani oldal sávbeosztásáról való
  (`Honlap/2024-03-20 új honlap/screencapture-kispestiuszoda-hu-savbeosztas-...png`):
  33 méteres medence hat sávval és tanmedence. A mostani oldal egyetlen piros-zöld
  képet mutat, ez helyett itt valódi táblázat van, naponként, mobilon is olvashatóan.
  A valós beosztás betöltése a pénztárrendszerből külön feladat.
- **Partnerlogók.** Kispest Önkormányzata, AYCM, AUMOVIO: szaggatott keretes
  helyőrzők, a logófájlok még hiányoznak.
- **Tichy.** A főoldal „Ma a pályákon” táblázata és a pályabeosztás rácsa
  mintaadat, egyetlen kivétellel: a „Szabad a pálya” ingyenes idősávok
  valósak, a 2025-ös szórólapról (`Dizájnok/2025/szabad a pálya.png`): kedd és
  csütörtök 14-16, szombat és vasárnap 10-16. A teniszpálya 6 500 Ft-os óradíja
  a `Sportközpont/Képek, dizájn/Tichy Tenisz.png` szóróról való. A műfüves pálya
  bérleti díja, a pályaszám és a nyitvatartás pontosításra vár; a 6-19 a
  rajzról jött. A foglalási űrlap még nincs bekötve, a tenisz ma a
  kispestiuszoda.hu/tenisz címen megy.
- **Tichy rendezvények.** A kiemelt esemény valós: 2. Kispesti Sportnap,
  2026. május 30., a `Sportközpont/Képek, dizájn/260423_tichy_sportnap_2_plakat_terv.pdf`
  plakátról. A naptár többi sora a
  `Sportközpont/Programok, rendezvények/Általános iskolai, gimnáziumi és egyéb rendezvények.xlsx`
  tavaszi eseményeiből jött, 2025-ös időpontokkal, mintaként. Csak a Tichyn
  tartott események kerültek be. A 2027-es naptár a sportnaptár elfogadása
  után jön.
- **Domain.** Az anyagokban két cím szerepel a sportközpontra: a 2025-ös
  „Szabad a pálya” szórón sport.kispest.hu, a 2026-os sportnap plakátján
  kispestisport.hu. Az oldalakon az újabb, a kispestisport.hu szerepel.
  Eldöntendő, melyik marad 2027-re.
- **Káptalanfüred.** Az időjárás-blokk számai mintaadatok. Élesben időjárás API
  és a HungaroMet vízhő adna adatot, gyorsítótárral. A foglalási űrlap helyett
  egyelőre a meglévő foglalási rendszerre mutat egy gomb.
  Az aloldalak adatai viszont valósak:
  az apartmanárak a `Káptalanfüred/Dizájn, kiadvány/káptalanfüred promó 20260323.pdf`
  promóból és a `Káptalanfüred/Árlista/Káptalanfüred - Árlista.xlsx`-ből,
  a bérelhető eszközök az `Árlista bérelhető eszközökről.docx`-ből,
  a foglalás és a lemondás szabályai a `Foglalás/Foglalás-fizetés szabályai.docx`-ből,
  a nagytábori házak és a fizetési feltételek a
  `Dizájn, kiadvány/Nagytábor_2027_kiajánló.docx`-ből, a túrák, a közlekedés és a
  kedvezmények pedig a `260603_KAPTALANFURED_infobook_terv.pdf` tájékoztató
  füzetből. A 2027-es árlisták szándékosan nincsenek az oldalon, ahogy az
  uszodánál sem.
- **Balaton-távolság.** A `Nagytábor_2027_kiajánló.docx` 500 métert ír, a
  2026-os promó 700 métert. Az oldalon az 500 méter szerepel, ahogy a rajzon is.
  Eldöntendő, melyik a pontos.
- **Nyitvatartás.** A napi rend a házirendből jön, az ünnepi nyitvatartás és a
  téli leállás a `Dizájnok/2026/Ünnepi nyitvatartás és téli leállás plakát.pdf`-ről.
  Ez a 2026-os rend, tehát évente cserélni kell. A nyitvatartás-jelző a
  fejlécben a téli rendből számol, a nyári hétvégét még nem ismeri.
- **Házirend.** A 2018. március 20-tól érvényes házirend kivonata, a
  `Alapdokumentumok, szabályzatok/szabályzatok/Házirend 2018 kispesti uszoda - 20180320-tól érvényes.docx`
  fájlból, a vendégeket érintő részekkel. A dokumentumban korrektúrás nyomok
  vannak, ezért csak az egyértelmű részek kerültek át. A kültéri medencék és a
  szaunák adatai szerepelnek benne, de hogy ezek ma is üzemelnek-e, azt
  pontosítani kell, ezért egyelőre csak a nagymedence és a tanmedence adatai
  vannak az oldalon. A teljes házirend letölthető PDF-ként kerülne fel.
- **Aloldalak.** A három főoldal és nyolc aloldal van meg. A Tichy és
  Káptalanfüred házirendje és nyitvatartása még `#`-re mutat, ahogy a
  közérdekű adatok és az intezményi oldalak is.

## Szerkezet

```
index.html                  az uszoda főoldala
tichy.html                  a Tichy főoldala
tichy-*.html                a Tichy három aloldala
kaptalanfured-*.html        a tábor három aloldala
kaptalanfured.html          a tábor főoldala
assets/css/style.css        stílusok, mobilra tervezve, 768 és 900 px-nél bővül
assets/js/main.js           menü, nyitvatartás, aktuális idősáv
assets/img/                 logó és a négy helyőrző fotó
```

## Színek és betűk

| | |
|---|---|
| tinta | `#231F20` |
| mélykék | `#005797` |
| középkék | `#2082C1` |
| világoskék | `#4193CD` |
| Tichy zöldjei | `#1E5B20`, `#42913A`, `#66BD55` |
| Káptalanfüred narancsai | `#F5821F`, `#FAA436`, `#FFCB04` |
| szürkék | `#E6E7E8`, `#D1D3D4`, `#BCBEC0` |

Címsor: Big Shoulders Display. Szövegtörzs: Ubuntu. Mindkettő Google Fontsról.
