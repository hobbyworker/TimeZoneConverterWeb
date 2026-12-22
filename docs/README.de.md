<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-Symbol"></p>

<h1 align="center">Zeitzonenrechner im Web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/de/services/time-zone-converter/">Website</a> · <a href="https://hobbyworker.me/de/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <b>Deutsch</b> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Eine Webkomponente, die eine für eine andere Zeitzone angegebene Uhrzeit liest – etwa „Tuesday, Dec. 15 at 10 a.m.
PT“ in einem Artikel oder einer Ankündigung aus dem Ausland – und dir zeigt, wie spät das bei dir ist, und auch in
bis zu fünf Zeitzonen deiner Wahl. Füge den Text ein, dann füllt sie Datum, Uhrzeit und Zeitzone aus; du kannst sie
auch selbst wählen. Sie läuft vollständig im Browser und nutzt dessen eigenes `Intl`: kein Server, keine
Zeitzonen-Bibliothek, keine Anfragen.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Der Zeitzonenrechner mit eingefügtem „Tuesday, Dec. 15 at 10 a.m. PT“: Datum, Uhrzeit und Zeitzone ausgefüllt, „in 3 days“ neben der Zeitzone, die letzten Umrechnungen und die umgerechneten Uhrzeiten in Mitteleuropäischer Zeit, Koreanischer Zeit und der Ostküstenzeit der USA">
  </picture>
</p>

| Geschrieben | Gelesen als |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | englische Monatsnamen, mit oder ohne Jahr |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | Tag zuerst, Datumsangaben mit Punkten und mit dem Jahr zuerst |
| `12/15/2026 10:00 AM PST` | Monat zuerst wie in den USA; Tag zuerst, wenn die erste Zahl größer als 12 ist |
| `05/12/2026 18:00 CET` | nur Zahlen und sonst kein Hinweis: in der Reihenfolge der Seitensprache – auf Deutsch 5. Dezember, auf Englisch 12. Mai |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | Datumsangaben, Uhrzeiten und Namen von Zeitzonen in allen 22 Sprachen des Tools |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | eine Uhrzeit ohne Datum: heute in dieser Zeitzone |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | UTC-Offsets und ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | ausgeschriebene Zeitzonennamen |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | der Beginn eines Zeitraums, die erste von zwei Uhrzeiten |

Das Tool kennt 71 Abkürzungen – UTC und GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST
und die übrigen – und ermittelt die Sommerzeit aus dem Datum. Zwei Fälle sind fest geregelt; das Tool sagt es auf
dem Bildschirm, und mit einem Tippen lässt sich der Text anders lesen:

- **Eine Abkürzung außerhalb ihrer Jahreszeit** – PST im Juli – wird als die Ortszeit gelesen, die an diesem Tag
  dort gilt (UTC−7), denn viele Artikel schreiben den ganzen Sommer über PST. Die Uhrzeit genau wie angegeben
  (UTC−8) ist eine der Wahlmöglichkeiten.
- **Eine Abkürzung mit mehr als einer Bedeutung** wird auf die übliche Weise gelesen: CST als US-Zentralzeit, IST
  als Indien, BST als Britische Sommerzeit, AST als Atlantikzeit, EST als US-Ostküstenzeit und PST als
  US-Pazifikzeit. Als Alternativen werden China und Kuba, Israel und Irland, Bangladesch, Arabien, Ostaustralien
  und die Philippinen angeboten. Ein ausgeschriebener Name („Central Standard Time“) wird beim Wort genommen.

<p align="center"><img src="../.github/readings.png" width="720" alt="Eingefügtes „July 4, 10 AM PST“: ein Hinweis, dass PST dort im Juli nicht gilt, mit den Wahlmöglichkeiten Nordamerikanische Westküsten-Sommerzeit (UTC−7), UTC−8 (wie angegeben) und Philippinische Normalzeit (UTC+8), und die umgerechneten Uhrzeiten mit der Markierung „Sommerzeit“"></p>

Das Tool gibt es in 22 Sprachen – Englisch, Koreanisch, Japanisch, Chinesisch (vereinfacht und traditionell),
Deutsch, Spanisch (Spanien und Lateinamerika), Französisch, Italienisch, Portugiesisch (Portugal und Brasilien),
Niederländisch, Schwedisch, Polnisch, Russisch, Türkisch, Arabisch, Hindi, Thailändisch, Indonesisch und
Vietnamesisch. Es folgt der Sprache der Seite, in die es eingebunden ist; in allen anderen Sprachen erscheint es
auf Englisch. Namen der Zeitzonen, Datumsangaben und Wochentage liefert der Browser in der jeweiligen Sprache. Hell
oder dunkel richtet sich nach der Einstellung des Geräts oder nach dem Dunkelmodus der Seite, wenn die Seite ihn
weitergibt.

Der Quellcode in diesem Repository steht unter der MIT-Lizenz. Das Symbol ganz oben dient nur der Anschauung: Es
fällt nicht unter die MIT-Lizenz, sondern unter CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)),
und Builds aus diesem Repository enthalten es nicht.

## Ausprobieren

Der Zeitzonenrechner läuft auf [hobbyworker.me](https://hobbyworker.me/de/services/time-zone-converter/), in allen
22 Sprachen. Diese Seite zeigt außerdem eine Zeitzonenkarte, die nicht zu diesem Repository gehört.

## Voraussetzungen

- Ein aktueller Browser: Chrome oder Edge ab Version 111, Safari ab 16.4, Firefox ab 113.
- Es wird kein Server kontaktiert. Das Tool stellt keine Anfragen und verwendet keine Inline-Skripte oder -Styles,
  daher muss eine Content Security Policy nur das Modul selbst erlauben.

## Build

```sh
npm install
npm run dev     # die Demoseite auf Port 5317, mit Umschaltern für Sprache und Theme
npm test        # Unit-Tests (Vitest)
npm run build   # dist/time-zone-converter.js, die zugehörige Source-Map und THIRD_PARTY_LICENSES.txt
```

Build und Tests wurden mit Node.js 24 geprüft.

`dist/time-zone-converter.js` ist ein einzelnes ES-Modul, das Lit enthält und beim Laden `<time-zone-converter>`
registriert. Liefere `THIRD_PARTY_LICENSES.txt` mit.

## Verwendung

1. Füge eine Uhrzeit so ein, wie sie im Artikel steht – auch der ganze Satz geht. Datum, Uhrzeit und Zeitzone
   werden schon beim Tippen ausgefüllt. Nennt ein Text keine Zeitzone, bleibt die bereits gewählte, denn viele
   Seiten nennen die Zeitzone nur einmal. Die Schaltfläche **Beispiele** am Ende der Zeile unter dem Textfeld
   bietet ein paar Texte zum Ausprobieren.
2. Oder fülle die Felder selbst aus: die Datums- und Uhrzeitfelder des Browsers, **Jetzt** und eine Zeitzonenliste,
   die mit den häufigen beginnt – geschrieben wie „Los Angeles (PST/PDT)“ –, gefolgt von den übrigen Zeitzonen, die
   der Browser kennt. Die Antwort wird immer aus den Feldern berechnet, daher lässt sich jedes davon nach dem
   Einfügen noch ändern. Neben der Zeitzone zeigt das Tool in der Sprache der Seite, wie weit dieser Zeitpunkt von
   jetzt entfernt ist – „in 3 Tagen“, „vor 5 Stunden“.
3. Lässt sich die Zeitzone auch anders lesen, erscheinen die Wahlmöglichkeiten unter den Feldern. Ein Hinweis sagt
   außerdem, wenn der Text kein Datum hatte (dann wurde das heutige Datum vor Ort verwendet) oder keine Zeitzone
   (dann wurde die aus der Liste verwendet).
4. Unter **Umgerechnete Uhrzeiten** erscheint dieser Zeitpunkt in bis zu fünf Zeitzonen – anfangs nur in der des
   Geräts, **Wie System**. Der Zeitzonenname jeder Zeile ist eine Liste, sodass sich jede Zeile, auch die erste,
   direkt an ihrer Stelle umstellen lässt. Die Zeilen lassen sich nach oben und unten verschieben, und die oberste
   wird am größten angezeigt. Eine Zeile zeigt **Folgetag** oder **Vortag**, wenn ihr Datum abweicht, und
   **Sommerzeit**, wenn zu diesem Zeitpunkt Sommerzeit gilt. Gibt es nichts umzurechnen, zeigen die Zeilen die
   aktuelle Uhrzeit in jeder Zeitzone.
5. Unter **Zuletzt** stehen die letzten acht Umrechnungen; ein Tippen auf eine davon füllt die Felder wieder aus.
   Eine ohne Datum steht für heute, in der Zeitzone, in der sie angegeben war.

## Einbinden in eine Seite

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Attribut | Standard | |
|---|---|---|
| `locale` | das nächstgelegene `lang`-Attribut | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanien) `es-419` (Lateinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; Tags wie `zh-TW` oder `pt-BR` werden passend zugeordnet |
| `value` | | ein Text, der beim Start umgerechnet wird |
| `no-history` | aus | speichert keine zuletzt umgerechneten Zeiten in `localStorage` |

- Hell oder dunkel kommt aus CSS `color-scheme`, standardmäßig aus der Einstellung des Geräts. Soll das Tool dem
  Dunkelmodus der Seite folgen, gib dem Element ein `color-scheme`:
  `time-zone-converter { color-scheme: inherit; }` übernimmt das der Seite, oder
  `time-zone-converter { color-scheme: dark; }`, solange die Seite dunkel ist. Browser ohne `light-dark()` (Chrome
  und Edge vor 123, Firefox vor 120, Safari vor 17.5) zeigen die hellen Farben.
- CSS-Custom-Properties: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- `localStorage` speichert die Zeitzonen der umgerechneten Uhrzeiten (`time-zone-converter:zones`), die in der
  Liste gewählte Zeitzone (`time-zone-converter:from`) und die zuletzt umgerechneten Zeiten
  (`time-zone-converter:recent`).
- Was jemand im Tool tut, wird als `time-zone-converter`-Event mit `bubbles` und `composed` gemeldet. Sein `detail`
  enthält nie den eingegebenen Text, das Datum oder die Uhrzeit:

  | `detail.type` | Gesendet | Weitere Felder |
  |---|---|---|
  | `open` | sobald das Element angezeigt wird | `count` – Zahl der Zeitzonen unter „Umgerechnete Uhrzeiten“ |
  | `convert` | wenn die Felder 1,5 Sekunden lang unverändert geblieben sind; dieselbe Uhrzeit einmal pro Seite | `method` (`paste` `example` `fields` `now` `recent`), `zone` (die Abkürzung wie angegeben, etwa `PT`, ein Offset wie `UTC+9` oder ein IANA-Name, wenn die Zeitzone aus der Liste gewählt oder als anderer Ort gelesen wurde), `reading` (`usual` `literal` `other`), wenn es eine Wahl gab, `count` |
  | `unread` | wenn ein eingefügter Text keine Uhrzeit oder keine Zeitzone liefert; jeder Text einmal | `result` (`no_time` `no_zone` `none`) |
  | `zones` | wenn unter „Umgerechnete Uhrzeiten“ eine Zeitzone hinzugefügt, geändert, verschoben oder gelöscht wird | `action` (`add` `change` `move` `remove`), `zone` (ein IANA-Name oder `system`), `count` |

  `EVENT_NAME` und der Typ `TimeZoneConverterEventDetail` werden exportiert.
- `load(text)` rechnet einen Text um, als wäre er eingefügt worden; `clear()` leert Text, Datum und Uhrzeit.

Eine Unterklasse kann das Tool selbst anordnen. `render()` besteht aus zwei Teilen – `renderTop()` (der Text sowie
Datum, Uhrzeit und Zeitzone, die er ausfüllt) und `renderBottom()` (die zuletzt umgerechneten Zeiten und die
umgerechneten Uhrzeiten) –, und jeder Teil bringt seine eigenen Abstände mit. So lassen sie sich neu
zusammensetzen, mit beliebigem Inhalt davor, dazwischen oder danach:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` registriert nichts, daher kann die Unterklasse den Namen `time-zone-converter` übernehmen. Ein
leerer Slot nimmt keinen Platz ein, und was darin steht, bekommt dieselben Abstände wie der Rest des Tools.

`renderActions()` zeichnet Schaltflächen am Ende der Titelzeile des oberen Teils – hier keine, sodass eine
Unterklasse dort eigene unterbringen kann. Eine Unterklasse, die mehr von der Antwort zeigt, liest `writtenTime`
(Datum, Uhrzeit und Zeitzone in den Feldern), `instantAt(now)` (den umgerechneten Zeitpunkt oder, solange es keinen
gibt, jetzt) und `resultZones` (die Zeitzonen der umgerechneten Uhrzeiten, die oberste zuerst) und nennt einen
Datumswechsel mit `shiftText()` in denselben Worten.

Auch die Bausteine werden exportiert und lassen sich ohne die Oberfläche nutzen:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` nimmt als optionales zweites Argument die Sprache der Lesenden. Sie entscheidet nur über
Datumsangaben aus reinen Zahlen: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` ergibt den 5. Dezember, ohne Sprache
den 12. Mai.

`readings()` liefert alle Lesarten einer Zeitzone (die übliche, wie angegeben, andere Orte), `otherMeanings()` die
anderen Orte, für die eine Abkürzung steht, und `isDaylightSaving()`, ob in einer Zeitzone zu einem Zeitpunkt
Sommerzeit gilt. Jede Funktion bekommt „jetzt“ als Argument und liest nie von sich aus die Uhr oder die Zeitzone
des Geräts.

## Aufbau

```
src/
├── core/       eine geschriebene Uhrzeit lesen und umrechnen, die Abkürzungen und ihre anderen Bedeutungen, localStorage (ohne Oberfläche)
├── i18n/       en (Ausgangstext), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         das Element <time-zone-converter> (Lit) – Sprache der Seite, Namen und Listen der Zeitzonen, zuletzt umgerechnete Zeiten, Events, Styles
├── index.ts    die öffentliche API; registriert nichts
└── auto.ts     der Einstiegspunkt des Bundles; registriert <time-zone-converter>
tests/          Vitest – jedes Format oben, Umrechnungen über Zeitumstellungen hinweg, die Kataloge, die Listen
docs/           diese READMEs
index.html      die Demoseite
LICENSES/       die Lizenz des Symbols ganz oben (CC BY-SA 4.0)
```

Jeder Katalog hat dieselben Schlüssel und Platzhalter wie `en.ts`; dafür sorgen die Typprüfung und die Tests. Jedes
Format, das das Tool liest, steht in `tests/parse.test.ts` und `tests/languages.test.ts`.

## Einschränkungen

- Englische Städtenamen („Seoul time“), Wörter wie „tomorrow“, ein Tag ohne Monat („the 25th at 10 AM“) und
  24-Stunden-Uhrzeiten ohne Doppelpunkt („1800“) werden nicht gelesen.
- Kleingeschriebene Abkürzungen werden nur direkt nach am oder pm gelesen („10am pst“): Nach einer
  24-Stunden-Uhrzeit sind „ist“ und „est“ oft deutsche oder französische Wörter.
- In einem englischen Text wird `12/15` ohne Jahr nicht als Datum gelesen, also auch „24/7“ nicht.
- Die Datums- und Uhrzeitfelder und ihre Pop-ups zeichnet der Browser in seiner eigenen Sprache, nicht in der der
  Seite.
- Zeitzonennamen unterscheiden sich von Browser zu Browser. Hat einer für eine Zeitzone an einem Datum keinen
  Namen, wird ein kürzerer Name oder die Stadt verwendet.

## Lizenz

MIT – siehe [LICENSE](../LICENSE). Das Symbol ganz oben: CC BY-SA 4.0 – siehe
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
