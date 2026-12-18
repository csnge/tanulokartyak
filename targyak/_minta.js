// MINTA egy új tárgyhoz – másold le targyak/<azonosító>.js néven (ékezet nélkül, pl. targyak/statisztika.js).
// Utána: index.html-ben egy <script src="targyak/<azonosító>.js"></script> sor, sw.js-ben egy sor a CORE listába + verzió emelése.
TARGY('minta',{
  title:'Tárgy neve',                 // a menüben és a fejlécben
  color:'#ffbfa6',                    // a pakli színe (elhagyható: ekkor automatikus)
  kicker:'Rövid felirat',             // kis felirat a cím fölött (pl. szak, félév)
  desc:'Egy mondat arról, mit fed le.',
  key:'minta-kartyak-v1',             // a haladás mentésének kulcsa – tárgyanként egyedi legyen, később ne változtasd
  doc:'progress-minta',
  unit:'tétel', units:'Tételek',      // egység neve egyes/többes számban (tétel, téma, fejezet…)
  kinds:{f:'Fogalom / elmélet',l:'Felsorolás',s:'Szerző / vizsgálat'},  // kártyatípusok (rövid kód: felirat)
  foot:'A haladásod ebben a böngészőben marad meg.',
  data:[
    {n:1, t:'Az első tétel címe',
     // kártyák: [kérdés, válasz, típuskód]. A válaszban **félkövér** sorok, alpontok két szóközzel és kötőjellel kezdődnek.
     c:[
       ['Kérdés?', '**Fő pont**\n  - alpont\n**Másik pont**', 'f']
     ],
     // feleletválasztós tesztkérdések: [kérdés, [4 válasz], helyes válasz sorszáma 0-tól, magyarázat]
     m:[
       ['Tesztkérdés?', ['A','B','C','D'], 2, 'Rövid magyarázat.']
     ]
     // opcionális nyitott tesztkérdések: o:[['Kérdés?','**Válasz**']]
    }
  ]
});
