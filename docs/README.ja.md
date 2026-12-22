<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="アプリアイコン"></p>

<h1 align="center">Web用タイムゾーン変換ツール</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ja/services/time-zone-converter/">ウェブサイト</a> · <a href="https://hobbyworker.me/ja/projects/time-zone-converter/">ブログ</a> · <a href="mailto:support@hobbyworker.me">お問い合わせ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <b>日本語</b> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

別のタイムゾーンで書かれた時刻（海外の記事やお知らせにある「Tuesday, Dec. 15 at 10 a.m. PT」のようなもの）を読み取り、自分のいる場所と、自分で選んだ最大5つのタイムゾーンで何時になるかを示すWebコンポーネントです。テキストを貼り付ければ日付・時刻・タイムゾーンが入力され、自分で選ぶこともできます。ブラウザに組み込まれた`Intl`だけを使ってブラウザ内で完結するので、サーバーもタイムゾーンライブラリも不要で、リクエストも一切送りません。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="「Tuesday, Dec. 15 at 10 a.m. PT」を貼り付けたタイムゾーン変換ツール：入力済みの日付・時刻・タイムゾーンの欄、タイムゾーンの横の「in 3 days」、最近の項目、中央ヨーロッパ・韓国・米国東部の時刻で表示された変換結果">
  </picture>
</p>

| 表記 | 読み取り方 |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | 英語の月名（年はあってもなくてもよい） |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | 日が先の日付、ドット区切りの日付、年が先の日付 |
| `12/15/2026 10:00 AM PST` | 米国式に月が先。最初の数字が12を超えるときは日が先 |
| `05/12/2026 18:00 CET` | 数字だけでほかに手がかりがないときは、ページの言語の順序（ドイツ語なら12月5日、英語なら5月12日） |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | ツールの22言語で書かれた日付、時刻、タイムゾーン名 |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | 日付のない時刻：そのタイムゾーンの今日 |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | UTCオフセットとISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | 省略せずに書かれたタイムゾーン名 |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | 範囲なら開始時刻、時刻が2つあれば最初のほう |

UTCとGMT、PT・PST・PDT、ET・EST・EDT、CET・CEST、BST、IST、JST、KST、AESTなど71の略称に対応し、夏時間かどうかは日付から判断します。次の2つのケースは一方の読み方に決めて計算し、そのことを画面に示します。ワンタップで別の読み方に切り替えられます。

- **時期の合わない略称**（7月のPSTなど）は、その日の現地時刻（UTC−7）として読み取ります。夏のあいだもPSTと書き続ける記事が多いためです。書かれたとおりの時刻（UTC−8）も選択肢の1つです。
- **意味が複数ある略称**は、一般的な意味で読み取ります。CSTは米国中部、ISTはインド、BSTは英国夏時間、ASTは大西洋、ESTは米国東部、PSTは米国太平洋です。代わりに中国とキューバ、イスラエルとアイルランド、バングラデシュ、アラビア、オーストラリア東部、フィリピンを選べます。省略せずに書かれた名前（「Central Standard Time」）は、書かれたとおりに受け取ります。

<p align="center"><img src="../.github/readings.png" width="720" alt="「July 4, 10 AM PST」を貼り付けた画面：7月の現地ではPSTが使われていないという注記と、米国太平洋夏時間（UTC−7）・UTC−8（表記どおり）・フィリピン標準時（UTC+8）の選択肢、「夏時間」の印が付いた変換結果"></p>

このツールは22の言語で表示されます：英語・韓国語・日本語・中国語（簡体字・繁体字）・ドイツ語・スペイン語（スペイン・中南米）・フランス語・イタリア語・ポルトガル語（ポルトガル・ブラジル）・オランダ語・スウェーデン語・ポーランド語・ロシア語・トルコ語・アラビア語・ヒンディー語・タイ語・インドネシア語・ベトナム語。置かれたページの言語に従い、それ以外の言語では英語で表示されます。タイムゾーン名・日付・曜日は、ブラウザが各言語で表示します。ライト・ダークは標準では端末の設定に従い、ページが引き渡せばページのダークモードに従います。

このリポジトリのソースはMITライセンスです。冒頭のアイコンは紹介のために置いた画像で、MITライセンスではなくCC BY-SA 4.0です（[`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)）。このリポジトリからビルドしたものには含まれません。

## 試してみる

タイムゾーン変換ツールは[hobbyworker.me](https://hobbyworker.me/ja/services/time-zone-converter/)で公開しており、22の言語すべてで使えます。そのページにはタイムゾーンの地図もありますが、地図はこのリポジトリには含まれていません。

## 動作環境

- 現行のブラウザ：ChromeまたはEdge 111以降、Safari 16.4以降、Firefox 113以降
- どこにも通信しません。リクエストを送らず、インラインのスクリプトやスタイルも使わないため、Content Security Policyではモジュール自体を許可するだけで済みます。

## ビルド

```sh
npm install
npm run dev     # デモページ（ポート5317、言語とテーマの切り替え付き）
npm test        # ユニットテスト（Vitest）
npm run build   # dist/time-zone-converter.js・そのソースマップ・THIRD_PARTY_LICENSES.txt
```

Node.js 24でビルドとテストを確認しています。

`dist/time-zone-converter.js`はLitを含む単一のESモジュールで、読み込まれると`<time-zone-converter>`を登録します。配布するときは`THIRD_PARTY_LICENSES.txt`も一緒に含めてください。

## 使い方

1. 記事に書かれているとおりに時刻を貼り付けます。文全体でも構いません。入力するそばから日付・時刻・タイムゾーンの欄が埋まります。タイムゾーンが書かれていないテキストでは、すでに選んであるタイムゾーンがそのまま残ります。タイムゾーンを一度しか書かないページが多いためです。テキストボックスの下の行の末尾にある**入力例**には、試せるテキストがいくつか用意されています。
2. 欄を自分で埋めることもできます。ブラウザ標準の日付・時刻の欄、**現在**、そしてタイムゾーンのリストです。リストは「Los Angeles (PST/PDT)」のように書かれたよく使うタイムゾーンから始まり、そのあとにブラウザが知っているほかのタイムゾーンが続きます。答えは常に欄の値から計算するので、貼り付けたあとでもどの欄でも変更できます。タイムゾーンの横には、その瞬間と今との差が「3 日後」「5 時間前」のようにページの言語で表示されます。
3. タイムゾーンを別の意味にも読める場合は、欄の下に選択肢が表示されます。テキストに日付がなかったとき（現地の今日を使用）や、タイムゾーンがなかったとき（リストのタイムゾーンを使用）も、注記でそう知らせます。
4. **変換結果**には、その瞬間が最大5つのタイムゾーンで表示されます。最初は端末のタイムゾーン（**システムに従う**）だけです。各行のタイムゾーン名がそのままリストになっているので、最初の行も含めて、どの行もその場で切り替えられます。行は上下に移動でき、いちばん上の行が最も大きく表示されます。日付が違う行には**翌日**または**前日**、その瞬間に夏時間が適用されている行には**夏時間**と表示されます。変換するものがないときは、各行にそのタイムゾーンの現在時刻を表示します。
5. **最近の項目**には直近8件の変換が残り、タップすると欄にもう一度入力されます。日付のない項目は、それが書かれた場所の今日になります。

## ページへの組み込み

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| 属性 | 既定値 | |
|---|---|---|
| `locale` | 最も近い`lang`属性 | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`（スペイン） `es-419`（中南米） `fr` `pt`（ポルトガル） `pt-br`（ブラジル） `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`。`zh-TW`や`pt-BR`などのタグも対応する言語に割り当てる |
| `value` | | 最初に変換するテキスト |
| `no-history` | オフ | 最近の項目を`localStorage`に保存しない |

- ライト・ダークはCSSの`color-scheme`に従い、標準では端末の設定になります。ページのダークモードに合わせるには、要素に`color-scheme`を指定します。`time-zone-converter { color-scheme: inherit; }`ならページの設定を引き継ぎ、ページがダークのあいだ`time-zone-converter { color-scheme: dark; }`を指定しても構いません。`light-dark()`に対応していないブラウザ（Chrome・Edge 123、Firefox 120、Safari 17.5より前）ではライトの色で表示されます。
- CSSカスタムプロパティ：`--time-zone-converter-accent`・`--time-zone-converter-radius`・`--time-zone-converter-font`。
- `localStorage`には、変換結果のタイムゾーン（`time-zone-converter:zones`）、リストで選んだタイムゾーン（`time-zone-converter:from`）、最近の項目（`time-zone-converter:recent`）を保存します。
- 利用者の操作は、バブリングするcomposedな`time-zone-converter`イベントとして送られます。利用者が書いたテキスト・日付・時刻が`detail`に含まれることはありません。

  | `detail.type` | 送られるとき | ほかのフィールド |
  |---|---|---|
  | `open` | 要素が表示されたときに1回 | `count`：変換結果のタイムゾーンの数 |
  | `convert` | 欄が1.5秒間変わらなかったとき。同じ時刻はページごとに1回 | `method`（`paste` `example` `fields` `now` `recent`）、`zone`（`PT`のような書かれたままの略称、`UTC+9`のようなオフセット、またはリストで選んだときや別の場所として読んだときはIANA名）、選択肢があったときは`reading`（`usual` `literal` `other`）、`count` |
  | `unread` | 貼り付けたテキストに時刻かタイムゾーンがないとき。テキストごとに1回 | `result`（`no_time` `no_zone` `none`） |
  | `zones` | 変換結果でタイムゾーンを追加・変更・移動・削除したとき | `action`（`add` `change` `move` `remove`）、`zone`（IANA名または`system`）、`count` |

  `EVENT_NAME`と`TimeZoneConverterEventDetail`型もエクスポートしています。
- `load(text)`は、貼り付けたときと同じようにテキストを変換します。`clear()`はテキスト・日付・時刻を空にします。

サブクラスはツールのレイアウトを自分で組み立てられます。`render()`は`renderTop()`（テキストと、それが埋める日付・時刻・タイムゾーン）と`renderBottom()`（最近の項目と変換結果）の2つの部品でできており、部品ごとに自分の間隔を持っているので、前後や間に何かを挟んで組み直せます。

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts`は何も登録しないので、サブクラスが`time-zone-converter`という名前を使えます。空のslotは場所を取らず、そこに入れたものはツールのほかの部分と同じ間隔で並びます。

`renderActions()`は上の部品のタイトル行の末尾にボタンを描きます。ここでは何も描かないので、サブクラスが自分のボタンを置けます。答えをさらに表示するサブクラスは、`writtenTime`（欄の日付・時刻・タイムゾーン）、`instantAt(now)`（変換した瞬間。まだなければ現在）、`resultZones`（変換結果のタイムゾーン。上から順）を読み取り、日付のずれは`shiftText()`でツールと同じ言葉で示します。

構成部品もエクスポートしているので、UIを使わずに利用することもできます。

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()`は、省略できる2番目の引数として読む人の言語を受け取ります。使うのは数字だけの日付の順序を決めるときだけです。`parseWrittenTime('05/12/2026 18:00 CET', 'de')`は12月5日、言語を渡さなければ5月12日と読みます。

`readings()`はタイムゾーンのあらゆる読み方（一般的な意味、書かれたとおり、別の場所）を、`otherMeanings()`は略称が指すほかの場所を返し、`isDaylightSaving()`はある瞬間にそのタイムゾーンが夏時間かどうかを判定します。どの関数も「現在」を引数として受け取り、時計や端末のタイムゾーンを自分で読むことはありません。

## 構成

```
src/
├── core/       書かれた時刻の読み取り、変換、略称とそのほかの意味、localStorage（UIなし）
├── i18n/       en（原文）・ko・ja・zh-hans・zh-hant・id・es・es-419・fr・pt・pt-br・vi・de・it・pl・ru・th・ar・nl・sv・tr・hi
├── ui/         <time-zone-converter>要素（Lit）— ページの言語、タイムゾーン名とリスト、最近の項目、イベント、スタイル
├── index.ts    公開API。何も登録しない
└── auto.ts     バンドルのエントリポイント。<time-zone-converter>を登録する
tests/          Vitest — 上のすべての形式、夏時間の切り替えをまたぐ変換、翻訳カタログ、リスト
docs/           これらのREADME
index.html      デモページ
LICENSES/       冒頭のアイコンのライセンス（CC BY-SA 4.0）
```

どの翻訳カタログも`en.ts`と同じキーとプレースホルダーを持ち、型チェッカーとテストでそれを保証しています。
読み取れる形式はすべて`tests/parse.test.ts`と`tests/languages.test.ts`にあります。

## 制限事項

- 英語の都市名（「Seoul time」）、「tomorrow」のような語、月のない日付（「the 25th at 10 AM」）、コロンのない24時間表記（「1800」）は読み取れません。
- 小文字の略称は、amやpmの直後でしか読み取りません（「10am pst」）。24時間表記のあとの「ist」や「est」は、ドイツ語やフランス語の単語であることが多いためです。
- 英語の文では、年のない`12/15`は日付として読まないので、「24/7」も日付にはなりません。
- 日付・時刻の欄とそのポップアップは、ページの言語ではなくブラウザ自身の言語で表示されます。
- タイムゾーン名はブラウザによって異なります。ある日付のタイムゾーンにブラウザが名前を持っていない場合は、短い名前か都市名を使います。

## ライセンス

MIT — [LICENSE](../LICENSE)を参照してください。冒頭のアイコンはCC BY-SA 4.0 — [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt)を参照してください。
