<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Appsymbol"></p>

<h1 align="center">Tidszonsomvandlare på webben</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/sv/services/time-zone-converter/">Webbplats</a> · <a href="https://hobbyworker.me/sv/projects/time-zone-converter/">Blogg</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <b>Svenska</b> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

En webbkomponent som läser en tid som är skriven för en annan tidszon – ”Tuesday, Dec. 15 at 10 a.m. PT” i en utländsk
artikel eller ett meddelande – och talar om vad klockan är där du är, och i upp till fem tidszoner som du väljer.
Klistra in texten så fylls datum, tid och tidszon i, eller välj dem själv. Allt sker i webbläsaren med webbläsarens
egen `Intl`: ingen server, inget tidszonsbibliotek, inga anrop.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Tidszonsomvandlare med ”Tuesday, Dec. 15 at 10 a.m. PT” inklistrat: fälten för datum, tid och tidszon ifyllda, ”in 3 days” bredvid tidszonen, de senaste tiderna och de omräknade tiderna i centraleuropeisk, koreansk och östamerikansk tid">
  </picture>
</p>

| Skrivet | Läses som |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | engelska månadsnamn, med eller utan år |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | dagen först, datum med punkter och datum med året först |
| `12/15/2026 10:00 AM PST` | månaden först, som i USA; dagen först när det första talet är större än 12 |
| `05/12/2026 18:00 CET` | bara siffror och inget annat som avgör: i samma ordning som på sidans språk – 5 december på tyska, 12 maj på engelska |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | datum, tider och namn på tidszoner på verktygets alla 22 språk |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | en tid utan datum: i dag i den tidszonen |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | UTC-förskjutningar och ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | utskrivna namn på tidszoner |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | början av ett intervall, den första av två tider |

Verktyget känner till 71 förkortningar – UTC och GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST,
AEST och resten – och räknar ut sommartid från datumet. Två fall avgörs på ett bestämt sätt, vilket anges på skärmen,
och kan läsas på ett annat sätt med ett tryck:

- **En förkortning utanför sin säsong** – PST i juli – läses som den lokala tiden där den dagen (UTC−7), eftersom
  många artiklar fortsätter att skriva PST hela sommaren. Tiden exakt som den står (UTC−8) är ett av valen.
- **En förkortning med mer än en betydelse** läses på det vanliga sättet: CST som Central Time i USA, IST som Indien,
  BST som brittisk sommartid, AST som Atlantic Time, EST som Eastern Time i USA och PST som Pacific Time i USA. Kina och
  Kuba, Israel och Irland, Bangladesh, Arabien, östra Australien och Filippinerna erbjuds som alternativ. Ett namn som
  är utskrivet i sin helhet (”Central Standard Time”) tas på orden.

<p align="center"><img src="../.github/readings.png" width="720" alt="”July 4, 10 AM PST” inklistrat: en notis om att PST inte används där i juli, med valen västnordamerikansk sommartid (UTC−7), UTC−8 (som det står) och filippinsk normaltid (UTC+8), och de omräknade tiderna märkta Sommartid"></p>

Verktyget finns på 22 språk – engelska, koreanska, japanska, kinesiska (förenklad och traditionell), tyska,
spanska (Spanien och Latinamerika), franska, italienska, portugisiska (Portugal och Brasilien), nederländska,
svenska, polska, ryska, turkiska, arabiska, hindi, thailändska, indonesiska och vietnamesiska – och följer
språket på sidan där det ligger. På alla andra språk visas det på engelska. Tidszonernas namn, datum och veckodagar
kommer från webbläsaren, på varje språk. Ljust eller mörkt följer enhetens inställning, eller sidans mörka läge när
sidan skickar det vidare.

Källkoden i det här arkivet är MIT-licensierad. Ikonen högst upp visas som referens: den omfattas inte av
MIT-licensen utan av CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), och byggen från det
här arkivet innehåller den inte.

## Prova

Tidszonsomvandlare finns på [hobbyworker.me](https://hobbyworker.me/sv/services/time-zone-converter/), på alla
22 språk. Den sidan visar också en tidszonskarta, som inte ingår i det här repot.

## Krav

- En aktuell webbläsare: Chrome eller Edge 111 eller senare, Safari 16.4 eller senare, Firefox 113 eller senare.
- Inget kontaktas. Verktyget gör inga anrop och använder inga inline-skript eller inline-stilar, så en Content Security
  Policy behöver bara tillåta själva modulen.

## Bygga

```sh
npm install
npm run dev     # demosidan på port 5317, med val av språk och tema
npm test        # enhetstester (Vitest)
npm run build   # dist/time-zone-converter.js, dess källkarta och THIRD_PARTY_LICENSES.txt
```

Bygget och testerna är kontrollerade med Node.js 24.

`dist/time-zone-converter.js` är en enda ES-modul som innehåller Lit och registrerar `<time-zone-converter>` när den
läses in. Skicka med `THIRD_PARTY_LICENSES.txt`.

## Användning

1. Klistra in en tid som artikeln skriver den – hela meningen går bra. Fälten för datum, tid och tidszon fylls i medan
   du skriver. En text som inte nämner någon tidszon behåller den som redan är vald, eftersom många sidor bara nämner
   tidszonen en gång. Under **Exempel**, i slutet av raden under textrutan, finns några texter att prova.
2. Eller fyll i fälten själv: webbläsarens egna fält för datum och tid, **Nu**, och en lista med tidszoner som börjar
   med de vanliga, skrivna som ”Los Angeles (PST/PDT)”, följda av övriga tidszoner som webbläsaren känner till. Svaret
   räknas alltid fram från fälten, så vilket som helst av dem kan ändras efter att du har klistrat in. Bredvid
   tidszonen visar verktyget hur långt från nu det ögonblicket ligger – ”om 3 dagar”, ”för 5 timmar sedan” – på sidans
   språk.
3. När tidszonen kan läsas på ett annat sätt visas valen under fälten. En notis talar också om när texten saknade datum
   (dagens datum på platsen användes) eller tidszon (den i listan användes).
4. **Omräknade tider** visar det ögonblicket i upp till fem tidszoner – först bara enhetens, **Följ systemet**. Varje
   rads tidszonsnamn är en lista, så vilken rad som helst, även den första, kan bytas där den står. Raderna flyttas upp
   och ned, och den översta visas störst. En rad visar **Nästa dag** eller **Föregående dag** när datumet skiljer sig,
   och **Sommartid** när sommartid gäller i det ögonblicket. När det inte finns något att räkna om visar raderna den
   aktuella tiden i varje tidszon.
5. **Senaste** sparar de åtta senaste omräkningarna; tryck på en så fylls fälten i igen. En utan datum betyder i dag i
   den tidszon där tiden skrevs.

## Använda det på en sida

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Attribut | Standard | |
|---|---|---|
| `locale` | närmaste `lang`-attribut | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanien) `es-419` (Latinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; taggar som `zh-TW` eller `pt-BR` kopplas till rätt språk |
| `value` | | en text som räknas om vid start |
| `no-history` | av | sparar inga senaste tider i `localStorage` |

- Ljust eller mörkt kommer från CSS `color-scheme`, som standard enhetens inställning. Ska verktyget
  följa sidans mörka läge ger du elementet ett: `time-zone-converter { color-scheme: inherit; }` tar sidans,
  eller `time-zone-converter { color-scheme: dark; }` medan sidan är mörk. Webbläsare utan `light-dark()`
  (Chrome och Edge före 123, Firefox före 120, Safari före 17.5) visar de ljusa färgerna.
- Anpassade CSS-egenskaper: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- `localStorage` sparar de omräknade tidernas tidszoner (`time-zone-converter:zones`), tidszonen som valts i listan
  (`time-zone-converter:from`) och de senaste tiderna (`time-zone-converter:recent`).
- Det läsaren gör skickas ut som en `time-zone-converter`-händelse som bubblar och är `composed`. Dess `detail`
  innehåller aldrig texten, datumet eller tiden som läsaren skrev:

  | `detail.type` | Skickas | Övriga fält |
  |---|---|---|
  | `open` | när elementet visas | `count` – antalet tidszoner i Omräknade tider |
  | `convert` | när fälten har varit oförändrade i 1,5 sekunder; samma tid en gång per sida | `method` (`paste` `example` `fields` `now` `recent`), `zone` (förkortningen som den står, till exempel `PT`, en förskjutning som `UTC+9`, eller ett IANA-namn när tidszonen valts i listan eller lästs som en annan plats), `reading` (`usual` `literal` `other`) när det fanns ett val, `count` |
  | `unread` | när en inklistrad text inte ger någon tid eller ingen tidszon; varje text en gång | `result` (`no_time` `no_zone` `none`) |
  | `zones` | när en tidszon läggs till, ändras, flyttas eller raderas i Omräknade tider | `action` (`add` `change` `move` `remove`), `zone` (ett IANA-namn, eller `system`), `count` |

  `EVENT_NAME` och typen `TimeZoneConverterEventDetail` exporteras.
- `load(text)` räknar om en text som om den hade klistrats in; `clear()` tömmer texten, datumet och tiden.

En underklass kan ordna verktyget själv. `render()` består av två delar – `renderTop()` (texten, och datumet, tiden och
tidszonen som den fyller i) och `renderBottom()` (de senaste tiderna och de omräknade tiderna) – och varje del har med
sig sina egna avstånd, så de kan sättas ihop igen med vad som helst före, mellan eller efter dem:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` registrerar ingenting, så underklassen kan ta namnet `time-zone-converter`. En tom slot tar ingen plats,
och det som läggs i den får samma avstånd som resten av verktyget.

`renderActions()` ritar knappar i slutet av den övre delens rubrikrad – här inga, så att en underklass kan lägga sina
egna där. En underklass som visar mer av svaret läser `writtenTime` (datumet, tiden och tidszonen i fälten),
`instantAt(now)` (det omräknade ögonblicket, eller nu så länge det inte finns något) och `resultZones` (de omräknade
tidernas tidszoner, den översta först), och anger ett byte av datum med `shiftText()` med samma ord.

Byggstenarna exporteras också och kan användas utan gränssnittet:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` tar läsarens språk som ett valfritt andra argument. Det avgör bara datum som skrivs med enbart
siffror: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` ger 5 december, och utan språk 12 maj.

`readings()` ger alla sätt att läsa en tidszon (det vanliga, som det står, andra platser), `otherMeanings()` de andra
platser som en förkortning står för, och `isDaylightSaving()` om en tidszon har sommartid vid ett visst ögonblick.
Varje funktion tar ”nu” som argument och läser aldrig själv av klockan eller enhetens tidszon.

## Struktur

```
src/
├── core/       läsa en skriven tid, räkna om den, förkortningarna och deras andra betydelser, localStorage (inget gränssnitt)
├── i18n/       en (original), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         elementet <time-zone-converter> (Lit) – sidans språk, tidszonernas namn och listor, senaste tider, händelser, stilar
├── index.ts    det publika API:et; registrerar ingenting
└── auto.ts     paketets startpunkt; registrerar <time-zone-converter>
tests/          Vitest – alla format ovan, omräkningar över övergångar till och från sommartid, katalogerna, listorna
docs/           de här README-filerna
index.html      demosidan
LICENSES/       licensen för ikonen högst upp (CC BY-SA 4.0)
```

Varje katalog har samma nycklar och platshållare som `en.ts`; typkontrollen och testerna ser till det. Alla format som
verktyget läser finns i `tests/parse.test.ts` och `tests/languages.test.ts`.

## Begränsningar

- Engelska stadsnamn (”Seoul time”), ord som ”tomorrow”, en dag utan månad (”the 25th at 10 AM”) och 24-timmarstider
  utan kolon (”1800”) läses inte.
- Förkortningar med små bokstäver läses bara direkt efter am eller pm (”10am pst”): efter en 24-timmarstid är ”ist”
  och ”est” ofta tyska eller franska ord.
- I en engelsk text läses `12/15` utan år inte som ett datum, så inte heller ”24/7” blir ett.
- Webbläsaren ritar fälten för datum och tid, och deras popup-fönster, på sitt eget språk i stället för sidans.
- Tidszonernas namn varierar mellan webbläsare. När en webbläsare saknar namn för en tidszon vid ett visst datum
  används ett kortare namn eller staden.

## Licens

MIT – se [LICENSE](../LICENSE). Ikonen högst upp: CC BY-SA 4.0 – se [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
