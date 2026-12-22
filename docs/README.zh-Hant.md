<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App 圖像"></p>

<h1 align="center">網頁版時區轉換器</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hant/services/time-zone-converter/">網站</a> · <a href="https://hobbyworker.me/zh-hant/projects/time-zone-converter/">部落格</a> · <a href="mailto:support@hobbyworker.me">聯絡</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <b>繁體中文</b></p>

這是一個 Web 元件：它能讀懂以其他時區寫成的時間——例如國外文章或公告裡的「Tuesday, Dec. 15 at 10 a.m. PT」——告訴你那是你所在地的幾點，也能同時換算成你自選的最多五個時區。貼上文字就會自動填好日期、時間和時區，也可以自己選擇。它完全在瀏覽器中執行，只使用瀏覽器內建的 `Intl`：不需要伺服器，不用時區程式庫，也不會發出任何請求。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="貼上「Tuesday, Dec. 15 at 10 a.m. PT」的時區轉換器：已填好的日期、時間和時區欄位、時區旁邊的「in 3 days」、最近項目，以及換算成中歐、韓國和美國東部時間的轉換結果">
  </picture>
</p>

| 寫法 | 解讀方式 |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | 英文月份名稱，有無年份皆可 |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | 日在前、以點分隔以及年在前的日期 |
| `12/15/2026 10:00 AM PST` | 依美國習慣月在前；第一個數字大於 12 時日在前 |
| `05/12/2026 18:00 CET` | 只有數字、沒有其他線索時，依頁面語言的順序：德文為 12 月 5 日，英文為 5 月 12 日 |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | 以本工具的 22 種語言書寫的日期、時間和時區名稱 |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | 沒有日期的時間：以該時區的今天計算 |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | UTC 偏移和 ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | 完整寫出的時區名稱 |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | 時間範圍取開始時間，兩個時間取第一個 |

它認得 71 個縮寫（UTC 和 GMT、PT · PST · PDT、ET · EST · EDT、CET · CEST、BST、IST、JST、KST、AEST 等），並會依日期自動判斷夏令時間。有兩種情況會依其中一種解讀來計算，並在畫面上註明，只要點一下就能改用另一種解讀：

- **不合季節的縮寫**——例如 7 月的 PST——會解讀為當地當天的時間（UTC−7），因為許多文章整個夏天都還寫著 PST。照字面的時間（UTC−8）也是選項之一。
- **有多種意思的縮寫**會依常見的意思解讀：CST 為美國中部，IST 為印度，BST 為英國夏令時間，AST 為大西洋，EST 為美國東部，PST 為美國太平洋。也可以改選中國和古巴、以色列和愛爾蘭、孟加拉、阿拉伯、澳洲東部以及菲律賓。完整寫出的名稱（「Central Standard Time」）則照字面解讀。

<p align="center"><img src="../.github/readings.png" width="720" alt="貼上「July 4, 10 AM PST」的畫面：提示當地 7 月不使用 PST，並列出太平洋夏令時間（UTC−7）、UTC−8（照字面）和菲律賓標準時間（UTC+8）三個選項；轉換結果標有「夏令時間」"></p>

本工具提供 22 種語言：英文、韓文、日文、中文（簡體、繁體）、德文、西班牙文（西班牙、拉丁美洲）、法文、義大利文、葡萄牙文（葡萄牙、巴西）、荷蘭文、瑞典文、波蘭文、俄文、土耳其文、阿拉伯文、印地文、泰文、印尼文和越南文。工具會依照所在頁面的語言顯示，其他語言則顯示英文。時區名稱、日期和星期由瀏覽器依各語言產生。淺色或深色預設跟隨裝置設定；頁面把自己的設定傳給它時，則跟隨頁面的深色模式。

本儲存庫的原始碼採用 MIT 授權條款。最上方的圖像僅供展示，它不採用 MIT 授權條款，而是採用 CC BY-SA 4.0 授權條款（[`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)），以本儲存庫建置出的檔案也不包含它。

## 試用

時區轉換器已在 [hobbyworker.me](https://hobbyworker.me/zh-hant/services/time-zone-converter/) 上線，支援全部 22 種語言。該頁面還會顯示一張時區地圖，地圖不屬於本儲存庫。

## 系統需求

- 較新的瀏覽器：Chrome 或 Edge 111 或以上版本、Safari 16.4 或以上版本、Firefox 113 或以上版本。
- 不會連線到任何地方。本工具不發出任何請求，也不使用內嵌的指令碼或樣式，因此內容安全政策（Content Security Policy）只需允許模組本身。

## 建置

```sh
npm install
npm run dev     # 示範頁面（連接埠 5317），附語言和主題切換
npm test        # 單元測試（Vitest）
npm run build   # dist/time-zone-converter.js、其 source map 和 THIRD_PARTY_LICENSES.txt
```

已在 Node.js 24 上確認建置與測試。

`dist/time-zone-converter.js` 是包含 Lit 的單一 ES 模組，載入時會註冊 `<time-zone-converter>`。發佈時請一併附上 `THIRD_PARTY_LICENSES.txt`。

## 使用方式

1. 照文章的寫法貼上時間——整句也可以。日期、時間和時區欄位會隨著輸入自動填好。文字中沒有時區時，會保留已選好的時區，因為很多頁面只寫一次時區。文字方塊下方那一行的最後有**範例**，裡面有幾段文字可以試試看。
2. 也可以自己填寫欄位：瀏覽器內建的日期和時間欄位、**現在**，以及時區清單。清單以常用時區開頭，寫法如「Los Angeles (PST/PDT)」，後面是瀏覽器認得的其他時區。結果一律依欄位的值計算，所以貼上之後仍可修改任何一個欄位。時區旁邊會以頁面的語言顯示這個時刻距離現在多久，例如「3 天後」「5 小時前」。
3. 時區可以有其他解讀時，選項會顯示在欄位下方。文字中沒有日期（以當地今天計算）或沒有時區（以清單中的時區計算）時，也會有提示說明。
4. **轉換結果**以最多五個時區顯示這個時刻——一開始只有裝置的時區，也就是**跟隨系統**。每一列的時區名稱本身就是一個清單，所以任何一列，包括第一列，都可以就地切換。各列可以上下移動，最上面一列顯示得最大。日期不同時，該列會標示**隔天**或**前一天**；那一刻正在實施夏令時間時，會標示**夏令時間**。沒有可轉換的內容時，各列會顯示該時區的目前時間。
5. **最近**保留最近八次轉換；點一下即可重新填好欄位。沒有日期的項目，以它所寫時區的今天計算。

## 在網頁中使用

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| 屬性 | 預設值 | |
|---|---|---|
| `locale` | 最接近的 `lang` 屬性 | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`（西班牙） `es-419`（拉丁美洲） `fr` `pt`（葡萄牙） `pt-br`（巴西） `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`；`zh-TW`、`pt-BR` 等語言標籤會對應到相應的語言 |
| `value` | | 啟動時要轉換的文字 |
| `no-history` | 關閉 | 不在 `localStorage` 中保存最近項目 |

- 淺色或深色由 CSS `color-scheme` 決定，預設跟隨裝置設定。若要跟隨頁面的深色模式，請為元素指定 `color-scheme`：`time-zone-converter { color-scheme: inherit; }` 會沿用頁面的設定，也可以在頁面為深色時指定 `time-zone-converter { color-scheme: dark; }`。不支援 `light-dark()` 的瀏覽器（Chrome 和 Edge 123 之前、Firefox 120 之前、Safari 17.5 之前）會顯示淺色。
- CSS 自訂屬性：`--time-zone-converter-accent`、`--time-zone-converter-radius`、`--time-zone-converter-font`。
- `localStorage` 中保存轉換結果的時區（`time-zone-converter:zones`）、清單中選擇的時區（`time-zone-converter:from`）以及最近項目（`time-zone-converter:recent`）。
- 使用者的操作會以可冒泡、composed 的 `time-zone-converter` 事件送出。其 `detail` 絕不包含使用者寫下的文字、日期或時間：

  | `detail.type` | 送出時機 | 其他欄位 |
  |---|---|---|
  | `open` | 元素顯示時送出一次 | `count`——轉換結果中的時區數 |
  | `convert` | 欄位維持 1.5 秒不變時；同一時間每個頁面只送出一次 | `method`（`paste` `example` `fields` `now` `recent`）、`zone`（照原樣寫的縮寫如 `PT`、偏移如 `UTC+9`，或從清單中選擇、解讀為其他地方時的 IANA 名稱）、有選項時的 `reading`（`usual` `literal` `other`）、`count` |
  | `unread` | 貼上的文字中沒有時間或時區時；每段文字一次 | `result`（`no_time` `no_zone` `none`） |
  | `zones` | 在轉換結果中新增、變更、移動或刪除時區時 | `action`（`add` `change` `move` `remove`）、`zone`（IANA 名稱或 `system`）、`count` |

  另外也匯出了 `EVENT_NAME` 和 `TimeZoneConverterEventDetail` 型別。
- `load(text)` 會像貼上一樣轉換文字；`clear()` 會清空文字、日期和時間。

子類別可以自行安排工具的版面。`render()` 由兩個部件組成：`renderTop()`（文字，以及它填入的日期、時間和時區）和 `renderBottom()`（最近項目和轉換結果）。每個部件都自帶間距，因此可以在前後或中間插入任何內容後重新組合：

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` 不會註冊任何元素，因此子類別可以使用 `time-zone-converter` 這個名稱。空的 slot 不佔空間，放入其中的內容與工具其他部分的間距相同。

`renderActions()` 在上方部件標題列的末端繪製按鈕——這裡沒有任何按鈕，子類別可以放上自己的。要顯示更多結果的子類別，可以讀取 `writtenTime`（欄位中的日期、時間和時區）、`instantAt(now)`（轉換出的時刻，沒有時則為現在）和 `resultZones`（轉換結果的時區，由上而下），並用 `shiftText()` 以與工具相同的措辭說明日期的變化。

底層函式也一併匯出，可以脫離介面單獨使用：

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` 的第二個參數是讀者的語言，可以省略，只用來判斷純數字日期的順序：`parseWrittenTime('05/12/2026 18:00 CET', 'de')` 為 12 月 5 日，未提供語言時為 5 月 12 日。

`readings()` 列出一個時區的所有解讀方式（常見的意思、照字面、其他地方），`otherMeanings()` 列出一個縮寫所指的其他地方，`isDaylightSaving()` 判斷某個時區在某一時刻是否正在實施夏令時間。所有函式都以「現在」為參數，從不自行讀取時鐘或裝置的時區。

## 架構

```
src/
├── core/       解讀書寫的時間、換算、縮寫及其其他意思、localStorage（不含介面）
├── i18n/       en（原文）、ko、ja、zh-hans、zh-hant、id、es、es-419、fr、pt、pt-br、vi、de、it、pl、ru、th、ar、nl、sv、tr、hi
├── ui/         <time-zone-converter> 元素（Lit）— 頁面的語言、時區名稱和清單、最近項目、事件、樣式
├── index.ts    公開 API；不註冊任何元素
└── auto.ts     打包檔的進入點；註冊 <time-zone-converter>
tests/          Vitest — 上述所有格式、跨越夏令時間切換的換算、語系檔、清單
docs/           這些 README
index.html      示範頁面
LICENSES/       最上方圖像的授權條款（CC BY-SA 4.0）
```

每個語系檔都和 `en.ts` 具有相同的鍵和佔位符，由型別檢查和測試來確保。
能解讀的所有格式都在 `tests/parse.test.ts` 和 `tests/languages.test.ts` 中。

## 限制

- 英文城市名稱（「Seoul time」）、「tomorrow」之類的字詞、沒有月份的日子（「the 25th at 10 AM」），以及不含冒號的 24 小時制時間（「1800」）無法解讀。
- 小寫縮寫只有緊接在 am 或 pm 之後才會解讀（「10am pst」）：在 24 小時制時間之後，「ist」和「est」常常是德文或法文單字。
- 在英文文字中，沒有年份的 `12/15` 不會解讀為日期，所以「24/7」也不會。
- 日期和時間欄位及其彈出視窗，是由瀏覽器以它自己的語言繪製，而不是頁面的語言。
- 時區名稱因瀏覽器而異。瀏覽器在某個日期沒有該時區的名稱時，會改用較短的名稱或城市名稱。

## 授權條款

MIT — 請參閱 [LICENSE](../LICENSE)。最上方的圖像採用 CC BY-SA 4.0 — 請參閱 [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt)。
