<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone do app"></p>

<h1 align="center">Conversor de fuso horário para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt-br/services/time-zone-converter/">Site</a> · <a href="https://hobbyworker.me/pt-br/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contato</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <b>Português (Brasil)</b> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que lê um horário escrito para outro fuso horário — “Tuesday, Dec. 15 at 10 a.m. PT” em uma
matéria ou um anúncio do exterior — e mostra a que horas isso corresponde onde você está, e também em até cinco
fusos horários de sua escolha. Cole o texto e ele preenche a data, o horário e o fuso horário, ou escolha tudo você
mesmo. Funciona inteiramente no navegador, com o `Intl` do próprio navegador: sem servidor, sem biblioteca de fusos
horários e sem requisições.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O conversor de fuso horário com “Tuesday, Dec. 15 at 10 a.m. PT” colado: os campos de data, horário e fuso horário preenchidos, “in 3 days” ao lado do fuso horário, as conversões recentes e os horários convertidos para o horário da Europa Central, da Coreia e do leste dos EUA">
  </picture>
</p>

| Escrito | Lido como |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | nomes dos meses em inglês, com ou sem o ano |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | dia primeiro, datas com pontos e com o ano primeiro |
| `12/15/2026 10:00 AM PST` | mês primeiro, como nos EUA; dia primeiro quando o primeiro número passa de 12 |
| `05/12/2026 18:00 CET` | só números e nenhuma outra pista: na ordem do idioma da página — 5 de dezembro em alemão, 12 de maio em inglês |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | datas, horários e nomes de fusos horários nos 22 idiomas da ferramenta |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | um horário sem data: hoje naquele fuso horário |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | offsets de UTC e ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | nomes de fusos horários escritos por extenso |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | o início de um intervalo, o primeiro de dois horários |

Ele conhece 71 abreviações — UTC e GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST e as
demais — e calcula o horário de verão a partir da data. Dois casos são resolvidos de um jeito fixo, avisado na
tela, e podem ser lidos de outro jeito com um toque:

- **Uma abreviação fora de época** — PST em julho — é lida como o horário local daquele lugar nesse dia (UTC−7), já
  que muitas matérias continuam escrevendo PST o verão inteiro. O horário exatamente como está escrito (UTC−8) é
  uma das opções.
- **Uma abreviação com mais de um significado** é lida do jeito usual: CST como o horário central dos EUA, IST como
  a Índia, BST como o horário de verão britânico, AST como o horário do Atlântico, EST como o horário do leste dos
  EUA e PST como o horário do Pacífico dos EUA. China e Cuba, Israel e Irlanda, Bangladesh, Arábia, leste da
  Austrália e Filipinas são oferecidos como alternativa. Um nome escrito por extenso (“Central Standard Time”) é
  tomado ao pé da letra.

<p align="center"><img src="../.github/readings.png" width="720" alt="“July 4, 10 AM PST” colado: um aviso de que PST não é usado no local em julho, com as opções Horário de Verão do Pacífico (UTC−7), UTC−8 (como está escrito) e Horário Padrão das Filipinas (UTC+8), e os horários convertidos marcados como Horário de verão"></p>

A ferramenta está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional), alemão,
espanhol (da Espanha e da América Latina), francês, italiano, português (de Portugal e do Brasil), holandês, sueco,
polonês, russo, turco, árabe, hindi, tailandês, indonésio e vietnamita — e segue o idioma da página em que está. Em
qualquer outro idioma, ela aparece em inglês. Os nomes dos fusos horários, as datas e os dias da semana vêm do
navegador, em cada idioma. O modo claro ou escuro segue a configuração do dispositivo, ou o modo escuro da página
quando a página o repassa.

O código-fonte deste repositório está sob a licença MIT. O ícone no topo é mostrado apenas como referência: ele não
está coberto pela licença MIT, mas pela CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), e
as compilações deste repositório não o incluem.

## Experimente

O conversor de fuso horário roda em [hobbyworker.me](https://hobbyworker.me/pt-br/services/time-zone-converter/),
em todos os 22 idiomas. Essa página também mostra um mapa de fusos horários, que não faz parte deste repositório.

## Requisitos

- Um navegador atual: Chrome ou Edge 111 ou posterior, Safari 16.4 ou posterior, Firefox 113 ou posterior.
- Nenhum endereço é acessado. A ferramenta não faz requisições e não usa scripts nem estilos inline, então uma
  Content Security Policy só precisa permitir o próprio módulo.

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5317, com seletores de idioma e tema
npm test        # testes unitários (Vitest)
npm run build   # dist/time-zone-converter.js, o source map dele e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados no Node.js 24.

`dist/time-zone-converter.js` é um único módulo ES que inclui o Lit e registra `<time-zone-converter>` ao ser
carregado. Distribua o `THIRD_PARTY_LICENSES.txt` junto com ele.

## Como usar

1. Cole um horário do jeito que a matéria escreve — a frase inteira também serve. Os campos de data, horário e fuso
   horário são preenchidos enquanto você digita. Um texto que não cita nenhum fuso horário mantém o que já estava
   escolhido, já que muitas páginas citam o fuso uma vez só. O botão **Exemplos**, no fim da linha abaixo da caixa
   de texto, traz alguns textos para experimentar.
2. Ou preencha os campos você mesmo: os campos de data e horário do próprio navegador, **Agora** e uma lista de
   fusos horários que começa pelos comuns, escritos como “Los Angeles (PST/PDT)”, seguidos dos demais fusos
   horários que o navegador conhece. A resposta é sempre calculada a partir dos campos, então qualquer um deles
   pode ser alterado depois de colar. Ao lado do fuso horário, a ferramenta mostra quanto falta para esse momento
   ou quanto tempo já passou — “em 3 dias”, “há 5 horas” — no idioma da página.
3. Quando o fuso horário pode ser lido de outro jeito, as opções aparecem abaixo dos campos. Um aviso também diz
   quando o texto não tinha data (foi usada a data de hoje no local) ou fuso horário (foi usado o da lista).
4. Em **Horários convertidos** aparece esse momento em até cinco fusos horários — no começo, só o do dispositivo,
   **Seguir o sistema**. O nome do fuso horário de cada linha é uma lista, então qualquer linha, inclusive a
   primeira, pode ser trocada ali mesmo. As linhas sobem e descem, e a de cima aparece maior. Uma linha mostra
   **Dia seguinte** ou **Dia anterior** quando a data dela é diferente, e **Horário de verão** quando o horário de
   verão está em vigor naquele momento. Sem nada para converter, as linhas mostram o horário atual em cada fuso.
5. **Recentes** guarda as oito últimas conversões; tocar em uma delas preenche os campos de novo. Uma sem data vale
   para hoje, no fuso em que foi escrita.

## Como usar em uma página web

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Atributo | Padrão | |
|---|---|---|
| `locale` | o atributo `lang` mais próximo | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags como `zh-TW` ou `pt-BR` são convertidas para o idioma correspondente |
| `value` | | um texto para converter no início |
| `no-history` | desativado | não guarda conversões recentes no `localStorage` |

- O modo claro ou escuro vem do `color-scheme` do CSS e, por padrão, segue a configuração do dispositivo. Para
  seguir o modo escuro da página, dê ao elemento um `color-scheme`:
  `time-zone-converter { color-scheme: inherit; }` herda o da página, ou use
  `time-zone-converter { color-scheme: dark; }` enquanto a página estiver escura. Navegadores sem `light-dark()`
  (Chrome e Edge antes da 123, Firefox antes da 120, Safari antes da 17.5) mostram as cores claras.
- Propriedades personalizadas de CSS: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- O `localStorage` guarda os fusos dos horários convertidos (`time-zone-converter:zones`), o fuso escolhido na
  lista (`time-zone-converter:from`) e as conversões recentes (`time-zone-converter:recent`).
- O que o usuário faz sai como um evento `time-zone-converter` com `bubbles` e `composed` ativados. O `detail` dele
  nunca contém o texto, a data ou o horário que a pessoa escreveu:

  | `detail.type` | Quando é enviado | Outros campos |
  |---|---|---|
  | `open` | assim que o elemento é exibido | `count` — fusos horários em Horários convertidos |
  | `convert` | quando os campos ficam sem mudar por 1,5 segundo; o mesmo horário uma vez por página | `method` (`paste` `example` `fields` `now` `recent`), `zone` (a abreviação como está escrita, como `PT`, um offset como `UTC+9`, ou um nome IANA quando escolhido na lista ou lido como outro lugar), `reading` (`usual` `literal` `other`) quando havia opções, `count` |
  | `unread` | quando um texto colado não traz horário ou fuso horário; uma vez por texto | `result` (`no_time` `no_zone` `none`) |
  | `zones` | quando um fuso horário é adicionado, trocado, movido ou apagado em Horários convertidos | `action` (`add` `change` `move` `remove`), `zone` (um nome IANA, ou `system`), `count` |

  `EVENT_NAME` e o tipo `TimeZoneConverterEventDetail` são exportados.
- `load(text)` converte um texto como se ele tivesse sido colado; `clear()` limpa o texto, a data e o horário.

Uma subclasse pode montar o layout da ferramenta por conta própria. `render()` é feito de duas partes —
`renderTop()` (o texto e a data, o horário e o fuso horário que ele preenche) e `renderBottom()` (as conversões
recentes e os horários convertidos) — e cada parte traz o próprio espaçamento, então elas podem ser remontadas com
o que você quiser antes, entre ou depois delas:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` não registra nada, então a subclasse pode usar o nome `time-zone-converter`. Um slot vazio não ocupa
espaço, e o que você colocar nele fica com o mesmo espaçamento do resto da ferramenta.

`renderActions()` desenha botões no fim da linha de título da parte de cima — aqui nenhum, então uma subclasse pode
colocar os seus ali. Uma subclasse que mostra mais da resposta lê `writtenTime` (a data, o horário e o fuso horário
dos campos), `instantAt(now)` (o momento convertido, ou agora enquanto não houver um) e `resultZones` (os fusos dos
horários convertidos, de cima para baixo), e indica uma mudança de data com `shiftText()` com as mesmas palavras.

Os blocos de construção também são exportados, para uso sem a interface:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` recebe como segundo argumento opcional o idioma de quem lê. Ele só decide as datas escritas
apenas com números: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` dá 5 de dezembro e, sem idioma, 12 de maio.

`readings()` dá todas as formas de ler um fuso horário (a usual, como está escrito, outros lugares),
`otherMeanings()` os outros lugares que uma abreviação pode indicar, e `isDaylightSaving()` se um fuso está em
horário de verão em um dado momento. Toda função recebe “agora” como argumento e nunca lê por conta própria o
relógio nem o fuso horário do dispositivo.

## Estrutura

```
src/
├── core/       leitura e conversão de um horário escrito, as abreviações e seus outros significados, localStorage (sem interface)
├── i18n/       en (original), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         o elemento <time-zone-converter> (Lit) — o idioma da página, nomes e listas de fusos horários, conversões recentes, eventos, estilos
├── index.ts    a API pública; não registra nada
└── auto.ts     o ponto de entrada do bundle; registra <time-zone-converter>
tests/          Vitest — todos os formatos acima, conversões nas mudanças de horário de verão, os catálogos, as listas
docs/           estes READMEs
index.html      a página de demonstração
LICENSES/       a licença do ícone no topo (CC BY-SA 4.0)
```

Todos os catálogos têm as mesmas chaves e os mesmos placeholders que `en.ts`; o verificador de tipos e os testes
garantem isso. Todos os formatos que a ferramenta lê estão em `tests/parse.test.ts` e `tests/languages.test.ts`.

## Limitações

- Nomes de cidades em inglês (“Seoul time”), palavras como “tomorrow”, um dia sem o mês (“the 25th at 10 AM”) e
  horários de 24 horas sem dois-pontos (“1800”) não são lidos.
- Abreviações em letras minúsculas só são lidas logo depois de am ou pm (“10am pst”): depois de um horário de 24
  horas, “ist” e “est” muitas vezes são palavras em alemão ou francês.
- Em um texto em inglês, `12/15` sem ano não é lido como data, então “24/7” também não é.
- O navegador desenha os campos de data e horário, e os pop-ups deles, no próprio idioma, e não no da página.
- Os nomes dos fusos horários variam de navegador para navegador. Quando um navegador não tem nome para um fuso em
  uma data, é usado um nome mais curto ou a cidade.

## Licença

MIT — veja [LICENSE](../LICENSE). O ícone no topo: CC BY-SA 4.0 — veja
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
