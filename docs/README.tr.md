<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Uygulama simgesi"></p>

<h1 align="center">Web için saat dilimi dönüştürücü</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/tr/services/time-zone-converter/">Web sitesi</a> · <a href="https://hobbyworker.me/tr/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">İletişim</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <b>Türkçe</b> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Başka bir saat dilimine göre yazılmış bir saati (yurt dışındaki bir makalede ya da duyuruda geçen “Tuesday, Dec. 15 at
10 a.m. PT” gibi) okuyup bunun bulunduğunuz yerde ve seçtiğiniz en fazla beş saat diliminde kaça denk geldiğini
söyleyen bir web bileşeni. Metni yapıştırın; tarih, saat ve saat dilimi doldurulur. Dilerseniz bunları kendiniz de
seçebilirsiniz. Tamamen tarayıcıda, tarayıcının kendi `Intl` API’siyle çalışır: sunucu, saat dilimi kütüphanesi ya da
herhangi bir istek yoktur.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="“Tuesday, Dec. 15 at 10 a.m. PT” yapıştırılmış Saat Dilimi Dönüştürücü: doldurulmuş tarih, saat ve saat dilimi alanları, saat diliminin yanında “in 3 days”, son kullanılanlar ve Orta Avrupa, Kore ve Kuzey Amerika Doğu saatine göre dönüştürülen saatler">
  </picture>
</p>

| Yazılan | Nasıl okunur |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | İngilizce ay adları, yıllı ya da yılsız |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | önce gün; noktalı tarihler ve yılla başlayan tarihler |
| `12/15/2026 10:00 AM PST` | ABD’deki gibi önce ay; ilk sayı 12’den büyükse önce gün |
| `05/12/2026 18:00 CET` | yalnızca rakamlar varsa ve sırayı belli eden başka bir şey yoksa sayfanın dilindeki sırayla: Almancada 5 Aralık, İngilizcede 12 Mayıs |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | aracın 22 dilinin tümünde yazılmış tarihler, saatler ve saat dilimi adları |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | tarihsiz bir saat: o saat dilimindeki bugün |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | UTC farkları ve ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | açık yazılmış saat dilimi adları |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | bir aralığın başlangıcı, iki saatten ilki |

Araç 71 kısaltma bilir (UTC ve GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST ve
diğerleri) ve yaz saatini tarihe bakarak hesaplar. İki durum belirli bir şekilde çözülür, ekranda bildirilir ve tek
dokunuşla farklı okunabilir:

- **Mevsimi dışındaki bir kısaltma** (temmuzda PST) o gün oradaki yerel saat (UTC−7) olarak okunur; çünkü pek çok
  makale bütün yaz PST yazmayı sürdürür. Tam yazıldığı gibi saat (UTC−8) de seçeneklerden biridir.
- **Birden çok anlamı olan bir kısaltma** alışılmış anlamıyla okunur: CST ABD Merkez saati, IST Hindistan saati, BST
  İngiltere yaz saati, AST Atlantik saati, EST ABD Doğu saati, PST ise ABD Pasifik saati olarak. Bunların yerine Çin ve
  Küba, İsrail ve İrlanda, Bangladeş, Arabistan, Doğu Avustralya ve Filipinler seçilebilir. Tam olarak yazılmış bir ad
  (“Central Standard Time”) yazıldığı gibi alınır.

<p align="center"><img src="../.github/readings.png" width="720" alt="“July 4, 10 AM PST” yapıştırılmış: PST’nin temmuzda orada kullanılmadığını belirten bir not; Kuzey Amerika Pasifik Yaz Saati (UTC−7), UTC−8 (yazıldığı gibi) ve Filipinler Standart Saati (UTC+8) seçenekleri; Yaz saati olarak işaretlenmiş dönüştürülen saatler"></p>

Araç 22 dilde kullanılabilir: İngilizce, Korece, Japonca, Çince (Basitleştirilmiş ve Geleneksel), Almanca,
İspanyolca (İspanya ve Latin Amerika), Fransızca, İtalyanca, Portekizce (Portekiz ve Brezilya), Felemenkçe,
İsveççe, Lehçe, Rusça, Türkçe, Arapça, Hintçe, Tayca, Endonezce ve Vietnamca. İçinde bulunduğu sayfanın dilini
izler; diğer dillerde İngilizce görünür. Saat dilimi adları, tarihler ve hafta günleri her dilde tarayıcıdan gelir.
Açık ya da koyu görünüm cihazın ayarına uyar; sayfa kendi ayarını aktarırsa sayfanın koyu moduna uyar.

Bu depodaki kaynak kod MIT lisanslıdır. En üstteki simge tanıtım amacıyla gösterilir: MIT lisansıyla değil CC BY-SA 4.0
ile lisanslanmıştır ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)) ve bu depodan yapılan derlemelerde
bulunmaz.

## Deneyin

Saat Dilimi Dönüştürücü, [hobbyworker.me](https://hobbyworker.me/tr/services/time-zone-converter/) üzerinde 22 dilin
tamamında çalışır. O sayfada bir saat dilimi haritası da gösterilir; harita bu deponun parçası değildir.

## Gereksinimler

- Güncel bir tarayıcı: Chrome veya Edge 111 ve üzeri, Safari 16.4 ve üzeri, Firefox 113 ve üzeri.
- Hiçbir yere bağlanılmaz. Araç hiç istek göndermez ve satır içi betik ya da stil kullanmaz; bu yüzden Content Security
  Policy’nin yalnızca modülün kendisine izin vermesi yeterlidir.

## Derleme

```sh
npm install
npm run dev     # 5317 numaralı bağlantı noktasında, dil ve tema seçimli demo sayfası
npm test        # birim testleri (Vitest)
npm run build   # dist/time-zone-converter.js, kaynak haritası ve THIRD_PARTY_LICENSES.txt
```

Derleme ve testler Node.js 24 ile denenmiştir.

`dist/time-zone-converter.js`, Lit’i de içeren tek bir ES modülüdür ve yüklendiğinde `<time-zone-converter>` öğesini
kaydeder. `THIRD_PARTY_LICENSES.txt` dosyasını da onunla birlikte dağıtın.

## Kullanım

1. Saati makalede yazıldığı gibi yapıştırın; cümlenin tamamını yapıştırmak da olur. Tarih, saat ve saat dilimi
   alanları siz yazdıkça dolar. Saat dilimi belirtmeyen bir metin, önceden seçilmiş saat dilimini korur; çünkü pek çok
   sayfa saat dilimini yalnızca bir kez belirtir. Metin kutusunun altındaki satırın sonundaki **Örnekler** düğmesinde
   denemek için birkaç metin var.
2. Ya da alanları kendiniz doldurun: tarayıcının kendi tarih ve saat alanları, **Şimdi** ve önce
   “Los Angeles (PST/PDT)” biçiminde yazılmış sık kullanılan saat dilimlerini, ardından tarayıcının bildiği diğer saat
   dilimlerini gösteren bir liste. Sonuç her zaman alanlardan hesaplanır; bu yüzden yapıştırdıktan sonra alanların herhangi biri
   değiştirilebilir. Araç, saat diliminin yanında o anın şu andan ne kadar uzak olduğunu sayfanın dilinde gösterir:
   “3 gün sonra”, “5 saat önce”.
3. Saat dilimi başka türlü de okunabiliyorsa seçenekler alanların altında görünür. Metinde tarih yoksa (oradaki bugünün
   tarihi kullanılır) ya da saat dilimi yoksa (listede seçilen kullanılır) bunu da bir not belirtir.
4. **Dönüştürülen saatler** o anı en fazla beş saat diliminde gösterir; başta yalnızca cihazınkini, **Sistemi İzle**.
   Her satırdaki saat dilimi adı bir listedir; bu yüzden ilki de dahil her satır olduğu yerde değiştirilebilir.
   Satırlar yukarı ve aşağı taşınabilir; en üstteki en büyük gösterilir. Tarihi farklı olan satırda **Ertesi gün** ya
   da **Önceki gün**, o anda yaz saati uygulanıyorsa **Yaz saati** yazar. Dönüştürülecek bir şey yoksa satırlar her
   saat dilimindeki şu anki saati gösterir.
5. **Son kullanılanlar** son sekiz dönüştürmeyi saklar; birine dokunmak alanları yeniden doldurur. Tarihi olmayan bir
   kayıt, yazıldığı saat dilimindeki bugün anlamına gelir.

## Bir sayfada kullanma

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Öznitelik | Varsayılan | |
|---|---|---|
| `locale` | en yakın `lang` özniteliği | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (İspanya) `es-419` (Latin Amerika) `fr` `pt` (Portekiz) `pt-br` (Brezilya) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; `zh-TW` veya `pt-BR` gibi etiketler uygun dile eşlenir |
| `value` | | başlangıçta dönüştürülecek metin |
| `no-history` | kapalı | son kullanılan saatleri `localStorage` içinde tutmaz |

- Açık ya da koyu görünüm CSS `color-scheme` değerinden gelir; varsayılan olarak cihazın ayarıdır. Sayfanın
  koyu moduna uyması için öğeye bir değer verin: `time-zone-converter { color-scheme: inherit; }` sayfanınkini alır,
  sayfa koyuyken `time-zone-converter { color-scheme: dark; }` de kullanılabilir. `light-dark()` desteklemeyen
  tarayıcılar (123’ten önceki Chrome ve Edge, 120’den önceki Firefox, 17.5’ten önceki Safari) açık renkleri
  gösterir.
- CSS özel özellikleri: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- `localStorage`, dönüştürülen saatlerin saat dilimlerini (`time-zone-converter:zones`), listede seçilen saat dilimini
  (`time-zone-converter:from`) ve son kullanılan saatleri (`time-zone-converter:recent`) tutar.
- Okuyucunun yaptıkları, kabarcıklanan (`bubbles`) ve `composed` bir `time-zone-converter` olayı olarak dışarıya
  iletilir. Olayın `detail` değeri, okuyucunun yazdığı metni, tarihi ya da saati asla içermez:

  | `detail.type` | Ne zaman gönderilir | Diğer alanlar |
  |---|---|---|
  | `open` | öğe gösterildiğinde | `count`: Dönüştürülen saatler bölümündeki saat dilimi sayısı |
  | `convert` | alanlar 1,5 saniye boyunca değişmeden kaldığında; aynı saat sayfa başına bir kez | `method` (`paste` `example` `fields` `now` `recent`), `zone` (`PT` gibi yazıldığı biçimdeki kısaltma, `UTC+9` gibi bir fark ya da listeden seçildiyse veya başka bir yer olarak okunduysa bir IANA adı), seçim olduysa `reading` (`usual` `literal` `other`), `count` |
  | `unread` | yapıştırılan metinden saat ya da saat dilimi çıkmadığında; her metin için bir kez | `result` (`no_time` `no_zone` `none`) |
  | `zones` | Dönüştürülen saatler bölümünde bir saat dilimi eklendiğinde, değiştirildiğinde, taşındığında ya da silindiğinde | `action` (`add` `change` `move` `remove`), `zone` (bir IANA adı ya da `system`), `count` |

  `EVENT_NAME` ve `TimeZoneConverterEventDetail` türü dışa aktarılır.
- `load(text)` bir metni yapıştırılmış gibi dönüştürür; `clear()` metni, tarihi ve saati temizler.

Bir alt sınıf aracın düzenini kendisi kurabilir. `render()` iki parçadan oluşur: `renderTop()` (metin ve onun
doldurduğu tarih, saat ve saat dilimi) ve `renderBottom()` (son kullanılan saatler ve dönüştürülen saatler). Her parça
kendi boşluğunu getirdiği için parçalar, önlerine, aralarına ya da arkalarına herhangi bir şey konarak yeniden bir araya
getirilebilir:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` hiçbir şeyi kaydetmez; bu sayede alt sınıf `time-zone-converter` adını alabilir. Boş bir slot yer
kaplamaz; içine konan her şey de aracın geri kalanıyla aynı boşluklarla yerleşir.

`renderActions()`, üst parçanın başlık satırının sonuna düğmeler çizer; burada hiç düğme yoktur, böylece bir alt sınıf
oraya kendi düğmelerini koyabilir. Sonuçtan daha fazlasını gösteren bir alt sınıf `writtenTime` (alanlardaki tarih,
saat ve saat dilimi), `instantAt(now)` (dönüştürülen an ya da henüz yoksa şimdi) ve `resultZones` (dönüştürülen
saatlerin saat dilimleri, en üstteki önce) değerlerini okur; tarih değişikliğini de `shiftText()` ile aynı sözcüklerle
belirtir.

Yapı taşları da dışa aktarılır; arayüz olmadan da kullanılabilirler:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()`, isteğe bağlı ikinci bağımsız değişken olarak okuyanın dilini alır. Bu dil yalnızca rakamlarla
yazılmış tarihlerin sırasını belirler: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` 5 Aralık, dil verilmezse 12
Mayıs okunur.

`readings()` bir saat diliminin okunabileceği tüm yolları (alışılmış olanı, yazıldığı gibi olanı, başka yerleri),
`otherMeanings()` bir kısaltmanın karşılık geldiği diğer yerleri, `isDaylightSaving()` ise bir saat diliminin belirli
bir anda yaz saatinde olup olmadığını verir. Her işlev “şimdi”yi bir bağımsız değişken olarak alır; saati ya da cihazın
saat dilimini asla kendisi okumaz.

## Yapı

```
src/
├── core/       yazılmış bir saati okuma, dönüştürme, kısaltmalar ve diğer anlamları, localStorage (arayüz yok)
├── i18n/       en (kaynak), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         <time-zone-converter> öğesi (Lit): sayfanın dili, saat dilimi adları ve listeleri, son kullanılanlar, olaylar, stiller
├── index.ts    genel API; hiçbir şeyi kaydetmez
└── auto.ts     paketin giriş noktası; <time-zone-converter> öğesini kaydeder
tests/          Vitest: yukarıdaki tüm biçimler, yaz saati geçişlerini kapsayan dönüştürmeler, kataloglar, listeler
docs/           bu README dosyaları
index.html      demo sayfası
LICENSES/       en üstteki simgenin lisansı (CC BY-SA 4.0)
```

Her katalog, `en.ts` ile aynı anahtarlara ve yer tutuculara sahiptir; bunu tür denetleyicisi ve testler
sağlar. Aracın okuduğu tüm biçimler `tests/parse.test.ts` ve `tests/languages.test.ts` dosyalarındadır.

## Sınırlamalar

- İngilizce şehir adları (“Seoul time”), “tomorrow” gibi sözcükler, ayı yazılmamış günler (“the 25th at 10 AM”) ve iki
  nokta üst üste olmadan yazılmış 24 saatlik saatler (“1800”) okunmaz.
- Küçük harfli kısaltmalar yalnızca am ya da pm’den hemen sonra okunur (“10am pst”): 24 saatlik bir saatten sonra
  “ist” ve “est” çoğu zaman Almanca ya da Fransızca sözcüklerdir.
- İngilizce bir metinde yılsız `12/15` tarih olarak okunmaz; bu yüzden “24/7” de tarih sayılmaz.
- Tarayıcı, tarih ve saat alanlarını ve bunların açılır pencerelerini sayfanın değil kendi dilinde çizer.
- Saat dilimi adları tarayıcıdan tarayıcıya değişir. Bir tarayıcıda bir saat diliminin o tarihteki adı yoksa daha
  kısa bir ad ya da şehir adı kullanılır.

## Lisans

MIT — [LICENSE](../LICENSE) dosyasına bakın. En üstteki simge: CC BY-SA 4.0 — [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt) dosyasına bakın.
