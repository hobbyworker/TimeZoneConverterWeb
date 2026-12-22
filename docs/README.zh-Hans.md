<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="应用图标"></p>

<h1 align="center">网页版时区转换器</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hans/services/time-zone-converter/">网站</a> · <a href="https://hobbyworker.me/zh-hans/projects/time-zone-converter/">博客</a> · <a href="mailto:support@hobbyworker.me">联系</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <b>简体中文</b> · <a href="README.zh-Hant.md">繁體中文</a></p>

这是一个 Web 组件：它能读懂按其他时区写的时间——比如国外文章或公告里的“Tuesday, Dec. 15 at 10 a.m. PT”——告诉你那是你所在地的几点，还能同时换算到你自选的最多五个时区。粘贴文字即可自动填好日期、时间和时区，也可以自己选择。它完全在浏览器中运行，只用浏览器自带的 `Intl`：无需服务器，不用时区库，也不发出任何请求。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="粘贴了“Tuesday, Dec. 15 at 10 a.m. PT”的时区转换器：已填好的日期、时间和时区栏，时区旁边的“in 3 days”，最近记录，以及换算成中欧、韩国和美国东部时间的转换结果">
  </picture>
</p>

| 写法 | 识别方式 |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | 英文月份名称，带不带年份均可 |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | 日在前、以点分隔以及年在前的日期 |
| `12/15/2026 10:00 AM PST` | 按美国习惯月在前；第一个数字大于 12 时日在前 |
| `05/12/2026 18:00 CET` | 只有数字、没有其他线索时，按页面语言的顺序：德语为 12 月 5 日，英语为 5 月 12 日 |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | 用本工具的 22 种语言书写的日期、时间和时区名称 |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | 没有日期的时间：按该时区的今天 |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | UTC 偏移和 ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | 完整写出的时区名称 |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | 时间范围取开始时间，两个时间取第一个 |

它认识 71 个缩写（UTC 和 GMT、PT · PST · PDT、ET · EST · EDT、CET · CEST、BST、IST、JST、KST、AEST 等），并会根据日期自动判断夏令时。有两种情况会按其中一种理解来计算，并在界面上注明，只需点一下就能换成另一种理解：

- **不合季节的缩写**——例如 7 月的 PST——按当天当地的时间（UTC−7）理解，因为很多文章整个夏天都还写着 PST。按字面的时间（UTC−8）也是可选项之一。
- **有多种含义的缩写**按常见含义理解：CST 为美国中部，IST 为印度，BST 为英国夏令时，AST 为大西洋，EST 为美国东部，PST 为美国太平洋。也可以改选中国和古巴、以色列和爱尔兰、孟加拉国、阿拉伯、澳大利亚东部以及菲律宾。完整写出的名称（“Central Standard Time”）则按字面理解。

<p align="center"><img src="../.github/readings.png" width="720" alt="粘贴了“July 4, 10 AM PST”的界面：提示当地 7 月不使用 PST，并给出北美太平洋夏令时间（UTC−7）、UTC−8（按字面）和菲律宾标准时间（UTC+8）三个选项；转换结果标有“夏令时”"></p>

本工具提供 22 种语言：英语、韩语、日语、中文（简体、繁体）、德语、西班牙语（西班牙、拉丁美洲）、法语、意大利语、葡萄牙语（葡萄牙、巴西）、荷兰语、瑞典语、波兰语、俄语、土耳其语、阿拉伯语、印地语、泰语、印度尼西亚语和越南语。工具会跟随所在页面的语言，其他语言则显示为英语。时区名称、日期和星期由浏览器按各语言生成。浅色或深色默认跟随设备设置；页面把自己的设置传给它时，则跟随页面的深色模式。

本仓库的源代码采用 MIT 许可证。顶部的图标仅供展示，它不采用 MIT 许可证，而是采用 CC BY-SA 4.0 许可证（[`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)），用本仓库构建出的文件中也不包含它。

## 试用

时区转换器已在 [hobbyworker.me](https://hobbyworker.me/zh-hans/services/time-zone-converter/) 上线，支持全部 22 种语言。该页面还会显示一张时区地图，地图不属于本仓库。

## 系统要求

- 较新的浏览器：Chrome 或 Edge 111 或更高版本、Safari 16.4 或更高版本、Firefox 113 或更高版本。
- 不连接任何地址。本工具不发出任何请求，也不使用内联脚本或样式，因此内容安全策略（Content Security Policy）只需允许模块本身。

## 构建

```sh
npm install
npm run dev     # 演示页面（端口 5317），带语言和主题切换
npm test        # 单元测试（Vitest）
npm run build   # dist/time-zone-converter.js、其 source map 和 THIRD_PARTY_LICENSES.txt
```

已在 Node.js 24 上验证构建和测试。

`dist/time-zone-converter.js` 是一个包含 Lit 的单一 ES 模块，加载时会注册 `<time-zone-converter>`。发布时请一并附上 `THIRD_PARTY_LICENSES.txt`。

## 使用方法

1. 按文章的原样粘贴时间——整句也可以。日期、时间和时区栏会随输入自动填好。文字中没有时区时，会保留已经选好的时区，因为很多页面只写一次时区。文本框下方那一行的末尾有**示例**，里面有几段文字可以试试。
2. 也可以自己填写各栏：浏览器自带的日期和时间栏、**现在**，以及时区列表。列表以常用时区开头，写法如“Los Angeles (PST/PDT)”，后面是浏览器知道的其他时区。结果始终根据各栏的值计算，所以粘贴之后仍可修改任何一栏。时区旁边会用页面的语言显示这一时刻距现在多久，如“3天后”“5小时前”。
3. 时区可以有其他理解时，选项会显示在各栏下方。文字中没有日期（按当地今天计算）或没有时区（按列表中的时区计算）时，也会有提示说明。
4. **转换结果**以最多五个时区显示这一时刻——起初只有设备的时区，即**跟随系统**。每一行的时区名称本身就是一个列表，所以任何一行，包括第一行，都可以就地切换。各行可以上下移动，最上面一行显示得最大。日期不同时，该行会标出**次日**或**前一天**；那一刻正在实行夏令时时，会标出**夏令时**。没有可转换的内容时，各行显示该时区的当前时间。
5. **最近**保留最近的八次转换；点一下即可重新填好各栏。没有日期的记录，按其所写时区的今天计算。

## 在网页中使用

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| 属性 | 默认值 | |
|---|---|---|
| `locale` | 最近的 `lang` 属性 | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`（西班牙） `es-419`（拉丁美洲） `fr` `pt`（葡萄牙） `pt-br`（巴西） `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`；`zh-TW`、`pt-BR` 等语言标签会映射到对应的语言 |
| `value` | | 启动时要转换的文字 |
| `no-history` | 关闭 | 不在 `localStorage` 中保存最近记录 |

- 浅色或深色由 CSS `color-scheme` 决定，默认跟随设备设置。若要跟随页面的深色模式，请给元素指定 `color-scheme`：`time-zone-converter { color-scheme: inherit; }` 会沿用页面的设置，也可以在页面为深色时指定 `time-zone-converter { color-scheme: dark; }`。不支持 `light-dark()` 的浏览器（Chrome 和 Edge 123 之前、Firefox 120 之前、Safari 17.5 之前）会显示浅色。
- CSS 自定义属性：`--time-zone-converter-accent`、`--time-zone-converter-radius`、`--time-zone-converter-font`。
- `localStorage` 中保存转换结果的时区（`time-zone-converter:zones`）、列表中选择的时区（`time-zone-converter:from`）以及最近记录（`time-zone-converter:recent`）。
- 用户的操作会以可冒泡、composed 的 `time-zone-converter` 事件发出。其 `detail` 绝不包含用户写下的文字、日期或时间：

  | `detail.type` | 发送时机 | 其他字段 |
  |---|---|---|
  | `open` | 元素显示时发送一次 | `count`——转换结果中的时区数 |
  | `convert` | 各栏保持 1.5 秒不变时；同一时间每个页面只发送一次 | `method`（`paste` `example` `fields` `now` `recent`）、`zone`（按原样写的缩写如 `PT`、偏移如 `UTC+9`，或从列表中选择、被理解为其他地方时的 IANA 名称）、有选项时的 `reading`（`usual` `literal` `other`）、`count` |
  | `unread` | 粘贴的文字中没有时间或时区时；每段文字一次 | `result`（`no_time` `no_zone` `none`） |
  | `zones` | 在转换结果中添加、更改、移动或删除时区时 | `action`（`add` `change` `move` `remove`）、`zone`（IANA 名称或 `system`）、`count` |

  另外还导出了 `EVENT_NAME` 和 `TimeZoneConverterEventDetail` 类型。
- `load(text)` 会像粘贴一样转换文字；`clear()` 会清空文字、日期和时间。

子类可以自行安排工具的布局。`render()` 由两个部件组成：`renderTop()`（文字，以及它填入的日期、时间和时区）和 `renderBottom()`（最近记录和转换结果）。每个部件都自带间距，因此可以在前后或中间插入任何内容后重新组合：

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` 不注册任何元素，因此子类可以使用 `time-zone-converter` 这个名称。空的 slot 不占空间，放入其中的内容与工具其他部分的间距相同。

`renderActions()` 在顶部部件标题行的末尾绘制按钮——这里没有任何按钮，子类可以放上自己的。要显示更多结果的子类，可以读取 `writtenTime`（各栏中的日期、时间和时区）、`instantAt(now)`（转换出的时刻，没有时则为现在）和 `resultZones`（转换结果的时区，从上到下），并用 `shiftText()` 以与工具相同的措辞说明日期变化。

底层函数也一并导出，可以脱离界面单独使用：

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` 的第二个参数是读者的语言，可以省略，只用来判断纯数字日期的顺序：`parseWrittenTime('05/12/2026 18:00 CET', 'de')` 为 12 月 5 日，不给出语言时为 5 月 12 日。

`readings()` 给出一个时区的所有理解方式（常见含义、按字面、其他地方），`otherMeanings()` 给出一个缩写所指的其他地方，`isDaylightSaving()` 判断某个时区在某一时刻是否处于夏令时。所有函数都以“现在”为参数，从不自行读取时钟或设备的时区。

## 结构

```
src/
├── core/       识别书写的时间、换算、缩写及其其他含义、localStorage（不含界面）
├── i18n/       en（原文）、ko、ja、zh-hans、zh-hant、id、es、es-419、fr、pt、pt-br、vi、de、it、pl、ru、th、ar、nl、sv、tr、hi
├── ui/         <time-zone-converter> 元素（Lit）— 页面的语言、时区名称和列表、最近记录、事件、样式
├── index.ts    公共 API；不注册任何元素
└── auto.ts     打包入口；注册 <time-zone-converter>
tests/          Vitest — 上述所有格式、跨越夏令时切换的换算、语言包、列表
docs/           这些 README
index.html      演示页面
LICENSES/       顶部图标的许可证（CC BY-SA 4.0）
```

每个语言包都与 `en.ts` 具有相同的键和占位符，由类型检查和测试来保证。
能识别的所有格式都在 `tests/parse.test.ts` 和 `tests/languages.test.ts` 中。

## 限制

- 英文城市名称（“Seoul time”）、“tomorrow”之类的词、没有月份的日子（“the 25th at 10 AM”）以及不带冒号的 24 小时制时间（“1800”）无法识别。
- 小写缩写只在紧跟 am 或 pm 时才识别（“10am pst”）：在 24 小时制时间之后，“ist”和“est”往往是德语或法语单词。
- 在英文文本中，不带年份的 `12/15` 不会被当作日期，因此“24/7”也不会。
- 日期和时间栏及其弹出窗口由浏览器以它自己的语言绘制，而不是页面的语言。
- 时区名称因浏览器而异。浏览器在某个日期没有该时区的名称时，会改用较短的名称或城市名。

## 许可证

MIT — 参见 [LICENSE](../LICENSE)。顶部的图标采用 CC BY-SA 4.0 — 参见 [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt)。
