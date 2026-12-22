<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone da aplicação"></p>

<h1 align="center">Conversor de fusos horários para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt/services/time-zone-converter/">Site</a> · <a href="https://hobbyworker.me/pt/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <b>Português (Portugal)</b> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que lê uma hora escrita para outro fuso horário — «Tuesday, Dec. 15 at 10 a.m. PT» num artigo ou
anúncio do estrangeiro — e indica a que horas corresponde onde está, e também em até cinco fusos horários à sua
escolha. Cole o texto e a ferramenta preenche a data, a hora e o fuso horário; também os pode escolher. Funciona
inteiramente no browser, com o próprio `Intl` do browser: sem servidor, sem biblioteca de fusos horários e sem
pedidos.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O conversor de fusos horários com «Tuesday, Dec. 15 at 10 a.m. PT» colado: os campos de data, hora e fuso horário preenchidos, «in 3 days» ao lado do fuso horário, as conversões recentes e as horas convertidas para a hora da Europa Central, da Coreia e da costa leste dos EUA">
  </picture>
</p>

| Escrito | Lido como |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | nomes dos meses em inglês, com ou sem o ano |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | dia primeiro, datas com pontos e com o ano primeiro |
| `12/15/2026 10:00 AM PST` | mês primeiro, como nos EUA; dia primeiro quando o primeiro número é superior a 12 |
| `05/12/2026 18:00 CET` | só números e nenhuma outra pista: na ordem da língua da página — 5 de dezembro em alemão, 12 de maio em inglês |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | datas, horas e nomes de fusos horários nas 22 línguas da ferramenta |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | uma hora sem data: hoje nesse fuso horário |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | desvios em relação ao UTC e ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | nomes de fusos horários escritos por extenso |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | o início de um intervalo, a primeira de duas horas |

Conhece 71 abreviaturas — UTC e GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST e as
restantes — e determina a hora de verão a partir da data. Dois casos são resolvidos de uma forma fixa, indicada no
ecrã, e podem ser lidos de outra forma com um toque:

- **Uma abreviatura fora de época** — PST em julho — é lida como a hora local desse lugar nesse dia (UTC−7), já que
  muitos artigos continuam a escrever PST durante todo o verão. A hora exatamente tal como escrita (UTC−8) é uma
  das opções.
- **Uma abreviatura com mais de um significado** é lida da forma habitual: CST como a hora central dos EUA, IST
  como a Índia, BST como a hora de verão britânica, AST como a hora do Atlântico, EST como a hora do leste dos EUA
  e PST como a hora do Pacífico dos EUA. China e Cuba, Israel e Irlanda, Bangladesh, Arábia, leste da Austrália e
  Filipinas são oferecidos como alternativa. Um nome escrito por extenso («Central Standard Time») é tomado à
  letra.

<p align="center"><img src="../.github/readings.png" width="720" alt="«July 4, 10 AM PST» colado: uma nota a indicar que PST não está em uso no local em julho, com as opções Hora de verão do Pacífico norte-americana (UTC−7), UTC−8 (tal como escrito) e Hora padrão das Filipinas (UTC+8), e as horas convertidas assinaladas com Hora de verão"></p>

A ferramenta está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional), alemão,
espanhol (de Espanha e da América Latina), francês, italiano, português (de Portugal e do Brasil), neerlandês,
sueco, polaco, russo, turco, árabe, hindi, tailandês, indonésio e vietnamita — e segue o idioma da página em que
está. Em qualquer outro idioma, aparece em inglês. Os nomes dos fusos horários, as datas e os dias da semana vêm do
browser, em cada idioma. O modo claro ou escuro segue a definição do dispositivo, ou o modo escuro da página, se a
página o transmitir.

O código-fonte deste repositório está sob a licença MIT. O ícone no topo é mostrado apenas como referência: não está
abrangido pela licença MIT, mas pela CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), e as
compilações deste repositório não o incluem.

## Experimentar

O conversor de fusos horários funciona em
[hobbyworker.me](https://hobbyworker.me/pt/services/time-zone-converter/), em todos os 22 idiomas. Essa página
mostra também um mapa de fusos horários, que não faz parte deste repositório.

## Requisitos

- Um browser atual: Chrome ou Edge 111 ou posterior, Safari 16.4 ou posterior, Firefox 113 ou posterior.
- Não é contactado nenhum endereço. A ferramenta não faz pedidos nem usa scripts ou estilos inline, por isso uma
  Content Security Policy só tem de permitir o próprio módulo.

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5317, com seletores de idioma e tema
npm test        # testes unitários (Vitest)
npm run build   # dist/time-zone-converter.js, o respetivo source map e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados com o Node.js 24.

`dist/time-zone-converter.js` é um único módulo ES que inclui o Lit e regista `<time-zone-converter>` ao ser
carregado. Distribua o `THIRD_PARTY_LICENSES.txt` juntamente com ele.

## Como utilizar

1. Cole uma hora tal como o artigo a escreve — a frase inteira também serve. Os campos de data, hora e fuso horário
   são preenchidos à medida que escreve. Um texto que não indique nenhum fuso horário mantém o que já estava
   escolhido, já que muitas páginas só indicam o fuso uma vez. O botão **Exemplos**, no fim da linha por baixo da
   caixa de texto, tem alguns textos para experimentar.
2. Ou preencha os campos: os campos de data e hora do próprio browser, **Agora** e uma lista de fusos horários que
   começa pelos mais comuns, escritos como «Los Angeles (PST/PDT)», seguidos dos restantes fusos horários que o
   browser conhece. A resposta é sempre calculada a partir dos campos, por isso qualquer um deles pode ser alterado
   depois de colar. Ao lado do fuso horário, a ferramenta indica quanto falta para esse momento ou há quanto tempo
   passou — «dentro de 3 dias», «há 5 horas» — no idioma da página.
3. Quando o fuso horário pode ser lido de outra forma, as opções aparecem por baixo dos campos. Uma nota indica
   também quando o texto não tinha data (foi usada a data de hoje no local) ou fuso horário (foi usado o da lista).
4. Em **Horas convertidas** aparece esse momento em até cinco fusos horários — de início, só o do dispositivo,
   **Seguir o sistema**. O nome do fuso horário de cada linha é uma lista, por isso qualquer linha, incluindo a
   primeira, pode ser mudada no próprio sítio. As linhas sobem e descem, e a de cima é mostrada em maior tamanho.
   Uma linha indica **Dia seguinte** ou **Dia anterior** quando a data é diferente, e **Hora de verão** quando a
   hora de verão está em vigor nesse momento. Sem nada para converter, as linhas mostram a hora atual em cada fuso.
5. **Recentes** guarda as últimas oito conversões; tocar numa delas volta a preencher os campos. Uma sem data
   corresponde a hoje, no fuso em que foi escrita.

## Como utilizar numa página web

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Atributo | Predefinição | |
|---|---|---|
| `locale` | o atributo `lang` mais próximo | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; as etiquetas de idioma como `zh-TW` ou `pt-BR` são associadas ao idioma correspondente |
| `value` | | um texto a converter no início |
| `no-history` | desativado | não guarda conversões recentes no `localStorage` |

- O modo claro ou escuro vem do `color-scheme` do CSS e, por predefinição, segue o dispositivo. Para seguir o modo
  escuro da página, atribua ao elemento um `color-scheme`: `time-zone-converter { color-scheme: inherit; }` herda o
  da página, ou use `time-zone-converter { color-scheme: dark; }` enquanto a página estiver escura. Os browsers sem
  `light-dark()` (Chrome e Edge antes da 123, Firefox antes da 120, Safari antes da 17.5) mostram as cores claras.
- Propriedades personalizadas de CSS: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- O `localStorage` guarda os fusos das horas convertidas (`time-zone-converter:zones`), o fuso escolhido na lista
  (`time-zone-converter:from`) e as conversões recentes (`time-zone-converter:recent`).
- O que o utilizador faz é emitido como um evento `time-zone-converter` com `bubbles` e `composed` ativados. O
  respetivo `detail` nunca contém o texto, a data ou a hora que escreveu:

  | `detail.type` | Quando é enviado | Outros campos |
  |---|---|---|
  | `open` | assim que o elemento é mostrado | `count` — fusos horários em Horas convertidas |
  | `convert` | quando os campos se mantêm iguais durante 1,5 segundos; a mesma hora uma vez por página | `method` (`paste` `example` `fields` `now` `recent`), `zone` (a abreviatura tal como escrita, como `PT`, um desvio como `UTC+9`, ou um nome IANA quando escolhido na lista ou lido como outro lugar), `reading` (`usual` `literal` `other`) quando havia opções, `count` |
  | `unread` | quando um texto colado não traz hora ou fuso horário; uma vez por texto | `result` (`no_time` `no_zone` `none`) |
  | `zones` | quando um fuso horário é adicionado, mudado, movido ou apagado em Horas convertidas | `action` (`add` `change` `move` `remove`), `zone` (um nome IANA, ou `system`), `count` |

  `EVENT_NAME` e o tipo `TimeZoneConverterEventDetail` são exportados.
- `load(text)` converte um texto como se tivesse sido colado; `clear()` limpa o texto, a data e a hora.

Uma subclasse pode dispor a ferramenta à sua maneira. `render()` é feito de duas partes — `renderTop()` (o texto e
a data, a hora e o fuso horário que ele preenche) e `renderBottom()` (as conversões recentes e as horas
convertidas) — e cada parte traz o seu próprio espaçamento, por isso podem ser montadas de novo com o que quiser
antes, entre ou depois delas:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` não regista nada, por isso a subclasse pode usar o nome `time-zone-converter`. Um slot vazio não
ocupa espaço, e o que lá colocar fica com o mesmo espaçamento do resto da ferramenta.

`renderActions()` desenha botões no fim da linha de título da parte de cima — aqui nenhum, por isso uma subclasse
pode pôr lá os seus. Uma subclasse que mostre mais da resposta lê `writtenTime` (a data, a hora e o fuso horário
dos campos), `instantAt(now)` (o momento convertido, ou agora enquanto não houver nenhum) e `resultZones` (os fusos
das horas convertidas, de cima para baixo), e indica uma mudança de data com `shiftText()` nas mesmas palavras.

Os blocos de construção também são exportados, para utilização sem a interface:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` recebe como segundo argumento opcional a língua de quem lê. Só decide as datas escritas apenas
com números: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` dá 5 de dezembro e, sem língua, 12 de maio.

`readings()` dá todas as formas de ler um fuso horário (a habitual, tal como escrita, outros lugares),
`otherMeanings()` os outros lugares que uma abreviatura pode designar, e `isDaylightSaving()` se um fuso está na
hora de verão num dado momento. Todas as funções recebem «agora» como argumento e nunca leem por si o relógio nem o
fuso horário do dispositivo.

## Estrutura

```
src/
├── core/       leitura e conversão de uma hora escrita, as abreviaturas e os seus outros significados, localStorage (sem interface)
├── i18n/       en (original), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         o elemento <time-zone-converter> (Lit) — o idioma da página, nomes e listas de fusos horários, conversões recentes, eventos, estilos
├── index.ts    a API pública; não regista nada
└── auto.ts     o ponto de entrada do bundle; regista <time-zone-converter>
tests/          Vitest — todos os formatos acima, conversões nas mudanças da hora de verão, os catálogos, as listas
docs/           estes READMEs
index.html      a página de demonstração
LICENSES/       a licença do ícone no topo (CC BY-SA 4.0)
```

Todos os catálogos têm as mesmas chaves e os mesmos marcadores de posição que `en.ts`; o verificador de tipos e os
testes garantem-no. Todos os formatos que a ferramenta lê estão em `tests/parse.test.ts` e `tests/languages.test.ts`.

## Limitações

- Não são lidos os nomes de cidades em inglês («Seoul time»), palavras como «tomorrow», um dia sem o mês («the 25th at
  10 AM») nem horas no formato de 24 horas sem dois pontos («1800»).
- As abreviaturas em minúsculas só são lidas logo a seguir a am ou pm («10am pst»): depois de uma hora no formato
  de 24 horas, «ist» e «est» são muitas vezes palavras alemãs ou francesas.
- Num texto em inglês, `12/15` sem ano não é lido como data, por isso «24/7» também não.
- O browser desenha os campos de data e hora, e as respetivas janelas pop-up, no seu próprio idioma e não no da
  página.
- Os nomes dos fusos horários variam de browser para browser. Quando um browser não tem nome para um fuso numa
  data, é usado um nome mais curto ou a cidade.

## Licença

MIT — consulte [LICENSE](../LICENSE). O ícone no topo: CC BY-SA 4.0 — consulte
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
