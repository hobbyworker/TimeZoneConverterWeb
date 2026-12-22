<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="앱 아이콘"></p>

<h1 align="center">웹에서 쓰는 시간대 변환기</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ko/services/time-zone-converter/">웹사이트</a> · <a href="https://hobbyworker.me/ko/projects/time-zone-converter/">블로그</a> · <a href="mailto:support@hobbyworker.me">문의</a></p>

<p align="center"><a href="../README.md">English</a> · <b>한국어</b> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

다른 시간대로 적힌 시간 — 외국 기사나 공지의 "Tuesday, Dec. 15 at 10 a.m. PT" 같은 것 — 을 읽어, 내가 있는 곳과 직접 고른
시간대 최대 다섯 곳에서 몇 시인지 알려 주는 웹 컴포넌트입니다. 글을 붙여 넣으면 날짜 · 시각 · 시간대가 채워지고, 직접 고를 수도
있습니다. 브라우저에 들어 있는 `Intl` 만 써서 모든 일이 브라우저 안에서 끝나므로 서버도, 시간대 라이브러리도, 요청도 없습니다.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="'Tuesday, Dec. 15 at 10 a.m. PT' 를 붙여 넣은 시간대 변환기 — 채워진 날짜 · 시각 · 시간대 칸, 시간대 옆의 'in 3 days', 최근 항목, 중부 유럽 · 한국 · 미국 동부 시간으로 나온 변환 결과">
  </picture>
</p>

| 적힌 시간 | 읽는 방식 |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | 영어 월 이름. 연도는 있어도 없어도 됨 |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | 일이 먼저 오는 날짜, 점으로 나눈 날짜, 연도가 먼저 오는 날짜 |
| `12/15/2026 10:00 AM PST` | 미국식으로 월이 먼저. 첫 숫자가 12 를 넘으면 일이 먼저 |
| `05/12/2026 18:00 CET` | 숫자만 있고 달리 알 길이 없으면 페이지 언어의 순서로 — 독일어면 12월 5일, 영어면 5월 12일 |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | 도구의 22개 언어로 쓴 날짜 · 시각 · 시간대 이름 |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | 날짜 없는 시각 — 그 시간대의 오늘 |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | UTC 오프셋과 ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | 풀어 쓴 시간대 이름 |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | 범위는 시작 시각, 시각이 둘이면 첫 번째 |

약어 71개를 압니다 — UTC 와 GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST 등. 서머타임은 날짜를
보고 알아서 계산합니다. 다음 두 경우는 한쪽으로 정해 계산하고, 화면에 그렇게 읽었다고 알리며, 한 번 눌러 다르게 읽을 수 있습니다.

- **계절이 맞지 않는 약어** — 7월의 PST — 는 그날 그곳의 현지 시간(UTC−7)으로 읽습니다. 여름 내내 PST 라고 적는 기사가
  많아서입니다. 적힌 그대로의 시간(UTC−8)도 선택지에 있습니다.
- **뜻이 여럿인 약어** 는 흔히 쓰는 뜻으로 읽습니다 — CST 는 미국 중부, IST 는 인도, BST 는 영국 서머타임, AST 는 대서양,
  EST 는 미국 동부, PST 는 미국 태평양. 대신 중국과 쿠바, 이스라엘과 아일랜드, 방글라데시, 아라비아, 호주 동부, 필리핀을 고를 수
  있습니다. 이름을 다 풀어 쓴 것("Central Standard Time")은 적힌 그대로 받아들입니다.

<p align="center"><img src="../.github/readings.png" width="720" alt="'July 4, 10 AM PST' 를 붙여 넣은 화면 — 7월에는 그곳에서 PST 를 쓰지 않는다는 알림과 미 태평양 하계 표준시(UTC−7) · UTC−8 (적힌 그대로) · 필리핀 표준시(UTC+8) 선택지, 서머타임 배지가 붙은 변환 결과"></p>

도구는 22개 언어로 나옵니다 — 영어 · 한국어 · 일본어 · 중국어(간체 · 번체) · 독일어 · 스페인어(스페인 · 중남미) ·
프랑스어 · 이탈리아어 · 포르투갈어(포르투갈 · 브라질) · 네덜란드어 · 스웨덴어 · 폴란드어 · 러시아어 · 튀르키예어 · 아랍어 ·
힌디어 · 태국어 · 인도네시아어 · 베트남어. 들어간 페이지의 언어를 따르고, 그 밖의 언어에서는 영어로 나옵니다. 시간대 이름 · 날짜 ·
요일은 브라우저가 언어마다 만들어 줍니다. 라이트 · 다크는 기본으로 기기 설정을 따르고, 페이지가 넘겨 주면 페이지의 다크 모드를
따릅니다.

이 저장소의 소스는 MIT 라이선스입니다. 맨 위의 아이콘은 보여 주려고 둔 것으로 MIT 가 아니라 CC BY-SA 4.0 이고
([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), 이 저장소의 빌드에는 들어가지 않습니다.

## 써 보기

시간대 변환기는 [hobbyworker.me](https://hobbyworker.me/ko/services/time-zone-converter/) 에서 22개 언어로 쓸 수 있습니다.
그 페이지에는 시간대 지도도 있는데, 지도는 이 저장소에 들어 있지 않습니다.

## 요구 사항

- 최신 브라우저 — Chrome · Edge 111 이상, Safari 16.4 이상, Firefox 113 이상
- 아무 곳에도 접속하지 않습니다. 도구는 요청을 보내지 않고 인라인 스크립트나 스타일도 쓰지 않으므로, Content Security Policy 는
  모듈 자체만 허용하면 됩니다.

## 빌드

```sh
npm install
npm run dev     # 데모 페이지(포트 5317) — 언어 · 테마 전환
npm test        # 단위 테스트 (Vitest)
npm run build   # dist/time-zone-converter.js, 소스 맵, THIRD_PARTY_LICENSES.txt
```

Node.js 24 에서 빌드와 테스트를 확인했습니다.

`dist/time-zone-converter.js` 는 Lit 을 담은 ES 모듈 하나이고, 불러오면 `<time-zone-converter>` 를 등록합니다. 배포할 때는
`THIRD_PARTY_LICENSES.txt` 를 함께 둡니다.

## 쓰는 법

1. 기사에 적힌 시간을 그대로 붙여 넣습니다 — 문장 전체여도 됩니다. 입력하는 대로 날짜 · 시각 · 시간대 칸이 채워집니다.
   시간대가 없는 글은 이미 고른 시간대를 그대로 둡니다. 시간대를 한 번만 밝히는 페이지가 많아서입니다. 입력 상자 아래
   줄 끝의 **예시** 를 누르면 넣어 볼 만한 글이 몇 개 나옵니다.
2. 칸을 직접 채워도 됩니다 — 브라우저 기본 날짜 · 시각 칸, **지금**, 그리고 시간대 목록. 목록은 "Los Angeles (PST/PDT)" 처럼
   적힌 자주 쓰는 시간대로 시작하고, 그 뒤에 브라우저가 아는 다른 시간대가 이어집니다. 답은 언제나 칸의 값으로 계산하므로,
   붙여 넣은 뒤에도 어느 칸이든 고칠 수 있습니다. 시간대 옆에는 그 순간이 지금으로부터 얼마나 떨어져 있는지가
   "3일 후", "5시간 전" 처럼 페이지의 언어로 나옵니다.
3. 시간대를 다르게 읽을 수 있으면 칸 아래에 선택지가 나옵니다. 글에 날짜가 없었거나(그곳의 오늘로 계산) 시간대가
   없었으면(목록의 시간대로 계산) 그렇다고 알려 줍니다.
4. **변환 결과** 는 그 순간을 시간대 최대 다섯 곳에서 보여 줍니다 — 처음에는 기기의 시간대인 **시스템 따름** 하나뿐입니다.
   줄마다 시간대 이름이 곧 목록이라, 첫 줄을 포함해 어느 줄이든 그 자리에서 바꿀 수 있습니다. 줄은 위아래로 옮길 수 있고,
   맨 위 줄이 가장 크게 나옵니다. 날짜가 다르면 **다음 날** 이나 **전날**, 그 순간 서머타임이면 **서머타임** 이 붙습니다.
   변환할 것이 없으면 줄마다 그 시간대의 지금 시각을 보여 줍니다.
5. **최근 항목** 은 최근 변환 8개를 남기고, 누르면 칸을 다시 채웁니다. 날짜가 없던 항목은 그 시간이 적힌 곳의 오늘입니다.

## 페이지에 넣기

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| 속성 | 기본값 | |
|---|---|---|
| `locale` | 가장 가까운 `lang` 속성 | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`(스페인) `es-419`(중남미) `fr` `pt`(포르투갈) `pt-br`(브라질) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`. `zh-TW` · `pt-BR` 같은 태그도 알맞게 바꿉니다 |
| `value` | | 시작할 때 변환할 글 |
| `no-history` | 꺼짐 | 최근 항목을 `localStorage` 에 남기지 않음 |

- 라이트 · 다크는 CSS `color-scheme` 을 따르고, 기본은 기기 설정입니다. 페이지의 다크 모드를 따르게 하려면 요소에 `color-scheme` 을 줍니다 —
  `time-zone-converter { color-scheme: inherit; }` 은 페이지의 것을 물려받고, 페이지가 다크일 때 `time-zone-converter { color-scheme: dark; }` 를 줘도
  됩니다. `light-dark()` 를 모르는 브라우저(Chrome · Edge 123, Firefox 120, Safari 17.5 미만)에서는 라이트 색으로 나옵니다.
- CSS 사용자 속성: `--time-zone-converter-accent`, `--time-zone-converter-radius`, `--time-zone-converter-font`
- `localStorage` 에는 변환 결과의 시간대(`time-zone-converter:zones`), 목록에서 고른 시간대(`time-zone-converter:from`),
  최근 항목(`time-zone-converter:recent`)을 둡니다.
- 사용자의 동작은 버블링 · composed `time-zone-converter` 이벤트로 나갑니다. `detail` 에는 사용자가 적은 글 · 날짜 · 시각이
  담기지 않습니다.

  | `detail.type` | 보내는 때 | 다른 필드 |
  |---|---|---|
  | `open` | 요소가 화면에 나왔을 때 한 번 | `count` — 변환 결과의 시간대 수 |
  | `convert` | 칸이 1.5초 동안 그대로일 때. 같은 시간은 페이지마다 한 번 | `method`(`paste` `example` `fields` `now` `recent`), `zone`(`PT` 처럼 적힌 그대로의 약어, `UTC+9` 같은 오프셋, 또는 목록에서 골랐거나 다른 곳으로 읽었을 때는 IANA 이름), 선택지가 있었으면 `reading`(`usual` `literal` `other`), `count` |
  | `unread` | 붙여 넣은 글에 시각이나 시간대가 없을 때. 글마다 한 번 | `result`(`no_time` `no_zone` `none`) |
  | `zones` | 변환 결과에서 시간대를 추가 · 변경 · 이동 · 삭제했을 때 | `action`(`add` `change` `move` `remove`), `zone`(IANA 이름 또는 `system`), `count` |

  `EVENT_NAME` 과 `TimeZoneConverterEventDetail` 타입도 내보냅니다.
- `load(text)` 는 붙여 넣은 것처럼 글을 변환하고, `clear()` 는 글 · 날짜 · 시각을 비웁니다.

하위 클래스가 도구의 배치를 직접 정할 수 있습니다. `render()` 는 두 부품 — `renderTop()`(글, 그리고 글이 채우는 날짜 · 시각 · 시간대), `renderBottom()`(최근 항목과
변환 결과) — 으로 되어 있고, 부품마다 자기 간격을 가지고 있어 앞뒤나 사이에 무엇을 넣어 다시 이어 붙여도 됩니다.

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` 는 아무것도 등록하지 않으므로 하위 클래스가 `time-zone-converter` 이름을 쓸 수 있습니다. 빈 slot 은 자리를 차지하지 않고, 그 안에 넣은 것은
도구의 다른 부분과 같은 간격으로 놓입니다.

`renderActions()` 는 위쪽 부품의 제목 줄 끝에 버튼을 그립니다 — 여기서는 아무것도 그리지 않으므로 하위 클래스가 자기 버튼을 둘 수
있습니다. 답을 더 보여 주는 하위 클래스는 `writtenTime`(칸의 날짜 · 시각 · 시간대), `instantAt(now)`(변환한 순간, 없으면 지금),
`resultZones`(변환 결과의 시간대, 맨 위부터)를 읽고, 날짜가 달라진 것은 `shiftText()` 로 도구와 같은 말로 알립니다.

부품도 화면 없이 쓸 수 있게 내보냅니다.

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` 은 둘째 인자로 읽는 사람의 언어를 받습니다(없어도 됩니다). 숫자로만 쓴 날짜의 순서를 정할 때만
씁니다: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` 는 12월 5일, 언어가 없으면 5월 12일입니다.

`readings()` 는 시간대를 읽을 수 있는 모든 방식(흔히 쓰는 뜻, 적힌 그대로, 다른 곳)을, `otherMeanings()` 는 약어가 가리키는 다른
곳을, `isDaylightSaving()` 은 어느 순간 그 시간대가 서머타임인지를 알려 줍니다. 모든 함수는 "지금"을 인자로 받고, 시계나 기기의
시간대를 스스로 읽지 않습니다.

## 구조

```
src/
├── core/       적힌 시간 읽기 · 변환 · 약어와 그 다른 뜻 · localStorage (화면 없음)
├── i18n/       en(원문) · ko · ja · zh-hans · zh-hant · id · es · es-419 · fr · pt · pt-br · vi · de · it · pl · ru · th · ar · nl · sv · tr · hi
├── ui/         <time-zone-converter> 요소 (Lit) — 페이지의 언어, 시간대 이름과 목록, 최근 항목, 이벤트, 스타일
├── index.ts    공개 API — 아무것도 등록하지 않음
└── auto.ts     번들의 진입점 — <time-zone-converter> 를 등록
tests/          Vitest — 위의 모든 형식, 서머타임이 바뀌는 때를 넘는 변환, 번역 카탈로그, 목록
docs/           이 README 들
index.html      데모 페이지
LICENSES/       맨 위 아이콘의 라이선스 (CC BY-SA 4.0)
```

모든 카탈로그는 `en.ts` 와 키 · 자리표시자가 같아야 하고, 타입 검사와 테스트가 이를 지킵니다.
읽는 형식은 모두 `tests/parse.test.ts` · `tests/languages.test.ts` 에 있습니다.

## 한계

- 영어로 쓴 도시 이름("Seoul time"), "tomorrow" · "내일" 같은 말, 달 없이 날만 적은 것("25일 오전 10시"), 콜론 없는
  24시간 표기("1800")는 읽지 않습니다.
- 소문자 약어는 am · pm 바로 뒤에서만 읽습니다("10am pst"). 24시간 표기 뒤의 "ist" · "est" 는 독일어나 프랑스어 낱말인 경우가
  많아서입니다.
- 영어 글에서 연도 없는 `12/15` 는 날짜로 읽지 않습니다. 그래서 "24/7" 도 날짜가 아닙니다.
- 날짜 · 시각 칸과 그 팝업은 브라우저가 페이지의 언어가 아니라 브라우저 자신의 언어로 그립니다.
- 시간대 이름은 브라우저마다 다릅니다. 어느 날짜에 그 시간대의 이름이 없으면 더 짧은 이름이나 도시 이름을 씁니다.

## 라이선스

MIT — [LICENSE](../LICENSE) 를 보세요. 맨 위의 아이콘은 CC BY-SA 4.0 — [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt) 를 보세요.
