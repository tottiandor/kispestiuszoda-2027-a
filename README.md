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
- **Árak.** A `[ÁR] Ft` helyére a 2027-es díjtételek jönnek.
- **Hírek.** A három kártya címe a kispestisport.hu és a kaptalanfurediudulo.hu
  friss híreiből töltődik majd.
- **Sávbeosztás.** Mintaadat, nem a valós heti beosztás.
- **Partnerlogók.** Kispest Önkormányzata, AYCM, AUMOVIO: szaggatott keretes
  helyőrzők, a logófájlok még hiányoznak.
- **Aloldalak.** Egyelőre csak a főoldal van meg, a linkek `#`-re mutatnak.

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
