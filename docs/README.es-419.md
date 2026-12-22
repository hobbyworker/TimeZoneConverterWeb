<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícono de la app"></p>

<h1 align="center">Conversor de zonas horarias para la web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/es-419/services/time-zone-converter/">Sitio web</a> · <a href="https://hobbyworker.me/es-419/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <b>Español (Latinoamérica)</b> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web que lee una hora escrita para otra zona horaria —“Tuesday, Dec. 15 at 10 a.m. PT” en un artículo
o un anuncio del extranjero— y te dice qué hora es esa donde estás, y también en hasta cinco zonas horarias que
elijas. Pega el texto y la herramienta llena la fecha, la hora y la zona horaria; o elígelas tú. Funciona por
completo en el navegador, con el propio `Intl` del navegador: sin servidor, sin biblioteca de zonas horarias y sin
solicitudes.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="El conversor de zonas horarias con “Tuesday, Dec. 15 at 10 a.m. PT” pegado: los campos de fecha, hora y zona horaria llenos, “in 3 days” junto a la zona horaria, las conversiones recientes y las horas convertidas a la hora de Europa central, de Corea y del este de EE. UU.">
  </picture>
</p>

| Escrito | Se lee como |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | nombres de meses en inglés, con o sin año |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | el día primero, fechas con puntos y con el año primero |
| `12/15/2026 10:00 AM PST` | el mes primero, como en EE. UU.; el día primero cuando el primer número es mayor que 12 |
| `05/12/2026 18:00 CET` | solo números y ninguna otra pista: en el orden del idioma de la página, 5 de diciembre en alemán y 12 de mayo en inglés |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | fechas, horas y nombres de zonas horarias en los 22 idiomas de la herramienta |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | una hora sin fecha: hoy en esa zona horaria |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | desfases respecto a UTC e ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | nombres de zonas horarias escritos completos |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | el inicio de un intervalo, la primera de dos horas |

Conoce 71 abreviaturas —UTC y GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST y las
demás— y deduce el horario de verano a partir de la fecha. Dos casos se resuelven de una forma fija, que se indica
en pantalla, y se pueden leer de otra forma con un toque:

- **Una abreviatura fuera de temporada** —PST en julio— se lee como la hora local de allá ese día (UTC−7), ya que
  muchos artículos siguen escribiendo PST todo el verano. La hora tal como está escrita (UTC−8) es una de las
  opciones.
- **Una abreviatura con más de un significado** se lee de la forma habitual: CST como la hora central de EE. UU.,
  IST como la India, BST como la hora de verano británica, AST como la hora del Atlántico, EST como la hora del
  este de EE. UU. y PST como la hora del Pacífico de EE. UU. Como alternativa se ofrecen China y Cuba, Israel e
  Irlanda, Bangladesh, Arabia, el este de Australia y Filipinas. Un nombre escrito completo (“Central Standard
  Time”) se toma al pie de la letra.

<p align="center"><img src="../.github/readings.png" width="720" alt="“July 4, 10 AM PST” pegado: una nota de que allá no se usa PST en julio, con las opciones hora de verano del Pacífico (UTC−7), UTC−8 (tal como está escrito) y hora estándar de Filipinas (UTC+8), y las horas convertidas marcadas con Horario de verano"></p>

La herramienta está disponible en 22 idiomas: inglés, coreano, japonés, chino (simplificado y tradicional), alemán,
español (de España y de Latinoamérica), francés, italiano, portugués (de Portugal y de Brasil), neerlandés, sueco,
polaco, ruso, turco, árabe, hindi, tailandés, indonesio y vietnamita. Sigue el idioma de la página en la que está;
en cualquier otro idioma, aparece en inglés. Los nombres de las zonas horarias, las fechas y los días de la semana
los pone el navegador en cada idioma. El modo claro u oscuro sigue la configuración del dispositivo, o el modo
oscuro de la página cuando la página se lo pasa.

El código fuente de este repositorio tiene licencia MIT. El icono de arriba se muestra solo como referencia: no está
cubierto por la licencia MIT, sino por CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), y
las compilaciones de este repositorio no lo incluyen.

## Pruébalo

El conversor de zonas horarias funciona en
[hobbyworker.me](https://hobbyworker.me/es-419/services/time-zone-converter/), en los 22 idiomas. Esa página
también muestra un mapa de zonas horarias, que no forma parte de este repositorio.

## Requisitos

- Un navegador actual: Chrome o Edge 111 o posterior, Safari 16.4 o posterior, Firefox 113 o posterior.
- No se conecta a ningún sitio. La herramienta no hace solicitudes ni usa scripts o estilos en línea, así que a una
  Content Security Policy le basta con permitir el propio módulo.

## Compilación

```sh
npm install
npm run dev     # la página de demostración en el puerto 5317, con selectores de idioma y tema
npm test        # pruebas unitarias (Vitest)
npm run build   # dist/time-zone-converter.js, su source map y THIRD_PARTY_LICENSES.txt
```

La compilación y las pruebas se verificaron con Node.js 24.

`dist/time-zone-converter.js` es un único módulo ES que incluye Lit y registra `<time-zone-converter>` al cargarse.
Distribúyelo junto con `THIRD_PARTY_LICENSES.txt`.

## Uso

1. Pega una hora tal como la escribe el artículo; también vale la frase entera. Los campos de fecha, hora y zona
   horaria se llenan mientras escribes. Un texto que no nombra ninguna zona horaria conserva la que ya estaba
   elegida, porque muchas páginas nombran la zona una sola vez. El botón **Ejemplos**, al final de la línea que
   está debajo del cuadro de texto, ofrece algunos textos para probar.
2. O llena los campos tú: los propios campos de fecha y hora del navegador, **Ahora** y una lista de zonas horarias
   que empieza con las comunes, escritas como “Los Angeles (PST/PDT)”, seguidas de las demás zonas horarias que
   conoce el navegador. La respuesta siempre se calcula a partir de los campos, así que cualquiera de ellos se
   puede cambiar después de pegar. Junto a la zona horaria, la herramienta indica cuánto falta para ese momento o
   cuánto hace de él —“dentro de 3 días”, “hace 5 horas”— en el idioma de la página.
3. Cuando la zona horaria se puede leer de otra forma, las opciones aparecen debajo de los campos. Una nota avisa
   también cuando el texto no tenía fecha (se usó la de hoy allá) o no tenía zona horaria (se usó la de la lista).
4. En **Horas convertidas** se ve ese momento en hasta cinco zonas horarias; al principio, solo la del dispositivo,
   **Seguir el sistema**. El nombre de la zona horaria de cada fila es una lista, así que cualquier fila, también
   la primera, se puede cambiar ahí mismo. Las filas se mueven hacia arriba y hacia abajo, y la de arriba se
   muestra más grande. Una fila indica **Día siguiente** o **Día anterior** cuando su fecha es distinta, y
   **Horario de verano** cuando el horario de verano está en vigor en ese momento. Si no hay nada que convertir,
   las filas muestran la hora actual en cada zona.
5. **Recientes** guarda las ocho últimas conversiones; al tocar una, los campos se vuelven a llenar. Una sin fecha
   significa hoy, en la zona en la que se escribió.

## Uso en una página web

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Atributo | Predeterminado | |
|---|---|---|
| `locale` | el atributo `lang` más cercano | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (España) `es-419` (Latinoamérica) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; las etiquetas como `zh-TW` o `pt-BR` se asignan al idioma correspondiente |
| `value` | | un texto que se convierte al inicio |
| `no-history` | desactivado | no guarda conversiones recientes en `localStorage` |

- El modo claro u oscuro sale de `color-scheme` de CSS: por defecto, la configuración del dispositivo. Para seguir
  el modo oscuro de la página, dale al elemento un `color-scheme`: `time-zone-converter { color-scheme: inherit; }`
  toma el de la página, o pon `time-zone-converter { color-scheme: dark; }` mientras la página esté en oscuro. Los
  navegadores sin `light-dark()` (Chrome y Edge anteriores a la 123, Firefox anterior a la 120, Safari anterior a
  la 17.5) muestran los colores claros.
- Propiedades personalizadas de CSS: `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- `localStorage` guarda las zonas de las horas convertidas (`time-zone-converter:zones`), la zona elegida en la
  lista (`time-zone-converter:from`) y las conversiones recientes (`time-zone-converter:recent`).
- Lo que hace el usuario se emite como un evento `time-zone-converter` con `bubbles` y `composed` activados. Su
  `detail` nunca contiene el texto, la fecha ni la hora que escribió:

  | `detail.type` | Cuándo se envía | Otros campos |
  |---|---|---|
  | `open` | una vez que se muestra el elemento | `count`: zonas horarias en Horas convertidas |
  | `convert` | cuando los campos llevan 1.5 segundos sin cambiar; la misma hora, una vez por página | `method` (`paste` `example` `fields` `now` `recent`), `zone` (la abreviatura tal como está escrita, como `PT`, un desfase como `UTC+9`, o un nombre IANA cuando se eligió en la lista o se leyó como otro lugar), `reading` (`usual` `literal` `other`) cuando había opciones, `count` |
  | `unread` | cuando un texto pegado no da ninguna hora o ninguna zona horaria; una vez por texto | `result` (`no_time` `no_zone` `none`) |
  | `zones` | cuando se agrega, cambia, mueve o elimina una zona horaria en Horas convertidas | `action` (`add` `change` `move` `remove`), `zone` (un nombre IANA, o `system`), `count` |

  Se exportan `EVENT_NAME` y el tipo `TimeZoneConverterEventDetail`.
- `load(text)` convierte un texto como si se hubiera pegado; `clear()` vacía el texto, la fecha y la hora.

Una subclase puede organizar la herramienta a su manera. `render()` se compone de dos partes —`renderTop()` (el
texto y la fecha, la hora y la zona horaria que llena) y `renderBottom()` (las conversiones recientes y las horas
convertidas)— y cada parte trae su propio espaciado, así que se pueden volver a juntar con lo que quieras antes,
entre o después de ellas:

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` no registra nada, así que la subclase puede usar el nombre `time-zone-converter`. Un slot vacío no
ocupa espacio y lo que pongas dentro queda espaciado como el resto de la herramienta.

`renderActions()` dibuja botones al final de la línea de título de la parte superior —aquí ninguno—, así que una
subclase puede poner ahí los suyos. Una subclase que muestre más de la respuesta lee `writtenTime` (la fecha, la
hora y la zona horaria de los campos), `instantAt(now)` (el momento convertido, o ahora mientras no haya ninguno) y
`resultZones` (las zonas de las horas convertidas, de arriba abajo), y expresa un cambio de fecha con `shiftText()`
con las mismas palabras.

Las piezas básicas también se exportan, para usarlas sin la interfaz:

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` recibe como segundo argumento opcional el idioma de quien lee. Solo decide las fechas escritas
únicamente con números: `parseWrittenTime('05/12/2026 18:00 CET', 'de')` da el 5 de diciembre y, sin idioma, el 12 de
mayo.

`readings()` da todas las formas de leer una zona horaria (la habitual, tal como está escrita, otros lugares),
`otherMeanings()` los otros lugares a los que puede referirse una abreviatura, e `isDaylightSaving()` si una zona
está en horario de verano en un momento dado. Todas las funciones reciben “ahora” como argumento y nunca leen por
su cuenta el reloj ni la zona horaria del dispositivo.

## Estructura

```
src/
├── core/       lectura y conversión de una hora escrita, las abreviaturas y sus otros significados, localStorage (sin interfaz)
├── i18n/       en (original), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         el elemento <time-zone-converter> (Lit) — el idioma de la página, nombres y listas de zonas horarias, conversiones recientes, eventos, estilos
├── index.ts    la API pública; no registra nada
└── auto.ts     el punto de entrada del bundle; registra <time-zone-converter>
tests/          Vitest — todos los formatos de arriba, conversiones a través de los cambios de hora, los catálogos, las listas
docs/           estos README
index.html      la página de demostración
LICENSES/       la licencia del icono de arriba (CC BY-SA 4.0)
```

Todos los catálogos tienen las mismas claves y marcadores de posición que `en.ts`; el verificador de tipos y las
pruebas se encargan de verificarlo. Todos los formatos que lee están en `tests/parse.test.ts` y `tests/languages.test.ts`.

## Limitaciones

- No se leen los nombres de ciudades en inglés (“Seoul time”), palabras como “tomorrow”, un día sin su mes (“the 25th
  at 10 AM”) ni las horas en formato de 24 horas sin dos puntos (“1800”).
- Las abreviaturas en minúscula solo se leen justo después de am o pm (“10am pst”): después de una hora en formato
  de 24 horas, “ist” y “est” suelen ser palabras alemanas o francesas.
- En un texto en inglés, `12/15` sin año no se lee como fecha, así que “24/7” tampoco.
- El navegador dibuja los campos de fecha y hora, y sus ventanas emergentes, en su propio idioma, no en el de la
  página.
- Los nombres de las zonas horarias varían de un navegador a otro. Cuando uno no tiene nombre para una zona en una
  fecha, se usa un nombre más corto o la ciudad.

## Licencia

MIT — consulta [LICENSE](../LICENSE). El icono de arriba: CC BY-SA 4.0 — consulta
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
