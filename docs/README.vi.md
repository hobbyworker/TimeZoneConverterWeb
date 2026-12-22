<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Biểu tượng ứng dụng"></p>

<h1 align="center">Công cụ chuyển đổi múi giờ cho web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/vi/services/time-zone-converter/">Trang web</a> · <a href="https://hobbyworker.me/vi/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Liên hệ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <b>Tiếng Việt</b> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Web component đọc một thời gian được viết theo múi giờ khác — chẳng hạn “Tuesday, Dec. 15 at 10 a.m. PT” trong một bài
báo hay thông báo ở nước ngoài — và cho bạn biết đó là mấy giờ ở nơi bạn đang ở, cũng như ở tối đa năm múi giờ do bạn
chọn. Dán văn bản vào là ngày, giờ và múi giờ được điền sẵn, hoặc bạn có thể tự chọn. Công cụ chạy hoàn toàn trong trình
duyệt và chỉ dùng `Intl` có sẵn của trình duyệt: không cần máy chủ, không cần thư viện múi giờ, không gửi yêu cầu nào.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Công cụ chuyển đổi múi giờ với “Tuesday, Dec. 15 at 10 a.m. PT” đã được dán vào: các ô ngày, giờ và múi giờ đã điền sẵn, “in 3 days” bên cạnh múi giờ, mục gần đây, và kết quả chuyển đổi theo giờ Trung Âu, Hàn Quốc và miền Đông Hoa Kỳ">
  </picture>
</p>

| Cách viết | Cách đọc |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | tên tháng tiếng Anh, có hoặc không có năm |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | ngày đứng trước, ngày tháng phân cách bằng dấu chấm và năm đứng trước |
| `12/15/2026 10:00 AM PST` | tháng đứng trước như ở Mỹ; ngày đứng trước khi số đầu tiên lớn hơn 12 |
| `05/12/2026 18:00 CET` | chỉ có số và không có dấu hiệu nào khác: theo thứ tự của ngôn ngữ trang — 5 tháng 12 trong tiếng Đức, 12 tháng 5 trong tiếng Anh |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | ngày, giờ và tên múi giờ bằng cả 22 ngôn ngữ của công cụ |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | giờ không có ngày: hôm nay tại múi giờ đó |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | độ lệch UTC và ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | tên múi giờ viết đầy đủ |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | đầu của một khoảng thời gian, giờ đầu tiên trong hai giờ |

Công cụ biết 71 chữ viết tắt — UTC và GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST và các
chữ khác — và tự tính giờ mùa hè theo ngày. Hai trường hợp sau được quy định đọc theo một cách, có ghi rõ trên màn hình,
và chỉ cần chạm một lần là đọc theo cách khác:

- **Chữ viết tắt không đúng mùa** — PST vào tháng 7 — được hiểu là giờ địa phương ở đó vào ngày hôm đó (UTC−7), vì
  nhiều bài báo vẫn viết PST suốt mùa hè. Thời gian đúng như ghi (UTC−8) là một trong các lựa chọn.
- **Chữ viết tắt có nhiều nghĩa** được hiểu theo nghĩa thông dụng: CST là miền Trung Hoa Kỳ, IST là Ấn Độ, BST là giờ
  mùa hè Anh, AST là Đại Tây Dương, EST là miền Đông Hoa Kỳ và PST là Thái Bình Dương Hoa Kỳ. Bạn có thể chọn thay bằng
  Trung Quốc và Cuba, Israel và Ireland, Bangladesh, Ả Rập, miền Đông Úc và Philippines. Tên viết đầy đủ
  (“Central Standard Time”) thì được hiểu đúng như chữ.

<p align="center"><img src="../.github/readings.png" width="720" alt="Đã dán “July 4, 10 AM PST”: ghi chú rằng ở đó không dùng PST vào tháng 7, các lựa chọn Giờ mùa hè Thái Bình Dương (UTC−7), UTC−8 (đúng như ghi) và Giờ Chuẩn Philippin (UTC+8), cùng kết quả chuyển đổi được đánh dấu Giờ mùa hè"></p>

Công cụ có 22 ngôn ngữ — tiếng Anh, tiếng Hàn, tiếng Nhật, tiếng Trung (Giản thể và Phồn thể), tiếng Đức, tiếng Tây Ban Nha
(Tây Ban Nha và Mỹ Latinh), tiếng Pháp, tiếng Ý, tiếng Bồ Đào Nha (Bồ Đào Nha và Brazil), tiếng Hà Lan, tiếng Thụy Điển,
tiếng Ba Lan, tiếng Nga, tiếng Thổ Nhĩ Kỳ, tiếng Ả Rập, tiếng Hindi, tiếng Thái, tiếng Indonesia và tiếng Việt — và theo
ngôn ngữ của trang chứa nó. Với các ngôn ngữ khác, công cụ hiển thị bằng tiếng Anh. Tên múi giờ, ngày tháng và thứ trong
tuần do trình duyệt tạo ra theo từng ngôn ngữ. Giao diện sáng hay tối theo cài đặt của thiết bị, hoặc theo chế độ tối của
trang khi trang truyền sang.

Mã nguồn trong kho này được cấp phép MIT. Biểu tượng ở đầu trang chỉ để minh họa: biểu tượng này không thuộc phạm vi
giấy phép MIT mà được cấp phép CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), và không có
trong các bản build từ kho này.

## Dùng thử

Công cụ chuyển đổi múi giờ chạy trên [hobbyworker.me](https://hobbyworker.me/vi/services/time-zone-converter/), với đủ 22
ngôn ngữ. Trang đó còn có bản đồ múi giờ, nhưng bản đồ không nằm trong kho này.

## Yêu cầu

- Trình duyệt đời mới: Chrome hoặc Edge 111 trở lên, Safari 16.4 trở lên, Firefox 113 trở lên.
- Không kết nối tới nơi nào cả. Công cụ không gửi yêu cầu nào và không dùng script hay style nội tuyến, nên Content
  Security Policy chỉ cần cho phép chính module.

## Build

```sh
npm install
npm run dev     # trang demo ở cổng 5317, có nút chuyển ngôn ngữ và chủ đề
npm test        # kiểm thử đơn vị (Vitest)
npm run build   # dist/time-zone-converter.js, source map của nó và THIRD_PARTY_LICENSES.txt
```

Đã kiểm tra việc build và kiểm thử với Node.js 24.

`dist/time-zone-converter.js` là một ES module duy nhất đã gồm Lit, và đăng ký `<time-zone-converter>` khi được tải. Hãy
phân phối kèm `THIRD_PARTY_LICENSES.txt`.

## Cách dùng

1. Dán thời gian đúng như bài báo viết — dán cả câu cũng được. Các ô ngày, giờ và múi giờ được điền ngay khi bạn gõ.
   Văn bản không nêu múi giờ thì giữ nguyên múi giờ đã chọn, vì nhiều trang chỉ nêu múi giờ một lần. **Ví dụ** ở
   cuối dòng bên dưới hộp văn bản có sẵn vài văn bản để thử.
2. Hoặc tự điền các ô: ô ngày và ô giờ sẵn có của trình duyệt, **Bây giờ**, và danh sách múi giờ bắt đầu bằng các múi
   giờ thường dùng, viết như “Los Angeles (PST/PDT)”, tiếp theo là các múi giờ khác mà trình duyệt biết. Kết quả luôn
   được tính từ các ô, nên sau khi dán vẫn có thể sửa bất kỳ ô nào. Bên cạnh múi giờ, công cụ cho biết thời điểm đó
   cách bây giờ bao lâu — “sau 3 ngày nữa”, “5 giờ trước” — bằng ngôn ngữ của trang.
3. Khi múi giờ có thể hiểu theo cách khác, các lựa chọn hiện ra bên dưới các ô. Một ghi chú cũng cho biết khi văn bản
   không có ngày (đã dùng ngày hôm nay ở nơi đó) hoặc không có múi giờ (đã dùng múi giờ trong danh sách).
4. **Kết quả chuyển đổi** hiển thị thời điểm đó ở tối đa năm múi giờ — ban đầu chỉ có múi giờ của thiết bị,
   **Theo hệ thống**. Tên múi giờ ở mỗi dòng là một danh sách, nên có thể đổi ngay tại chỗ bất kỳ dòng nào, kể cả dòng
   đầu tiên. Các dòng có thể chuyển lên xuống, và dòng trên cùng được hiển thị lớn nhất. Một dòng ghi **Ngày hôm sau**
   hoặc **Ngày hôm trước** khi ngày khác đi, và **Giờ mùa hè** khi giờ mùa hè đang áp dụng vào thời điểm đó. Khi không
   có gì để chuyển đổi, các dòng hiển thị giờ hiện tại ở từng múi giờ.
5. **Gần đây** giữ tám lần chuyển đổi gần nhất; chạm vào một mục để điền lại các ô. Mục không có ngày nghĩa là hôm nay,
   ở nơi thời gian đó được viết.

## Dùng trong trang web

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Thuộc tính | Mặc định | |
|---|---|---|
| `locale` | thuộc tính `lang` gần nhất | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Tây Ban Nha) `es-419` (Mỹ Latinh) `fr` `pt` (Bồ Đào Nha) `pt-br` (Brazil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; các thẻ ngôn ngữ như `zh-TW` hoặc `pt-BR` cũng được ánh xạ |
| `value` | | văn bản cần chuyển đổi khi khởi động |
| `no-history` | tắt | không lưu thời gian gần đây vào `localStorage` |

- Sáng hay tối do `color-scheme` của CSS quyết định, mặc định theo cài đặt của thiết bị. Để công cụ theo chế độ tối của
  trang, hãy đặt `color-scheme` cho phần tử: `time-zone-converter { color-scheme: inherit; }` lấy theo trang, hoặc đặt
  `time-zone-converter { color-scheme: dark; }` khi trang đang tối. Trình duyệt không hỗ trợ `light-dark()` (Chrome và
  Edge trước 123, Firefox trước 120, Safari trước 17.5) sẽ hiển thị màu sáng.
- Thuộc tính tùy chỉnh CSS: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- `localStorage` lưu các múi giờ của kết quả chuyển đổi (`time-zone-converter:zones`), múi giờ chọn trong danh sách
  (`time-zone-converter:from`) và các thời gian gần đây (`time-zone-converter:recent`).
- Thao tác của người đọc được phát ra dưới dạng sự kiện `time-zone-converter` (bubbling, composed). `detail` của sự kiện
  không bao giờ chứa văn bản, ngày hay giờ mà họ đã viết:

  | `detail.type` | Khi nào gửi | Các trường khác |
  |---|---|---|
  | `open` | một lần khi phần tử hiện ra | `count` — số múi giờ trong Kết quả chuyển đổi |
  | `convert` | khi các ô giữ nguyên trong 1,5 giây; cùng một thời gian chỉ gửi một lần mỗi trang | `method` (`paste` `example` `fields` `now` `recent`), `zone` (chữ viết tắt đúng như ghi, như `PT`, một độ lệch như `UTC+9`, hoặc tên IANA khi chọn từ danh sách hay được hiểu là nơi khác), `reading` (`usual` `literal` `other`) khi có lựa chọn, `count` |
  | `unread` | khi văn bản được dán không có giờ hoặc không có múi giờ; mỗi văn bản một lần | `result` (`no_time` `no_zone` `none`) |
  | `zones` | khi một múi giờ được thêm, đổi, di chuyển hoặc xóa trong Kết quả chuyển đổi | `action` (`add` `change` `move` `remove`), `zone` (tên IANA, hoặc `system`), `count` |

  `EVENT_NAME` và kiểu `TimeZoneConverterEventDetail` cũng được export.
- `load(text)` chuyển đổi văn bản như thể nó được dán vào; `clear()` làm trống văn bản, ngày và giờ.

Lớp con có thể tự sắp xếp bố cục của công cụ. `render()` gồm hai phần — `renderTop()` (văn bản, cùng ngày, giờ và múi
giờ mà nó điền vào) và `renderBottom()` (thời gian gần đây và kết quả chuyển đổi) — và mỗi phần mang theo khoảng cách
của riêng nó, nên có thể ghép lại, chèn thứ gì vào trước, giữa hay sau chúng cũng được:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` không đăng ký gì, nên lớp con có thể dùng tên `time-zone-converter`. Slot trống không chiếm chỗ, và thứ
đặt vào đó được giãn cách giống phần còn lại của công cụ.

`renderActions()` vẽ các nút ở cuối dòng tiêu đề của phần trên — ở đây không có nút nào, nên lớp con có thể đặt nút của
riêng mình vào đó. Lớp con muốn hiển thị thêm về kết quả thì đọc `writtenTime` (ngày, giờ và múi giờ trong các ô),
`instantAt(now)` (thời điểm đã chuyển đổi, hoặc bây giờ khi chưa có) và `resultZones` (các múi giờ của kết quả chuyển
đổi, từ trên xuống), và dùng `shiftText()` để báo ngày thay đổi bằng cùng cách diễn đạt với công cụ.

Các thành phần cơ bản cũng được export để dùng mà không cần giao diện:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` nhận ngôn ngữ của người đọc làm tham số thứ hai, không bắt buộc. Ngôn ngữ này chỉ quyết định các
ngày viết toàn bằng số: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` là 5 tháng 12, còn không có ngôn ngữ thì là
12 tháng 5.

`readings()` cho mọi cách hiểu một múi giờ (nghĩa thông dụng, đúng như ghi, các nơi khác), `otherMeanings()` cho các nơi
khác mà một chữ viết tắt chỉ tới, và `isDaylightSaving()` cho biết một múi giờ có đang áp dụng giờ mùa hè vào một thời
điểm hay không. Mọi hàm đều nhận “bây giờ” làm tham số và không bao giờ tự đọc đồng hồ hay múi giờ của thiết bị.

## Cấu trúc

```
src/
├── core/       đọc thời gian được viết, chuyển đổi, các chữ viết tắt và nghĩa khác của chúng, localStorage (không có giao diện)
├── i18n/       en (gốc), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         phần tử <time-zone-converter> (Lit) — ngôn ngữ của trang, tên và danh sách múi giờ, thời gian gần đây, sự kiện, style
├── index.ts    API công khai; không đăng ký gì
└── auto.ts     điểm vào của bundle; đăng ký <time-zone-converter>
tests/          Vitest — mọi định dạng ở trên, chuyển đổi qua các lần đổi giờ mùa hè, các tệp ngôn ngữ, các danh sách
docs/           các README này
index.html      trang demo
LICENSES/       giấy phép của biểu tượng ở đầu trang (CC BY-SA 4.0)
```

Mọi tệp ngôn ngữ có cùng các khóa và placeholder như `en.ts`; trình kiểm tra kiểu và các bài kiểm thử bảo đảm điều đó.
Mọi định dạng mà công cụ đọc được đều có trong `tests/parse.test.ts` và `tests/languages.test.ts`.

## Hạn chế

- Không đọc được tên thành phố bằng tiếng Anh (“Seoul time”), các từ như “tomorrow”, ngày không kèm tháng (“the 25th
  at 10 AM”) và giờ 24 tiếng không có dấu hai chấm (“1800”).
- Chữ viết tắt viết thường chỉ được đọc khi đứng ngay sau am hoặc pm (“10am pst”): sau giờ 24 tiếng, “ist” và “est”
  thường là từ tiếng Đức hoặc tiếng Pháp.
- Trong văn bản tiếng Anh, `12/15` không có năm không được đọc là ngày, nên “24/7” cũng vậy.
- Trình duyệt vẽ các ô ngày và giờ, cùng các cửa sổ bật lên của chúng, bằng ngôn ngữ của chính trình duyệt chứ không phải
  ngôn ngữ của trang.
- Tên múi giờ khác nhau tùy trình duyệt. Khi trình duyệt không có tên cho một múi giờ vào một ngày nào đó, công cụ dùng
  tên ngắn hơn hoặc tên thành phố.

## Giấy phép

MIT — xem [LICENSE](../LICENSE). Biểu tượng ở đầu trang: CC BY-SA 4.0 — xem
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
