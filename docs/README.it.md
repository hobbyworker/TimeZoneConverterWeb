<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icona dell’app"></p>

<h1 align="center">Convertitore di fusi orari per il web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/it/services/time-zone-converter/">Sito web</a> · <a href="https://hobbyworker.me/it/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contatti</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <b>Italiano</b> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web che legge un orario scritto per un altro fuso orario – “Tuesday, Dec. 15 at 10 a.m. PT” in un
articolo o in un annuncio dall’estero – e ti dice a che ora corrisponde da te e in un massimo di cinque fusi orari
a tua scelta. Incolla il testo e il componente compila data, ora e fuso orario; oppure sceglili tu. Funziona
interamente nel browser, con l’`Intl` del browser stesso: niente server, niente libreria di fusi orari, nessuna
richiesta.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Il convertitore di fusi orari con “Tuesday, Dec. 15 at 10 a.m. PT” incollato: i campi di data, ora e fuso orario compilati, “in 3 days” accanto al fuso orario, gli orari recenti e gli orari convertiti nell’ora dell’Europa centrale, della Corea e della costa orientale degli USA">
  </picture>
</p>

| Scritto | Letto come |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | nomi dei mesi in inglese, con o senza anno |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | giorno per primo, date con i punti e con l’anno per primo |
| `12/15/2026 10:00 AM PST` | mese per primo, come negli USA; giorno per primo quando il primo numero supera 12 |
| `05/12/2026 18:00 CET` | solo numeri e nessun altro indizio: nell’ordine della lingua della pagina – 5 dicembre in tedesco, 12 maggio in inglese |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | date, orari e nomi dei fusi orari in tutte le 22 lingue dello strumento |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | un orario senza data: oggi in quel fuso orario |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | offset UTC e ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | nomi dei fusi orari scritti per esteso |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | l’inizio di un intervallo, il primo di due orari |

Conosce 71 abbreviazioni – UTC e GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST e le
altre – e ricava l’ora legale dalla data. Due casi vengono risolti in un modo preciso, segnalato sullo schermo, e
con un tocco si possono leggere in un altro modo:

- **Un’abbreviazione fuori stagione** – PST a luglio – viene letta come l’ora locale in vigore lì quel giorno
  (UTC−7), perché molti articoli continuano a scrivere PST per tutta l’estate. L’orario esattamente come scritto
  (UTC−8) è una delle scelte.
- **Un’abbreviazione con più di un significato** viene letta nel modo consueto: CST come ora centrale degli USA,
  IST come India, BST come ora legale britannica, AST come ora dell’Atlantico, EST come ora orientale degli USA e
  PST come ora del Pacifico degli USA. In alternativa vengono proposti Cina e Cuba, Israele e Irlanda, Bangladesh,
  Arabia, Australia orientale e Filippine. Un nome scritto per esteso (“Central Standard Time”) viene preso alla
  lettera.

<p align="center"><img src="../.github/readings.png" width="720" alt="“July 4, 10 AM PST” incollato: una nota avvisa che a luglio lì PST non è in uso, con le scelte Ora legale del Pacifico USA (UTC−7), UTC−8 (come scritto) e Ora standard delle Filippine (UTC+8), e gli orari convertiti contrassegnati con “Ora legale”"></p>

Lo strumento è disponibile in 22 lingue – inglese, coreano, giapponese, cinese (semplificato e tradizionale),
tedesco, spagnolo (di Spagna e dell’America Latina), francese, italiano, portoghese (del Portogallo e del Brasile),
olandese, svedese, polacco, russo, turco, arabo, hindi, thailandese, indonesiano e vietnamita – e segue la lingua
della pagina in cui si trova. Nelle altre lingue appare in inglese. I nomi dei fusi orari, le date e i giorni della
settimana li fornisce il browser in ciascuna lingua. Chiaro o scuro segue l’impostazione del dispositivo, oppure la
modalità scura della pagina quando la pagina gliela passa.

Il codice sorgente di questo repository è distribuito con licenza MIT. L’icona in alto è mostrata solo a titolo
illustrativo: non è coperta dalla licenza MIT ma dalla licenza CC BY-SA 4.0
([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), e non è inclusa nelle build ottenute da questo
repository.

## Provalo

Il convertitore di fusi orari è disponibile su
[hobbyworker.me](https://hobbyworker.me/it/services/time-zone-converter/), in tutte le 22 lingue. Quella pagina
mostra anche una mappa dei fusi orari, che non fa parte di questo repository.

## Requisiti

- Un browser recente: Chrome o Edge dalla versione 111, Safari dalla 16.4, Firefox dalla 113.
- Non viene contattato nessun server. Lo strumento non fa richieste e non usa script né stili inline, quindi a una
  Content Security Policy basta consentire il modulo stesso.

## Compilazione

```sh
npm install
npm run dev     # la pagina demo sulla porta 5317, con i selettori di lingua e tema
npm test        # test unitari (Vitest)
npm run build   # dist/time-zone-converter.js, la sua source map e THIRD_PARTY_LICENSES.txt
```

Compilazione e test sono stati verificati con Node.js 24.

`dist/time-zone-converter.js` è un unico modulo ES che include Lit e registra `<time-zone-converter>` al
caricamento. Distribuiscilo insieme a `THIRD_PARTY_LICENSES.txt`.

## Utilizzo

1. Incolla un orario così come lo scrive l’articolo – va bene anche la frase intera. I campi di data, ora e fuso
   orario si compilano mentre scrivi. Un testo che non indica un fuso orario mantiene quello già scelto, perché
   molte pagine nominano il fuso una volta sola. Il pulsante **Esempi**, alla fine della riga sotto la casella di
   testo, propone alcuni testi da provare.
2. Oppure compila i campi tu: i campi di data e ora del browser, **Adesso** e un elenco di fusi orari che comincia
   con quelli comuni, scritti come “Los Angeles (PST/PDT)”, seguiti dagli altri fusi orari che il browser conosce.
   La risposta viene sempre calcolata dai campi, quindi dopo aver incollato si può cambiare uno qualsiasi di essi.
   Accanto al fuso orario lo strumento indica quanto dista quel momento da ora – “tra 3 giorni”, “5 ore fa” – nella
   lingua della pagina.
3. Quando il fuso orario si può leggere in un altro modo, le scelte compaiono sotto i campi. Una nota segnala anche
   quando il testo non aveva una data (è stata usata quella di oggi sul posto) o un fuso orario (è stato usato
   quello dell’elenco).
4. La sezione **Orari convertiti** mostra quel momento in un massimo di cinque fusi orari – all’inizio solo quello
   del dispositivo, **Come il sistema**. Il nome del fuso orario di ogni riga è un elenco, quindi qualsiasi riga,
   anche la prima, si può cambiare lì dov’è. Le righe si spostano su e giù, e quella in alto è mostrata più grande.
   Una riga indica **Giorno dopo** o **Giorno prima** quando la sua data è diversa, e **Ora legale** quando in quel
   momento è in vigore l’ora legale. Se non c’è niente da convertire, le righe mostrano l’ora attuale in ogni fuso.
5. **Recenti** conserva le ultime otto conversioni; toccandone una, i campi si compilano di nuovo. Una senza data
   vale per oggi, nel fuso in cui era scritta.

## Utilizzo in una pagina

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Attributo | Predefinito | |
|---|---|---|
| `locale` | l’attributo `lang` più vicino | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spagna) `es-419` (America Latina) `fr` `pt` (Portogallo) `pt-br` (Brasile) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; i tag come `zh-TW` o `pt-BR` vengono ricondotti alla lingua corrispondente |
| `value` | | un testo da convertire all’avvio |
| `no-history` | disattivato | non conserva gli orari recenti in `localStorage` |

- Chiaro o scuro viene da `color-scheme` di CSS: di norma segue l’impostazione del dispositivo. Per seguire la
  modalità scura della pagina, dai all’elemento un `color-scheme`: `time-zone-converter { color-scheme: inherit; }`
  prende quello della pagina, oppure `time-zone-converter { color-scheme: dark; }` finché la pagina è scura. I
  browser senza `light-dark()` (Chrome ed Edge prima della 123, Firefox prima della 120, Safari prima della 17.5)
  mostrano i colori chiari.
- Proprietà personalizzate CSS: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- `localStorage` conserva i fusi orari degli orari convertiti (`time-zone-converter:zones`), il fuso scelto
  nell’elenco (`time-zone-converter:from`) e gli orari recenti (`time-zone-converter:recent`).
- Ciò che fa l’utente viene segnalato con un evento `time-zone-converter` con `bubbles` e `composed`. Il suo
  `detail` non contiene mai il testo, la data o l’ora che ha scritto:

  | `detail.type` | Inviato | Altri campi |
  |---|---|---|
  | `open` | una volta mostrato l’elemento | `count` – i fusi orari in “Orari convertiti” |
  | `convert` | quando i campi restano invariati per 1,5 secondi; lo stesso orario una volta per pagina | `method` (`paste` `example` `fields` `now` `recent`), `zone` (l’abbreviazione come scritta, ad esempio `PT`, un offset come `UTC+9`, oppure un nome IANA quando il fuso è stato scelto dall’elenco o letto come un altro luogo), `reading` (`usual` `literal` `other`) quando c’era una scelta, `count` |
  | `unread` | quando un testo incollato non dà un orario o un fuso orario; una volta per testo | `result` (`no_time` `no_zone` `none`) |
  | `zones` | quando in “Orari convertiti” si aggiunge, cambia, sposta o elimina un fuso orario | `action` (`add` `change` `move` `remove`), `zone` (un nome IANA, o `system`), `count` |

  Sono esportati `EVENT_NAME` e il tipo `TimeZoneConverterEventDetail`.
- `load(text)` converte un testo come se fosse stato incollato; `clear()` svuota testo, data e ora.

Una sottoclasse può disporre lo strumento a modo suo. `render()` è composto da due parti – `renderTop()` (il testo,
e la data, l’ora e il fuso orario che compila) e `renderBottom()` (gli orari recenti e gli orari convertiti) – e
ogni parte porta con sé la propria spaziatura, quindi si possono ricomporre con qualsiasi cosa prima, in mezzo o
dopo:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` non registra nulla, quindi la sottoclasse può usare il nome `time-zone-converter`. Uno slot vuoto
non occupa spazio e ciò che ci metti dentro ha la stessa spaziatura del resto dello strumento.

`renderActions()` disegna pulsanti alla fine della riga del titolo della parte superiore – qui nessuno, così una
sottoclasse può metterci i propri. Una sottoclasse che mostra di più della risposta legge `writtenTime` (data, ora
e fuso orario nei campi), `instantAt(now)` (il momento convertito, o adesso finché non ce n’è uno) e `resultZones`
(i fusi orari degli orari convertiti, dall’alto in basso), e indica un cambio di data con `shiftText()` con le
stesse parole.

Sono esportati anche i blocchi di base, da usare senza l’interfaccia:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` accetta come secondo argomento facoltativo la lingua di chi legge. Serve solo per le date scritte
con soli numeri: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` dà il 5 dicembre e, senza lingua, il 12 maggio.

`readings()` dà tutti i modi di leggere un fuso orario (quello consueto, come scritto, altri luoghi),
`otherMeanings()` gli altri luoghi che un’abbreviazione può indicare, e `isDaylightSaving()` se in un fuso è in
vigore l’ora legale in un dato momento. Ogni funzione riceve “adesso” come argomento e non legge mai da sola
l’orologio o il fuso orario del dispositivo.

## Struttura

```
src/
├── core/       lettura e conversione di un orario scritto, le abbreviazioni e i loro altri significati, localStorage (senza interfaccia)
├── i18n/       en (testo originale), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         l’elemento <time-zone-converter> (Lit) – lingua della pagina, nomi ed elenchi dei fusi orari, orari recenti, eventi, stili
├── index.ts    l’API pubblica; non registra nulla
└── auto.ts     il punto d’ingresso del bundle; registra <time-zone-converter>
tests/          Vitest – tutti i formati qui sopra, conversioni a cavallo dei cambi dell’ora legale, i cataloghi, gli elenchi
docs/           questi README
index.html      la pagina demo
LICENSES/       la licenza dell’icona in alto (CC BY-SA 4.0)
```

Ogni catalogo ha le stesse chiavi e gli stessi segnaposto di `en.ts`; il controllo dei tipi e i test lo
garantiscono. Tutti i formati che lo strumento legge sono in `tests/parse.test.ts` e `tests/languages.test.ts`.

## Limiti

- Non vengono letti i nomi di città in inglese (“Seoul time”), parole come “tomorrow”, un giorno senza il mese (“the
  25th at 10 AM”) e gli orari a 24 ore senza i due punti (“1800”).
- Le abbreviazioni in minuscolo vengono lette solo subito dopo am o pm (“10am pst”): dopo un orario a 24 ore, “ist”
  ed “est” sono spesso parole tedesche o francesi.
- In un testo inglese, `12/15` senza anno non viene letto come data, quindi nemmeno “24/7”.
- Il browser disegna i campi di data e ora, e i loro pop-up, nella propria lingua anziché in quella della pagina.
- I nomi dei fusi orari variano da browser a browser. Quando uno non ha un nome per un fuso in una certa data, si
  usa un nome più breve o la città.

## Licenza

MIT – vedi [LICENSE](../LICENSE). L’icona in alto: CC BY-SA 4.0 – vedi
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
