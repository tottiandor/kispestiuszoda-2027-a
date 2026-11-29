# Kispesti Uszoda, 2027-es weboldal, „A” (Sportklub) irány

Az uszoda főoldalának működő, reszponzív prototípusa. A Design vászon „Főoldalak”
lapján lévő két rajzból készült: a `SportklubUszoda` (asztali) és a
`SportklubUszodaMobil` (mobil) artboardból, az arculati kézikönyv színeivel és
betűivel.

Ez egy bemutatóra készült prototípus, nem a végleges oldal. Egyetlen statikus
HTML-oldal, keretrendszer és build nélkül, hogy bárhol megnyitható legyen.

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
3. a sávtáblában az aktuális idősáv kap kiemelést.

## Ami még helyőrző

- **Fotók.** A négy kép ideiglenes, a rajzokból átvett helyőrző. A képeken lévő
  fehér feliratok mondják meg, milyen saját fotó kerül majd a helyükre.
- **Árak.** Az árak oldalon a jelenleg érvényes, 2026-os díjtételek szerepelnek,
  a `Dijtetelek_2027_dontes-elokeszito.docx` piaci összehasonlító táblázatából.
  A javasolt 2027-es árak szándékosan nincsenek az oldalon, mert a repó nyilvános,
  a díjtételekről pedig még nem született döntés. A szögletes zárójeles részek
  (időszakok, életkori határ, fizetési módok, bérletszabályok) olyan adatok,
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
- **Aloldalak.** A főoldal és az árak oldal van meg, a többi link `#`-re mutat.

## Szerkezet

```
index.html                  a teljes főoldal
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
| zöld | `#42913A` |
| narancs | `#F5821F` |
| szürkék | `#E6E7E8`, `#D1D3D4`, `#BCBEC0` |

Címsor: Big Shoulders Display. Szövegtörzs: Ubuntu. Mindkettő Google Fontsról.
