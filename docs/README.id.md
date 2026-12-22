<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikon aplikasi"></p>

<h1 align="center">Konverter zona waktu untuk web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/id/services/time-zone-converter/">Situs web</a> · <a href="https://hobbyworker.me/id/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontak</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <b>Bahasa Indonesia</b> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponen web yang membaca waktu yang ditulis untuk zona waktu lain — seperti “Tuesday, Dec. 15 at 10 a.m. PT” dalam
artikel atau pengumuman dari luar negeri — lalu memberi tahu jam berapa itu di tempat Anda, dan di hingga lima zona waktu
pilihan Anda. Tempel teksnya dan tanggal, waktu, serta zona waktunya langsung terisi, atau pilih sendiri. Semuanya berjalan
di browser dengan `Intl` bawaan browser: tanpa server, tanpa pustaka zona waktu, tanpa permintaan apa pun.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Konverter Zona Waktu dengan “Tuesday, Dec. 15 at 10 a.m. PT” yang sudah ditempel: kolom tanggal, waktu, dan zona waktu yang terisi, “in 3 days” di samping zona waktu, waktu terbaru, dan hasil konversi dalam waktu Eropa Tengah, Korea, dan Timur AS">
  </picture>
</p>

| Tertulis | Dibaca sebagai |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | nama bulan bahasa Inggris, dengan atau tanpa tahun |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | tanggal dengan hari di depan, bertitik, dan dengan tahun di depan |
| `12/15/2026 10:00 AM PST` | bulan di depan, seperti di AS; hari di depan jika angka pertama lebih dari 12 |
| `05/12/2026 18:00 CET` | hanya angka tanpa petunjuk lain: menurut urutan bahasa halaman — 5 Desember dalam bahasa Jerman, 12 Mei dalam bahasa Inggris |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | tanggal, waktu, dan nama zona waktu dalam semua 22 bahasa alat ini |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | waktu tanpa tanggal: hari ini di zona waktu itu |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | offset UTC dan ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | nama zona waktu yang ditulis lengkap |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | awal sebuah rentang, waktu pertama dari dua waktu |

Alat ini mengenal 71 singkatan — UTC dan GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST, dan
lainnya — dan menghitung waktu musim panas dari tanggalnya. Dua kasus berikut diputuskan dengan satu cara, disebutkan di
layar, dan bisa dibaca dengan cara lain cukup dengan satu ketukan:

- **Singkatan yang tidak sesuai musim** — PST di bulan Juli — dibaca sebagai waktu setempat di sana pada hari itu
  (UTC−7), karena banyak artikel tetap menulis PST sepanjang musim panas. Waktu persis seperti yang tertulis (UTC−8)
  menjadi salah satu pilihan.
- **Singkatan dengan lebih dari satu arti** dibaca dengan arti yang lazim: CST sebagai Tengah AS, IST sebagai India, BST
  sebagai waktu musim panas Inggris, AST sebagai Atlantik, EST sebagai Timur AS, dan PST sebagai Pasifik AS. Sebagai
  gantinya bisa dipilih Tiongkok dan Kuba, Israel dan Irlandia, Bangladesh, Arab, Australia timur, serta Filipina. Nama
  yang ditulis lengkap (“Central Standard Time”) dibaca apa adanya.

<p align="center"><img src="../.github/readings.png" width="720" alt="“July 4, 10 AM PST” ditempel: catatan bahwa PST tidak dipakai di sana pada bulan Juli, dengan pilihan Waktu Musim Panas Pasifik (UTC−7), UTC−8 (sesuai tulisan), dan Waktu Standar Filipina (UTC+8), serta hasil konversi yang ditandai Waktu musim panas"></p>

Alat ini tersedia dalam 22 bahasa — Inggris, Korea, Jepang, Tionghoa (Sederhana dan Tradisional), Jerman, Spanyol
(Spanyol dan Amerika Latin), Prancis, Italia, Portugis (Portugal dan Brasil), Belanda, Swedia, Polandia, Rusia,
Turki, Arab, Hindi, Thai, Indonesia, dan Vietnam. Alat ini mengikuti bahasa halaman tempatnya dipasang; untuk bahasa
lainnya, alat ini tampil dalam bahasa Inggris. Nama zona waktu, tanggal, dan hari dibuat oleh browser dalam setiap
bahasa. Tampilan terang atau gelap mengikuti pengaturan perangkat, atau mode gelap halaman bila halaman meneruskannya.

Kode sumber di repositori ini berlisensi MIT. Ikon di bagian atas hanya ditampilkan sebagai gambaran: ikon itu tidak
dicakup lisensi MIT, melainkan berlisensi CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)),
dan tidak disertakan dalam hasil build dari repositori ini.

## Coba langsung

Konverter Zona Waktu berjalan di [hobbyworker.me](https://hobbyworker.me/id/services/time-zone-converter/) dalam ke-22
bahasanya. Halaman itu juga menampilkan peta zona waktu, yang tidak termasuk dalam repositori ini.

## Persyaratan

- Browser versi terkini: Chrome atau Edge 111 atau yang lebih baru, Safari 16.4 atau yang lebih baru, Firefox 113 atau
  yang lebih baru.
- Tidak ada alamat yang dihubungi. Alat ini tidak mengirim permintaan apa pun dan tidak memakai skrip atau gaya inline,
  sehingga Content Security Policy cukup mengizinkan modulnya saja.

## Build

```sh
npm install
npm run dev     # halaman demo di port 5317, dengan pengalih bahasa dan tema
npm test        # tes unit (Vitest)
npm run build   # dist/time-zone-converter.js, source map-nya, dan THIRD_PARTY_LICENSES.txt
```

Proses build dan pengujian sudah diperiksa dengan Node.js 24.

`dist/time-zone-converter.js` adalah satu modul ES yang sudah menyertakan Lit dan mendaftarkan `<time-zone-converter>`
saat dimuat. Sertakan `THIRD_PARTY_LICENSES.txt` bersamanya.

## Cara menggunakan

1. Tempel waktu persis seperti yang ditulis artikelnya — satu kalimat utuh pun tidak masalah. Kolom tanggal, waktu, dan
   zona waktu terisi sambil Anda mengetik. Teks yang tidak menyebut zona waktu akan mempertahankan zona yang sudah
   dipilih, karena banyak halaman hanya menyebut zonanya sekali. Tombol **Contoh** di ujung baris di bawah kotak teks
   berisi beberapa teks untuk dicoba.
2. Atau isi kolomnya sendiri: kolom tanggal dan waktu bawaan browser, **Sekarang**, dan daftar zona waktu yang diawali
   zona-zona yang umum, ditulis seperti “Los Angeles (PST/PDT)”, lalu diikuti zona waktu lain yang dikenal browser.
   Hasilnya selalu dihitung dari kolom-kolom itu, jadi kolom mana pun bisa diubah setelah menempel. Di samping zona
   waktu, alat ini menyebutkan seberapa jauh momen itu dari sekarang — “dalam 3 hari”, “5 jam yang lalu” — dalam
   bahasa halaman.
3. Jika zona waktunya bisa dibaca dengan cara lain, pilihan-pilihannya muncul di bawah kolom. Sebuah catatan juga memberi
   tahu jika teks tidak punya tanggal (tanggal hari ini di sana yang dipakai) atau tidak punya zona waktu (zona di daftar
   yang dipakai).
4. **Hasil konversi** menampilkan momen itu di hingga lima zona waktu — awalnya hanya zona perangkat, **Ikuti Sistem**.
   Nama zona waktu di setiap baris adalah sebuah daftar, jadi baris mana pun, termasuk baris pertama, bisa diganti di
   tempat. Baris bisa dipindah ke atas dan ke bawah, dan baris teratas ditampilkan paling besar. Sebuah baris menampilkan
   **Hari berikutnya** atau **Hari sebelumnya** jika tanggalnya berbeda, dan **Waktu musim panas** jika waktu musim panas
   berlaku pada momen itu. Jika tidak ada yang dikonversi, baris-baris menampilkan waktu saat ini di setiap zona.
5. **Terbaru** menyimpan delapan konversi terakhir; ketuk salah satunya untuk mengisi kolom lagi. Yang tidak punya
   tanggal berarti hari ini, di zona tempat waktu itu ditulis.

## Cara menggunakan di halaman web

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Atribut | Bawaan | |
|---|---|---|
| `locale` | atribut `lang` terdekat | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanyol) `es-419` (Amerika Latin) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag seperti `zh-TW` atau `pt-BR` dipetakan ke bahasa yang sesuai |
| `value` | | teks yang dikonversi di awal |
| `no-history` | nonaktif | tidak menyimpan waktu terbaru di `localStorage` |

- Terang atau gelap ditentukan oleh `color-scheme` CSS, dan secara bawaan mengikuti pengaturan perangkat. Agar
  mengikuti mode gelap halaman, beri elemen itu `color-scheme`: `time-zone-converter { color-scheme: inherit; }`
  mengambil milik halaman, atau pasang `time-zone-converter { color-scheme: dark; }` selama halaman dalam mode gelap.
  Browser tanpa `light-dark()` (Chrome dan Edge sebelum 123, Firefox sebelum 120, Safari sebelum 17.5) menampilkan
  warna terang.
- Properti kustom CSS: `--time-zone-converter-accent`, `--time-zone-converter-radius`, `--time-zone-converter-font`.
- `localStorage` menyimpan zona-zona hasil konversi (`time-zone-converter:zones`), zona yang dipilih di daftar
  (`time-zone-converter:from`), dan waktu terbaru (`time-zone-converter:recent`).
- Apa yang dilakukan pembaca dikirim sebagai event `time-zone-converter` dengan `bubbles` dan `composed` aktif.
  `detail`-nya tidak pernah memuat teks, tanggal, atau waktu yang mereka tulis:

  | `detail.type` | Dikirim | Field lain |
  |---|---|---|
  | `open` | sekali saat elemen ditampilkan | `count` — jumlah zona waktu di Hasil konversi |
  | `convert` | saat kolom-kolom tidak berubah selama 1,5 detik; waktu yang sama sekali per halaman | `method` (`paste` `example` `fields` `now` `recent`), `zone` (singkatan seperti yang tertulis, misalnya `PT`, offset seperti `UTC+9`, atau nama IANA jika dipilih dari daftar atau dibaca sebagai tempat lain), `reading` (`usual` `literal` `other`) jika ada pilihan, `count` |
  | `unread` | saat teks yang ditempel tidak memberi waktu atau zona waktu; sekali per teks | `result` (`no_time` `no_zone` `none`) |
  | `zones` | saat zona waktu ditambah, diubah, dipindah, atau dihapus di Hasil konversi | `action` (`add` `change` `move` `remove`), `zone` (nama IANA, atau `system`), `count` |

  `EVENT_NAME` dan tipe `TimeZoneConverterEventDetail` juga diekspor.
- `load(text)` mengonversi teks seolah-olah ditempel; `clear()` mengosongkan teks, tanggal, dan waktu.

Subkelas bisa menata alat ini sendiri. `render()` terdiri dari dua bagian — `renderTop()` (teks, serta tanggal, waktu,
dan zona waktu yang diisinya) dan `renderBottom()` (waktu terbaru dan hasil konversi) — dan setiap bagian membawa
jaraknya sendiri, jadi keduanya bisa disusun ulang dengan apa saja di depan, di antara, atau di belakangnya:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` tidak mendaftarkan apa pun, jadi subkelas bisa memakai nama `time-zone-converter`. Slot yang kosong
tidak memakan tempat, dan apa pun yang dimasukkan ke dalamnya diberi jarak yang sama dengan bagian lain.

`renderActions()` menggambar tombol di ujung baris judul bagian atas — di sini tidak ada, jadi subkelas bisa menaruh
tombolnya sendiri di sana. Subkelas yang menampilkan lebih banyak tentang hasilnya membaca `writtenTime` (tanggal, waktu,
dan zona waktu di kolom), `instantAt(now)` (momen yang dikonversi, atau sekarang jika belum ada), dan `resultZones`
(zona-zona hasil konversi, dari atas), serta menyebut pergantian tanggal dengan `shiftText()` memakai kata-kata yang
sama dengan alat ini.

Blok penyusunnya juga diekspor agar bisa dipakai tanpa antarmuka:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` menerima bahasa pembaca sebagai argumen kedua yang opsional. Bahasa itu hanya menentukan tanggal
yang ditulis dengan angka saja: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` dibaca 5 Desember, dan tanpa bahasa
12 Mei.

`readings()` memberikan setiap cara membaca sebuah zona waktu (arti yang lazim, sesuai tulisan, tempat lain),
`otherMeanings()` tempat-tempat lain yang dimaksud sebuah singkatan, dan `isDaylightSaving()` apakah sebuah zona sedang
memakai waktu musim panas pada suatu momen. Setiap fungsi menerima “sekarang” sebagai argumen dan tidak pernah membaca
jam atau zona waktu perangkat sendiri.

## Struktur

```
src/
├── core/       membaca waktu yang tertulis, mengonversinya, singkatan dan arti lainnya, localStorage (tanpa antarmuka)
├── i18n/       en (sumber), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         elemen <time-zone-converter> (Lit) — bahasa halaman, nama dan daftar zona waktu, waktu terbaru, event, gaya
├── index.ts    API publik; tidak mendaftarkan apa pun
└── auto.ts     titik masuk bundle; mendaftarkan <time-zone-converter>
tests/          Vitest — semua format di atas, konversi yang melintasi pergantian waktu musim panas, katalog, daftar
docs/           README ini
index.html      halaman demo
LICENSES/       lisensi ikon di bagian atas (CC BY-SA 4.0)
```

Setiap katalog memiliki kunci dan placeholder yang sama dengan `en.ts`; pemeriksa tipe dan tes memastikan hal itu.
Semua format yang bisa dibaca ada di `tests/parse.test.ts` dan `tests/languages.test.ts`.

## Batasan

- Nama kota dalam bahasa Inggris (“Seoul time”), kata seperti “tomorrow”, hari tanpa bulannya (“the 25th at 10 AM”),
  dan waktu 24 jam tanpa titik dua (“1800”) tidak dibaca.
- Singkatan berhuruf kecil hanya dibaca tepat setelah am atau pm (“10am pst”): setelah waktu 24 jam, “ist” dan “est”
  sering kali kata bahasa Jerman atau Prancis.
- Dalam teks berbahasa Inggris, `12/15` tanpa tahun tidak dibaca sebagai tanggal, jadi “24/7” juga tidak.
- Browser menggambar kolom tanggal dan waktu, beserta pop-up-nya, dalam bahasanya sendiri, bukan bahasa halaman.
- Nama zona waktu berbeda-beda di tiap browser. Jika browser tidak punya nama untuk suatu zona pada suatu tanggal, nama
  yang lebih pendek atau nama kotanya yang dipakai.

## Lisensi

MIT — lihat [LICENSE](../LICENSE). Ikon di bagian atas: CC BY-SA 4.0 — lihat
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
