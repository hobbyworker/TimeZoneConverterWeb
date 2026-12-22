<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-symbool"></p>

<h1 align="center">Tijdzone-omrekenaar op het web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/nl/services/time-zone-converter/">Website</a> · <a href="https://hobbyworker.me/nl/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <b>Nederlands</b> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Een webcomponent die een tijd leest die voor een andere tijdzone is geschreven – ‘Tuesday, Dec. 15 at 10 a.m. PT’ in
een buitenlands artikel of een aankondiging – en je vertelt hoe laat dat is waar jij bent, en in maximaal vijf tijdzones
naar keuze. Na het plakken van de tekst worden datum, tijd en tijdzone ingevuld; je kunt ze ook zelf kiezen. Alles
gebeurt in de browser, met de eigen `Intl` van de browser: geen server, geen tijdzonebibliotheek, geen verzoeken.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Tijdzone-omrekenaar met ‘Tuesday, Dec. 15 at 10 a.m. PT’ erin geplakt: de velden voor datum, tijd en tijdzone ingevuld, ‘in 3 days’ naast de tijdzone, recente tijden, en de omgerekende tijden in Midden-Europese, Koreaanse en Amerikaanse Eastern-tijd">
  </picture>
</p>

| Geschreven | Gelezen als |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | Engelse maandnamen, met of zonder jaartal |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | dag eerst, datums met punten en datums met het jaar vooraan |
| `12/15/2026 10:00 AM PST` | maand eerst, zoals in de VS; dag eerst als het eerste getal groter is dan 12 |
| `05/12/2026 18:00 CET` | alleen cijfers en verder geen aanwijzing: in de volgorde van de taal van de pagina – 5 december in het Duits, 12 mei in het Engels |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | datums, tijden en namen van tijdzones in alle 22 talen van de tool |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | een tijd zonder datum: vandaag in die tijdzone |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | UTC-offsets en ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | voluit geschreven namen van tijdzones |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | het begin van een bereik, de eerste van twee tijden |

De tool kent 71 afkortingen – UTC en GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST en de
rest – en leidt de zomertijd af uit de datum. Twee gevallen worden op één manier beslist, op het scherm gemeld en kunnen
met één tik anders worden gelezen:

- **Een afkorting buiten het seizoen** – PST in juli – wordt gelezen als de lokale tijd daar op die dag (UTC−7), omdat
  veel artikelen de hele zomer PST blijven schrijven. De tijd precies zoals geschreven (UTC−8) is een van de keuzes.
- **Een afkorting met meer dan één betekenis** wordt op de gebruikelijke manier gelezen: CST als de Amerikaanse Central
  Time, IST als India, BST als Britse zomertijd, AST als Atlantic Time, EST als de Amerikaanse Eastern Time en PST als de
  Amerikaanse Pacific Time. China en Cuba, Israël en Ierland, Bangladesh, Arabië, Oost-Australië en de Filipijnen worden
  als alternatief aangeboden. Een voluit geschreven naam (‘Central Standard Time’) wordt letterlijk genomen.

<p align="center"><img src="../.github/readings.png" width="720" alt="‘July 4, 10 AM PST’ erin geplakt: een melding dat PST daar in juli niet geldt, met de keuzes Pacific-zomertijd (UTC−7), UTC−8 (zoals geschreven) en Filipijnse standaardtijd (UTC+8), en de omgerekende tijden met het label ‘Zomertijd’"></p>

De tool is er in 22 talen – Engels, Koreaans, Japans, Chinees (vereenvoudigd en traditioneel), Duits, Spaans
(Spanje en Latijns-Amerika), Frans, Italiaans, Portugees (Portugal en Brazilië), Nederlands, Zweeds, Pools,
Russisch, Turks, Arabisch, Hindi, Thai, Indonesisch en Vietnamees – en volgt de taal van de pagina waarin hij
staat. In alle andere talen verschijnt hij in het Engels. Namen van tijdzones, datums en weekdagen levert de browser
zelf, in elke taal. Licht of donker volgt de instelling van het apparaat, of de donkere modus van de pagina als die
hem doorgeeft.

De broncode in deze repository valt onder de MIT-licentie. Het pictogram bovenaan staat er ter illustratie: het valt
niet onder de MIT-licentie maar onder CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), en
het zit niet in builds uit deze repository.

## Uitproberen

Tijdzone-omrekenaar draait op [hobbyworker.me](https://hobbyworker.me/nl/services/time-zone-converter/), in alle
22 talen. Die pagina toont ook een tijdzonekaart, die geen deel uitmaakt van deze repository.

## Vereisten

- Een recente browser: Chrome of Edge 111 of nieuwer, Safari 16.4 of nieuwer, Firefox 113 of nieuwer.
- Er wordt niets benaderd. De tool doet geen verzoeken en gebruikt geen inline scripts of stijlen, dus een Content
  Security Policy hoeft alleen de module zelf toe te staan.

## Bouwen

```sh
npm install
npm run dev     # de demopagina op poort 5317, met schakelaars voor taal en thema
npm test        # unittests (Vitest)
npm run build   # dist/time-zone-converter.js, de bijbehorende source map en THIRD_PARTY_LICENSES.txt
```

Bouwen en testen zijn gecontroleerd met Node.js 24.

`dist/time-zone-converter.js` is één ES-module waarin Lit zit en die bij het laden `<time-zone-converter>` registreert.
Lever `THIRD_PARTY_LICENSES.txt` erbij.

## Gebruik

1. Plak een tijd zoals het artikel hem schrijft – de hele zin mag ook. De velden voor datum, tijd en tijdzone worden
   ingevuld terwijl je typt. Noemt een tekst geen tijdzone, dan blijft de al gekozen tijdzone staan, omdat veel
   pagina's de tijdzone maar één keer noemen. Met **Voorbeelden**, aan het eind van de regel onder het tekstvak, kun
   je een paar teksten uitproberen.
2. Of vul de velden zelf in: de eigen datum- en tijdvelden van de browser, **Nu**, en een lijst met tijdzones die
   begint met de veelgebruikte, geschreven als ‘Los Angeles (PST/PDT)’, gevolgd door de andere tijdzones die de
   browser kent. Het antwoord wordt altijd uit de velden berekend, dus na het plakken kun je elk veld nog aanpassen.
   Naast de tijdzone zegt de tool hoe ver dat moment van nu af ligt – ‘over 3 dagen’, ‘5 uur geleden’ – in de taal van
   de pagina.
3. Als de tijdzone ook anders gelezen kan worden, verschijnen de keuzes onder de velden. Een melding zegt ook wanneer de
   tekst geen datum had (dan is de datum van vandaag ter plaatse gebruikt) of geen tijdzone (dan is die uit de lijst
   gebruikt).
4. **Omgerekende tijden** toont dat moment in maximaal vijf tijdzones – eerst alleen die van het apparaat,
   **Volg systeem**. De naam van de tijdzone in elke rij is een lijst, dus elke rij, ook de eerste, kun je ter plekke
   omzetten. Rijen gaan omhoog en omlaag, en de bovenste wordt het grootst getoond. Een rij meldt **Volgende dag** of
   **Vorige dag** als de datum verschilt, en **Zomertijd** als op dat moment de zomertijd geldt. Is er nog niets
   omgerekend, dan tonen de rijen de huidige tijd in elke tijdzone.
5. **Recent** bewaart de laatste acht omrekeningen; tik er een aan en de velden worden opnieuw ingevuld. Een omrekening
   zonder datum staat voor vandaag in de tijdzone waarin de tijd geschreven is.

## Gebruiken in een pagina

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Attribuut | Standaard | |
|---|---|---|
| `locale` | het dichtstbijzijnde `lang`-attribuut | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanje) `es-419` (Latijns-Amerika) `fr` `pt` (Portugal) `pt-br` (Brazilië) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags zoals `zh-TW` of `pt-BR` worden aan de juiste taal gekoppeld |
| `value` | | een tekst om bij de start om te rekenen |
| `no-history` | uit | bewaart geen recente tijden in `localStorage` |

- Licht of donker komt uit CSS `color-scheme`, standaard de instelling van het apparaat. Wil je dat de tool
  de donkere modus van de pagina volgt, geef het element dan een `color-scheme`:
  `time-zone-converter { color-scheme: inherit; }` neemt die van de pagina over, of
  `time-zone-converter { color-scheme: dark; }` zolang de pagina donker is. Browsers zonder `light-dark()`
  (Chrome en Edge vóór 123, Firefox vóór 120, Safari vóór 17.5) tonen de lichte kleuren.
- CSS custom properties: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- `localStorage` bewaart de tijdzones van de omgerekende tijden (`time-zone-converter:zones`), de tijdzone die in de
  lijst is gekozen (`time-zone-converter:from`) en de recente tijden (`time-zone-converter:recent`).
- Wat de lezer doet, gaat naar buiten als een `time-zone-converter`-event dat opborrelt (bubbles) en `composed` is. De
  `detail` ervan bevat nooit de tekst, datum of tijd die de lezer heeft geschreven:

  | `detail.type` | Verstuurd | Andere velden |
  |---|---|---|
  | `open` | zodra het element getoond wordt | `count` – het aantal tijdzones in ‘Omgerekende tijden’ |
  | `convert` | als de velden 1,5 seconde ongewijzigd zijn gebleven; dezelfde tijd één keer per pagina | `method` (`paste` `example` `fields` `now` `recent`), `zone` (de afkorting zoals geschreven, bijvoorbeeld `PT`, een offset zoals `UTC+9`, of een IANA-naam als de tijdzone uit de lijst is gekozen of als een andere plaats is gelezen), `reading` (`usual` `literal` `other`) als er een keuze was, `count` |
  | `unread` | als een geplakte tekst geen tijd of geen tijdzone oplevert; elke tekst één keer | `result` (`no_time` `no_zone` `none`) |
  | `zones` | als in ‘Omgerekende tijden’ een tijdzone wordt toegevoegd, gewijzigd, verplaatst of verwijderd | `action` (`add` `change` `move` `remove`), `zone` (een IANA-naam, of `system`), `count` |

  `EVENT_NAME` en het type `TimeZoneConverterEventDetail` worden geëxporteerd.
- `load(text)` rekent een tekst om alsof die was geplakt; `clear()` maakt de tekst, de datum en de tijd leeg.

Een subklasse kan de tool zelf indelen. `render()` bestaat uit twee delen – `renderTop()` (de tekst, en de datum, tijd
en tijdzone die hij invult) en `renderBottom()` (recente tijden en de omgerekende tijden) – en elk deel brengt zijn
eigen tussenruimte mee, zodat je ze opnieuw kunt samenstellen met wat je maar wilt ervoor, ertussen of erna:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` registreert niets, dus de subklasse kan de naam `time-zone-converter` gebruiken. Een lege slot neemt
geen ruimte in, en wat erin komt, krijgt dezelfde tussenruimte als de rest van de tool.

`renderActions()` tekent knoppen aan het eind van de titelregel van het bovenste deel – hier geen, zodat een subklasse
er eigen knoppen kan neerzetten. Een subklasse die meer van het antwoord toont, leest `writtenTime` (de datum, tijd en
tijdzone in de velden), `instantAt(now)` (het omgerekende moment, of nu zolang er geen is) en `resultZones` (de
tijdzones van de omgerekende tijden, de bovenste eerst), en meldt een andere datum met `shiftText()` in dezelfde
woorden.

Ook de bouwstenen worden geëxporteerd, zodat je ze zonder de interface kunt gebruiken:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` krijgt als optioneel tweede argument de taal van de lezer. Die bepaalt alleen datums die enkel
uit cijfers bestaan: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` geeft 5 december, en zonder taal 12 mei.

`readings()` geeft elke manier om een tijdzone te lezen (de gebruikelijke, zoals geschreven, andere plaatsen),
`otherMeanings()` de andere plaatsen waar een afkorting voor staat, en `isDaylightSaving()` of een tijdzone op een
bepaald moment zomertijd heeft. Elke functie krijgt ‘nu’ als argument en leest nooit zelf de klok of de tijdzone van
het apparaat.

## Opbouw

```
src/
├── core/       een geschreven tijd lezen, omrekenen, de afkortingen en hun andere betekenissen, localStorage (zonder interface)
├── i18n/       en (brontekst), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         het element <time-zone-converter> (Lit) – de taal van de pagina, namen en lijsten van tijdzones, recente tijden, events, stijlen
├── index.ts    de publieke API; registreert niets
└── auto.ts     het startpunt van de bundel; registreert <time-zone-converter>
tests/          Vitest – elk formaat hierboven, omrekeningen over de overgang naar en van zomertijd, de catalogi, de lijsten
docs/           deze README's
index.html      de demopagina
LICENSES/       de licentie van het pictogram bovenaan (CC BY-SA 4.0)
```

Elke catalogus heeft dezelfde sleutels en plaatshouders als `en.ts`; de typecontrole en de tests zorgen daarvoor.
Elk formaat dat de tool leest, staat in `tests/parse.test.ts` en `tests/languages.test.ts`.

## Beperkingen

- Engelse plaatsnamen (‘Seoul time’), woorden als ‘tomorrow’, een dag zonder maand (‘the 25th at 10 AM’) en
  24-uurstijden zonder dubbele punt (‘1800’) worden niet gelezen.
- Afkortingen in kleine letters worden alleen direct na am of pm gelezen (‘10am pst’): na een 24-uurstijd zijn ‘ist’
  en ‘est’ vaak Duitse of Franse woorden.
- In een Engelse tekst wordt `12/15` zonder jaartal niet als datum gelezen, dus ‘24/7’ ook niet.
- De browser tekent de datum- en tijdvelden, en hun pop-ups, in zijn eigen taal in plaats van die van de pagina.
- Namen van tijdzones verschillen per browser. Heeft een browser voor een tijdzone op een bepaalde datum geen naam, dan
  wordt een kortere naam of de stad gebruikt.

## Licentie

MIT – zie [LICENSE](../LICENSE). Het pictogram bovenaan: CC BY-SA 4.0 – zie [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
