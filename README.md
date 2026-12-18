# Tanulókártyák

Interaktív tanulókártyák (tanulás, ismétlés, teszt) több tárgyhoz, menüből választva. Telepíthető appként is (App telepítése gomb).

**Online:** https://csnge.github.io/tanulokartyak/

## Tárgyak

- Értékítélet és attitűd – 18 tétel (`targyak/attitud.js`)
- Vezetéspszichológia – 2. rész (`targyak/vezetes.js`)
- Záróvizsga 1. tétel – Pályatanácsadás és fejlődéslélektan (`targyak/zv1.js`)
- Záróvizsga 2. tétel – A megismerés építőkövei (`targyak/zv2.js`)
- Záróvizsga 3. tétel – Attitűd és döntés (`targyak/zv3.js`)
- Záróvizsga 4. tétel – Az egészséges személyiség (`targyak/zv4.js`)
- Záróvizsga 5. tétel – Pszichometria (`targyak/zv5.js`)
- Záróvizsga +1. tétel – Vezetési koncepciók (`targyak/zv6.js`)

## Új tárgy hozzáadása

1. `targyak/_minta.js` lemásolása `targyak/<azonosító>.js` néven, kitöltve.
2. `index.html`: egy új `<script src="targyak/<azonosító>.js"></script>` sor a többi mellé.
3. `sw.js`: a fájl felvétele a `CORE` listába, és a `C` verzió emelése. Módosításkor a `?v=` számot is emeld az `index.html`-ben.

A haladás tárgyanként, a böngészőben mentődik (`key` mező), ezért egy tárgy kulcsát később ne változtasd.
