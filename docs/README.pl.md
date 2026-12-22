<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikona aplikacji"></p>

<h1 align="center">Konwerter stref czasowych w przeglądarce</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pl/services/time-zone-converter/">Strona</a> · <a href="https://hobbyworker.me/pl/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <b>Polski</b> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponent webowy, który odczytuje godzinę zapisaną dla innej strefy czasowej — „Tuesday, Dec. 15 at 10 a.m. PT”
w zagranicznym artykule lub ogłoszeniu — i podaje, która to godzina tam, gdzie jesteś, a także w maksymalnie pięciu
wybranych strefach czasowych. Wklej tekst, a data, godzina i strefa czasowa wypełnią się same, albo wybierz je
samodzielnie. Działa w całości w przeglądarce, korzystając z jej własnego `Intl`: bez serwera, bez biblioteki stref
czasowych, bez żadnych żądań.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Konwerter stref czasowych z wklejonym tekstem „Tuesday, Dec. 15 at 10 a.m. PT”: wypełnione pola daty, godziny i strefy czasowej, „in 3 days” obok strefy czasowej, ostatnie godziny oraz przeliczony czas w strefie środkowoeuropejskiej, koreańskiej i wschodnioamerykańskiej">
  </picture>
</p>

| Zapis | Odczytywany jako |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | angielskie nazwy miesięcy, z rokiem lub bez |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | najpierw dzień, daty z kropkami i daty zaczynające się od roku |
| `12/15/2026 10:00 AM PST` | najpierw miesiąc, jak w USA; najpierw dzień, gdy pierwsza liczba jest większa niż 12 |
| `05/12/2026 18:00 CET` | same liczby i żadnej innej wskazówki: w kolejności języka strony — po niemiecku 5 grudnia, po angielsku 12 maja |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | daty, godziny i nazwy stref czasowych we wszystkich 22 językach narzędzia |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | godzina bez daty: dzisiaj w tej strefie czasowej |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | przesunięcia względem UTC i ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | pełne nazwy stref czasowych |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | początek przedziału, pierwsza z dwóch godzin |

Narzędzie zna 71 skrótów — UTC i GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST i inne —
i ustala czas letni na podstawie daty. Dwa przypadki rozstrzyga w określony sposób, informuje o tym na ekranie
i pozwala jednym dotknięciem odczytać je inaczej:

- **Skrót poza swoim sezonem** — PST w lipcu — jest odczytywany jako czas lokalny w tamtym miejscu w tym dniu (UTC−7),
  bo wiele artykułów pisze PST przez całe lato. Godzina dokładnie w zapisanej postaci (UTC−8) jest jedną z opcji.
- **Skrót o kilku znaczeniach** jest odczytywany w zwykły sposób: CST jako czas centralny USA, IST jako czas indyjski,
  BST jako brytyjski czas letni, AST jako czas atlantycki, EST jako czas wschodni USA, a PST jako czas pacyficzny USA.
  Jako alternatywy proponowane są Chiny i Kuba, Izrael i Irlandia, Bangladesz, Arabia, wschodnia Australia oraz
  Filipiny. Nazwa zapisana w całości („Central Standard Time”) jest brana dosłownie.

<p align="center"><img src="../.github/readings.png" width="720" alt="Wklejony tekst „July 4, 10 AM PST”: komunikat, że PST nie obowiązuje tam w lipcu, z opcjami czas pacyficzny letni (UTC−7), UTC−8 (dosłownie) i filipiński czas standardowy (UTC+8), oraz przeliczony czas oznaczony jako „Czas letni”"></p>

Narzędzie jest dostępne w 22 językach — angielskim, koreańskim, japońskim, chińskim (uproszczonym
i tradycyjnym), niemieckim, hiszpańskim (europejskim i latynoamerykańskim), francuskim, włoskim,
portugalskim (europejskim i brazylijskim), niderlandzkim, szwedzkim, polskim, rosyjskim, tureckim,
arabskim, hindi, tajskim, indonezyjskim i wietnamskim — i używa języka strony, na której się znajduje.
W pozostałych językach wyświetla się po angielsku. Nazwy stref czasowych, daty i dni tygodnia w każdym języku podaje
sama przeglądarka. Jasny lub ciemny wygląd zależy od ustawienia urządzenia albo od trybu ciemnego strony, jeśli strona
go przekaże.

Kod źródłowy w tym repozytorium jest objęty licencją MIT. Ikona na górze jest pokazana wyłącznie poglądowo: nie
obejmuje jej licencja MIT, lecz CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), i nie ma
jej w kompilacjach zbudowanych z tego repozytorium.

## Wypróbuj

Konwerter stref czasowych działa na [hobbyworker.me](https://hobbyworker.me/pl/services/time-zone-converter/) we
wszystkich 22 językach. Ta strona pokazuje też mapę stref czasowych, która nie jest częścią tego repozytorium.

## Wymagania

- Aktualna przeglądarka: Chrome lub Edge od wersji 111, Safari od wersji 16.4, Firefox od wersji 113.
- Narzędzie nie łączy się z niczym. Nie wysyła żadnych żądań i nie używa skryptów ani stylów inline, więc Content
  Security Policy musi zezwalać tylko na sam moduł.

## Budowanie

```sh
npm install
npm run dev     # strona demonstracyjna na porcie 5317 z przełącznikami języka i motywu
npm test        # testy jednostkowe (Vitest)
npm run build   # dist/time-zone-converter.js, jego mapa źródeł i THIRD_PARTY_LICENSES.txt
```

Budowanie i testy sprawdzono w Node.js 24.

`dist/time-zone-converter.js` to pojedynczy moduł ES, który zawiera Lit i po załadowaniu rejestruje
`<time-zone-converter>`. Rozpowszechniaj go razem z `THIRD_PARTY_LICENSES.txt`.

## Korzystanie

1. Wklej godzinę tak, jak zapisano ją w artykule — może to być całe zdanie. Pola daty, godziny i strefy czasowej
   wypełniają się w trakcie pisania. Jeśli tekst nie podaje strefy czasowej, zostaje ta już wybrana, bo wiele stron
   podaje strefę tylko raz. Przycisk **Przykłady** na końcu wiersza pod polem tekstowym podsuwa kilka tekstów do
   wypróbowania.
2. Możesz też wypełnić pola samodzielnie: wbudowane pola daty i godziny przeglądarki, **Teraz** oraz listę stref
   czasowych, która zaczyna się od popularnych, zapisanych jako „Los Angeles (PST/PDT)”, a dalej zawiera pozostałe
   strefy czasowe znane przeglądarce. Wynik zawsze jest liczony z pól, więc po wklejeniu każde z nich można jeszcze
   zmienić. Obok strefy czasowej narzędzie podaje, jak daleko od teraz jest ten moment — „za 3 dni”,
   „5 godzin temu” — w języku strony.
3. Gdy strefę czasową można odczytać inaczej, pod polami pojawiają się opcje. Komunikat informuje też, gdy w tekście nie
   było daty (przyjęto dzisiejszą datę w tamtym miejscu) albo strefy czasowej (przyjęto strefę wybraną z listy).
4. **Przeliczony czas** pokazuje ten moment w maksymalnie pięciu strefach czasowych — na początku tylko w strefie
   urządzenia, **Zgodnie z systemem**. Nazwa strefy w każdym wierszu to lista, więc każdy wiersz, także pierwszy, można
   przełączyć na miejscu. Wiersze można przenosić w górę i w dół, a górny jest wyświetlany największą czcionką. Wiersz
   pokazuje **Następny dzień** lub **Poprzedni dzień**, gdy data jest inna, oraz **Czas letni**, gdy w tym momencie obowiązuje
   czas letni. Gdy nie ma czego przeliczać, wiersze pokazują bieżący czas w każdej strefie.
5. **Ostatnie** przechowuje osiem ostatnich przeliczeń; dotknięcie jednego z nich ponownie wypełnia pola. Przeliczenie
   bez daty oznacza dzisiaj w strefie, w której zapisano godzinę.

## Osadzanie na stronie

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Atrybut | Domyślnie | |
|---|---|---|
| `locale` | najbliższy atrybut `lang` | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Hiszpania) `es-419` (Ameryka Łacińska) `fr` `pt` (Portugalia) `pt-br` (Brazylia) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tagi takie jak `zh-TW` czy `pt-BR` są przypisywane do odpowiedniego języka |
| `value` | | tekst do przeliczenia na starcie |
| `no-history` | wyłączony | nie zapisuje ostatnich godzin w `localStorage` |

- Jasny lub ciemny wygląd wynika z CSS `color-scheme`, domyślnie z ustawienia urządzenia. Aby narzędzie
  podążało za trybem ciemnym strony, nadaj elementowi `color-scheme`:
  `time-zone-converter { color-scheme: inherit; }` przejmuje ustawienie strony, można też podać
  `time-zone-converter { color-scheme: dark; }`, gdy strona jest ciemna. Przeglądarki bez `light-dark()` (Chrome
  i Edge przed 123, Firefox przed 120, Safari przed 17.5) pokazują jasne kolory.
- Właściwości niestandardowe CSS: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- `localStorage` przechowuje strefy przeliczonego czasu (`time-zone-converter:zones`), strefę wybraną z listy
  (`time-zone-converter:from`) i ostatnie godziny (`time-zone-converter:recent`).
- To, co robi czytelnik, jest przekazywane na zewnątrz jako zdarzenie `time-zone-converter` z włączonymi `bubbles`
  i `composed`. Jego `detail` nigdy nie zawiera tekstu, daty ani godziny, które czytelnik wpisał:

  | `detail.type` | Kiedy jest wysyłane | Inne pola |
  |---|---|---|
  | `open` | gdy element zostanie pokazany | `count` — liczba stref czasowych w sekcji „Przeliczony czas” |
  | `convert` | gdy pola pozostają bez zmian przez 1,5 sekundy; ta sama godzina raz na stronę | `method` (`paste` `example` `fields` `now` `recent`), `zone` (skrót w zapisanej postaci, np. `PT`, przesunięcie, np. `UTC+9`, albo nazwa IANA, gdy strefę wybrano z listy lub odczytano jako inne miejsce), `reading` (`usual` `literal` `other`), gdy był wybór, `count` |
  | `unread` | gdy wklejony tekst nie podaje godziny lub strefy czasowej; każdy tekst raz | `result` (`no_time` `no_zone` `none`) |
  | `zones` | gdy w sekcji „Przeliczony czas” strefa czasowa zostanie dodana, zmieniona, przeniesiona lub usunięta | `action` (`add` `change` `move` `remove`), `zone` (nazwa IANA albo `system`), `count` |

  Eksportowane są `EVENT_NAME` i typ `TimeZoneConverterEventDetail`.
- `load(text)` przelicza tekst tak, jakby został wklejony; `clear()` czyści tekst, datę i godzinę.

Podklasa może sama ułożyć narzędzie. `render()` składa się z dwóch części — `renderTop()` (tekst oraz data, godzina
i strefa czasowa, które on wypełnia) oraz `renderBottom()` (ostatnie godziny i przeliczony czas) — a każda część ma
własne odstępy, więc można je złożyć z powrotem z czymkolwiek przed nimi, pomiędzy lub po nich:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` niczego nie rejestruje, więc podklasa może przejąć nazwę `time-zone-converter`. Pusty slot nie zajmuje
miejsca, a to, co się w nim umieści, ma takie same odstępy jak reszta narzędzia.

`renderActions()` rysuje przyciski na końcu wiersza tytułu górnej części — tutaj żadnych, więc podklasa może umieścić
tam własne. Podklasa, która pokazuje więcej z wyniku, odczytuje `writtenTime` (datę, godzinę i strefę czasową z pól),
`instantAt(now)` (przeliczony moment albo chwilę obecną, dopóki go nie ma) i `resultZones` (strefy przeliczonego czasu, od
górnej), a zmianę daty opisuje tymi samymi słowami za pomocą `shiftText()`.

Eksportowane są też elementy składowe, do użycia bez interfejsu:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` przyjmuje jako opcjonalny drugi argument język czytelnika. Rozstrzyga on tylko daty zapisane
samymi liczbami: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` daje 5 grudnia, a bez języka 12 maja.

`readings()` podaje wszystkie sposoby odczytania strefy czasowej (zwykły, dosłowny, inne miejsca), `otherMeanings()` —
inne miejsca, które oznacza dany skrót, a `isDaylightSaving()` — czy w danej strefie w danym momencie obowiązuje czas
letni. Każda funkcja przyjmuje „teraz” jako argument i nigdy sama nie odczytuje zegara ani strefy czasowej urządzenia.

## Struktura

```
src/
├── core/       odczyt zapisanej godziny, przeliczanie, skróty i ich inne znaczenia, localStorage (bez interfejsu)
├── i18n/       en (źródło), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         element <time-zone-converter> (Lit) — język strony, nazwy i listy stref czasowych, ostatnie godziny, zdarzenia, style
├── index.ts    publiczne API; niczego nie rejestruje
└── auto.ts     punkt wejścia bundla; rejestruje <time-zone-converter>
tests/          Vitest — wszystkie formaty powyżej, przeliczenia przy zmianach czasu letniego, katalogi, listy
docs/           te pliki README
index.html      strona demonstracyjna
LICENSES/       licencja ikony na górze (CC BY-SA 4.0)
```

Każdy katalog ma te same klucze i symbole zastępcze co `en.ts`; pilnują tego kontrola typów i testy. Wszystkie
odczytywane formaty są w `tests/parse.test.ts` i `tests/languages.test.ts`.

## Ograniczenia

- Nie są odczytywane angielskie nazwy miast („Seoul time”), słowa w rodzaju „tomorrow”, dzień bez miesiąca („the 25th
  at 10 AM”) ani godziny w formacie 24-godzinnym bez dwukropka („1800”).
- Skróty pisane małymi literami są odczytywane tylko tuż po am lub pm („10am pst”): po godzinie w formacie
  24-godzinnym „ist” i „est” to często niemieckie lub francuskie słowa.
- W tekście angielskim `12/15` bez roku nie jest odczytywane jako data, więc „24/7” też nie.
- Przeglądarka rysuje pola daty i godziny oraz ich okienka we własnym języku, a nie w języku strony.
- Nazwy stref czasowych różnią się w zależności od przeglądarki. Gdy przeglądarka nie ma nazwy dla strefy w danym dniu,
  używana jest krótsza nazwa albo miasto.

## Licencja

MIT — zobacz [LICENSE](../LICENSE). Ikona na górze: CC BY-SA 4.0 — zobacz
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
