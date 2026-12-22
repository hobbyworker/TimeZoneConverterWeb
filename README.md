<p align="center"><img src=".github/icon.png" width="128" height="128" alt="App icon"></p>

<h1 align="center">Time zone converter for the web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/en/services/time-zone-converter/">Website</a> · <a href="https://hobbyworker.me/en/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><b>English</b> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.ar.md">العربية</a> · <a href="docs/README.de.md">Deutsch</a> · <a href="docs/README.es.md">Español (España)</a> · <a href="docs/README.es-419.md">Español (Latinoamérica)</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.hi.md">हिन्दी</a> · <a href="docs/README.id.md">Bahasa Indonesia</a> · <a href="docs/README.it.md">Italiano</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.nl.md">Nederlands</a> · <a href="docs/README.pl.md">Polski</a> · <a href="docs/README.pt-BR.md">Português (Brasil)</a> · <a href="docs/README.pt-PT.md">Português (Portugal)</a> · <a href="docs/README.ru.md">Русский</a> · <a href="docs/README.sv.md">Svenska</a> · <a href="docs/README.th.md">ไทย</a> · <a href="docs/README.tr.md">Türkçe</a> · <a href="docs/README.vi.md">Tiếng Việt</a> · <a href="docs/README.zh-Hans.md">简体中文</a> · <a href="docs/README.zh-Hant.md">繁體中文</a></p>

A web component that reads a time written for another time zone — "Tuesday, Dec. 15 at 10 a.m. PT" in an
overseas article or announcement — and tells you what time that is where you are, and in up to five time zones
of your choice. Paste the text and it fills in the date, time and time zone, or pick them yourself. It works
entirely in the browser with the browser's own `Intl`: no server, no time zone library, no requests.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/screenshot-dark.png">
    <img src=".github/screenshot.png" width="720" alt="Time Zone Converter with 'Tuesday, Dec. 15 at 10 a.m. PT' pasted in: the date, time and time zone fields filled in, 'in 3 days' beside the time zone, recent times, and the converted times in Central European, Korean and Eastern time">
  </picture>
</p>

| Written | Read as |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | English month names, with or without the year |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | day first, dotted and year-first dates |
| `12/15/2026 10:00 AM PST` | month first, as in the US; day first when the first number is over 12 |
| `05/12/2026 18:00 CET` | numbers only, with nothing else to tell: in the order of the page's language — 5 December in German, May 12 in English |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | dates, times and time zone names in all 22 languages of the tool |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | a time with no date: today in that time zone |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | UTC offsets and ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | time zone names written out |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | the start of a range, the first of two times |

It knows 71 abbreviations — UTC and GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST
and the rest — and works out daylight saving time from the date. Two cases are settled one way, said on screen,
and can be read another way with one tap:

- **An abbreviation out of season** — PST in July — is read as the local time there on that day (UTC−7), since
  many articles keep writing PST all summer. The time exactly as written (UTC−8) is one of the choices.
- **An abbreviation with more than one meaning** is read the usual way: CST as US Central, IST as India, BST as
  British Summer Time, AST as Atlantic, EST as US Eastern and PST as US Pacific. China and Cuba, Israel and
  Ireland, Bangladesh, Arabia, eastern Australia and the Philippines are offered instead. A name written out in
  full ("Central Standard Time") is taken at its word.

<p align="center"><img src=".github/readings.png" width="720" alt="'July 4, 10 AM PST' pasted in: a note that PST isn't in use there in July, with the choices Pacific Daylight Time (UTC−7), UTC−8 (as written) and Philippine Standard Time (UTC+8), and the converted times marked Daylight saving"></p>

The tool is available in 22 languages — English, Korean, Japanese, Chinese (Simplified and Traditional),
German, Spanish (Spain and Latin America), French, Italian, Portuguese (Portugal and Brazil), Dutch, Swedish,
Polish, Russian, Turkish, Arabic, Hindi, Thai, Indonesian and Vietnamese — and follows the language of the
page it sits in. Other languages get English. Time zone names, dates and weekdays come from the browser in
each language. Its colours follow the device's light or dark setting, or the page's own when the page passes
it on.

The source in this repository is MIT licensed. The icon at the top is shown for reference: it is not covered by the
MIT license but by CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](LICENSES/CC-BY-SA-4.0.txt)), and builds from this
repository don't include it.

## Try it

Time Zone Converter runs on [hobbyworker.me](https://hobbyworker.me/en/services/time-zone-converter/), in all
22 languages. That page also shows a time zone map, which is not part of this repository.

## Requirements

- A current browser: Chrome or Edge 111 or later, Safari 16.4 or later, Firefox 113 or later.
- Nothing is contacted. The tool makes no requests and uses no inline scripts or styles, so a Content Security
  Policy only has to allow the module itself.

## Building

```sh
npm install
npm run dev     # the demo page on port 5317, with language and theme switches
npm test        # unit tests (Vitest)
npm run build   # dist/time-zone-converter.js, its source map and THIRD_PARTY_LICENSES.txt
```

Building and testing have been checked with Node.js 24.

`dist/time-zone-converter.js` is a single ES module that includes Lit and registers `<time-zone-converter>`
when it loads. Ship `THIRD_PARTY_LICENSES.txt` with it.

## Using it

1. Paste a time as the article writes it — the whole sentence is fine. The date, time and time zone fields
   fill in as you type. A text that names no time zone keeps the one already chosen, since many pages name
   the zone only once. **Examples**, at the end of the line under the text box, has a few texts to try.
2. Or fill in the fields yourself: the browser's own date and time fields, **Now**, and a time zone list
   that starts with the common ones, written like "Los Angeles (PST/PDT)", followed by the other time zones
   the browser knows. The answer is always worked out from the fields, so any of them can be changed after
   pasting. Beside the time zone, the tool says how far that moment is from now — "in 3 days", "5 hours
   ago" — in the page's language.
3. When the time zone could be read another way, the choices appear under the fields. A note also says
   when the text had no date (today there was used) or no time zone (the one in the list was used).
4. **Converted times** shows that moment in up to five time zones — at first only the device's, **Follow
   System**. Each row's time zone name is a list, so any row, the first one too, can be switched where it
   is. Rows move up and down, and the top one is shown largest. A row says **Next day** or **Previous day**
   when its date differs, and **Daylight saving** when daylight saving time is in effect at that moment.
   With nothing to convert, the rows show the current time in each zone.
5. **Recent** keeps the last eight conversions; tapping one fills in the fields again. One without a date
   means today, wherever it was written.

## Using it in a page

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Attribute | Default | |
|---|---|---|
| `locale` | the nearest `lang` attribute | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spain) `es-419` (Latin America) `fr` `pt` (Portugal) `pt-br` (Brazil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags such as `zh-TW` or `pt-BR` are mapped |
| `value` | | a text to convert at start |
| `no-history` | off | keeps no recent times in `localStorage` |

- Light or dark comes from CSS `color-scheme`, the device's setting by default. To follow the page's dark
  mode, give the element one: `time-zone-converter { color-scheme: inherit; }` takes the page's, or
  `time-zone-converter { color-scheme: dark; }` while the page is dark. Browsers without `light-dark()`
  (Chrome and Edge before 123, Firefox before 120, Safari before 17.5) show the light colours.
- CSS custom properties: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- `localStorage` keeps the converted times' zones (`time-zone-converter:zones`), the zone chosen in the list
  (`time-zone-converter:from`) and recent times (`time-zone-converter:recent`).
- What the reader does goes out as a bubbling, composed `time-zone-converter` event. Its `detail` never holds
  the text, date or time they wrote:

  | `detail.type` | Sent | Other fields |
  |---|---|---|
  | `open` | once the element is shown | `count` — time zones in Converted times |
  | `convert` | when the fields have stayed the same for 1.5 seconds; the same time once per page | `method` (`paste` `example` `fields` `now` `recent`), `zone` (the abbreviation as written, such as `PT`, an offset such as `UTC+9`, or an IANA name when picked from the list or read as another place), `reading` (`usual` `literal` `other`) when there was a choice, `count` |
  | `unread` | when a pasted text gives no time or no time zone; each text once | `result` (`no_time` `no_zone` `none`) |
  | `zones` | when a time zone is added, changed, moved or deleted in Converted times | `action` (`add` `change` `move` `remove`), `zone` (an IANA name, or `system`), `count` |

  `EVENT_NAME` and the `TimeZoneConverterEventDetail` type are exported.
- `load(text)` converts a text as if it had been pasted in; `clear()` empties the text, date and time.

A subclass can lay the tool out itself. `render()` is made of two parts — `renderTop()` (the text, and the
date, time and time zone it fills) and `renderBottom()` (recent times and the converted times) — and each part
brings its own spacing, so they can be put back together with anything before, between or after them:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` registers nothing, so the subclass can take the `time-zone-converter` name. An empty slot takes
no room, and whatever goes in it is spaced like the rest of the tool.

`renderActions()` draws buttons at the end of the top part's title line — none here, so a subclass can put its
own there. A subclass that shows more of the answer reads `writtenTime` (the date, time and time zone in the
fields), `instantAt(now)` (the moment converted, or now while there is none) and `resultZones` (the converted
times' zones, top first), and says a change of date with `shiftText()` in the same words.

The building blocks are exported too, for use without the interface:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` takes the reader's language as an optional second argument. It only settles dates written in
numbers: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` reads 5 December, and without a language May 12.

`readings()` gives every way to read a time zone (the usual one, as written, other places), `otherMeanings()`
the other places an abbreviation stands for, and `isDaylightSaving()` whether a zone is on daylight saving time
at a moment. Every function takes "now" as an argument and never reads the clock or the device's time zone by
itself.

## Structure

```
src/
├── core/       reading a written time, converting it, the abbreviations and their other meanings, localStorage (no interface)
├── i18n/       en (source), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         the <time-zone-converter> element (Lit) — the page's language, time zone names and lists, recent times, events, styles
├── index.ts    the public API; registers nothing
└── auto.ts     the bundle's entry point; registers <time-zone-converter>
tests/          Vitest — every format above, conversions across daylight saving changes, the catalogs, the lists
docs/           these READMEs
index.html      the demo page
LICENSES/       the licence of the icon at the top (CC BY-SA 4.0)
```

Every catalog has the same keys and placeholders as `en.ts`; the type checker and the tests make sure of it.
Every format it reads is in `tests/parse.test.ts` and `tests/languages.test.ts`.

## Limitations

- City names in English ("Seoul time"), words like "tomorrow", a day without its month ("the 25th at 10 AM") and
  24-hour times without a colon ("1800") aren't read.
- Small-letter abbreviations are read only right after am or pm ("10am pst"): after a 24-hour time, "ist" and
  "est" are often German or French words.
- In an English text, `12/15` without a year isn't read as a date, so "24/7" isn't one either.
- The browser draws the date and time fields, and their pop-ups, in its own language rather than the page's.
- Time zone names vary from browser to browser. When one has no name for a zone at a date, a shorter name or
  the city is used.

## License

MIT — see [LICENSE](LICENSE). The icon at the top: CC BY-SA 4.0 — see [LICENSES/CC-BY-SA-4.0.txt](LICENSES/CC-BY-SA-4.0.txt).
