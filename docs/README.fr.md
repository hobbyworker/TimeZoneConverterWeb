<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icône de l’app"></p>

<h1 align="center">Convertisseur de fuseaux horaires pour le Web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Lit 3" src="https://img.shields.io/badge/Lit-3-324FFF?logo=lit&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/fr/services/time-zone-converter/">Site web</a> · <a href="https://hobbyworker.me/fr/projects/time-zone-converter/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <b>Français</b> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un composant web qui lit une heure écrite pour un autre fuseau horaire – « Tuesday, Dec. 15 at 10 a.m. PT » dans un
article ou une annonce venus de l’étranger – et vous indique l’heure correspondante chez vous, ainsi que dans
jusqu’à cinq fuseaux horaires de votre choix. Collez le texte et il remplit la date, l’heure et le fuseau horaire,
ou choisissez-les vous-même. Il fonctionne entièrement dans le navigateur, avec l’`Intl` du navigateur lui-même :
pas de serveur, pas de bibliothèque de fuseaux horaires, pas de requêtes.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Le convertisseur de fuseaux horaires avec « Tuesday, Dec. 15 at 10 a.m. PT » collé : les champs de date, d’heure et de fuseau horaire remplis, « in 3 days » à côté du fuseau horaire, les conversions récentes et les heures converties à l’heure d’Europe centrale, de Corée et de l’Est nord-américain">
  </picture>
</p>

| Texte écrit | Interprété comme |
|---|---|
| `Dec 15, 10:00 AM PST` · `December 15, 2026 at 10:00 a.m. PT` · `Sept. 9 at 1 p.m. ET` | noms de mois en anglais, avec ou sans l’année |
| `15 December 2026, 18:00 GMT` · `15.12.2026 um 20:00 CET` · `2026/12/15 09:00 JST` | jour en premier, dates avec des points et dates commençant par l’année |
| `12/15/2026 10:00 AM PST` | mois en premier, comme aux États-Unis ; jour en premier quand le premier nombre dépasse 12 |
| `05/12/2026 18:00 CET` | des chiffres seuls, sans autre indice : dans l’ordre de la langue de la page – 5 décembre en allemand, 12 mai en anglais |
| `12월 15일 오전 10:00 PT` · `15 décembre à 16h59, heure de Paris` · `15.12. um 16 Uhr MEZ` | dates, heures et noms de fuseaux horaires dans les 22 langues de l’outil |
| `3 PM ET` · `noon ET` · `22:00 CET` · `9:30 PM (CEST)` | une heure sans date : aujourd’hui dans ce fuseau horaire |
| `18:00 UTC+9` · `6 PM GMT-5` · `10:00 +0900` · `2026-12-15T10:00:00-08:00` · `18:00Z` | décalages UTC et ISO 8601 |
| `10 a.m. Pacific Time` · `7 PM Eastern Standard Time, January 5` | noms de fuseaux horaires écrits en toutes lettres |
| `10–11 AM PT` · `10 a.m. PT / 1 p.m. ET` | le début d’une plage horaire, la première de deux heures |

L’outil connaît 71 abréviations – UTC et GMT, PT · PST · PDT, ET · EST · EDT, CET · CEST, BST, IST, JST, KST, AEST
et les autres – et déduit l’heure d’été de la date. Deux cas sont tranchés d’une seule façon, signalée à l’écran,
et peuvent être interprétés autrement en un clic :

- **Une abréviation hors saison** – PST en juillet – est interprétée comme l’heure locale en vigueur ce jour-là
  (UTC−7), car beaucoup d’articles continuent d’écrire PST tout l’été. L’heure exactement telle qu’écrite (UTC−8)
  fait partie des choix proposés.
- **Une abréviation qui a plusieurs sens** est interprétée de la façon habituelle : CST comme l’heure du Centre des
  États-Unis, IST comme l’Inde, BST comme l’heure d’été britannique, AST comme l’heure de l’Atlantique, EST comme
  l’heure de l’Est des États-Unis et PST comme l’heure du Pacifique des États-Unis. La Chine et Cuba, Israël et
  l’Irlande, le Bangladesh, l’Arabie, l’est de l’Australie et les Philippines sont proposés à la place. Un nom
  écrit en toutes lettres (« Central Standard Time ») est pris au pied de la lettre.

<p align="center"><img src="../.github/readings.png" width="720" alt="« July 4, 10 AM PST » collé : une note indiquant que PST n’est pas en vigueur sur place en juillet, avec les choix heure d’été du Pacifique nord-américain (UTC−7), UTC−8 (tel qu'écrit) et heure normale des Philippines (UTC+8), et les heures converties marquées « Heure d'été »"></p>

L’outil est disponible en 22 langues – anglais, coréen, japonais, chinois (simplifié et traditionnel), allemand,
espagnol (d’Espagne et d’Amérique latine), français, italien, portugais (du Portugal et du Brésil), néerlandais,
suédois, polonais, russe, turc, arabe, hindi, thaï, indonésien et vietnamien – et suit la langue de la page qui
l’accueille. Dans les autres langues, il s’affiche en anglais. Les noms des fuseaux horaires, les dates et les
jours de la semaine sont fournis par le navigateur dans chaque langue. Clair ou sombre, il suit le réglage de
l’appareil, ou le mode sombre de la page quand celle-ci le lui transmet.

Le code source de ce dépôt est sous licence MIT. L’icône en haut de la page n’est présentée qu’à titre d’illustration :
elle n’est pas couverte par la licence MIT mais par la licence CC BY-SA 4.0
([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), et n’est pas incluse dans les compilations issues de ce
dépôt.

## Essayer

Le convertisseur de fuseaux horaires fonctionne sur
[hobbyworker.me](https://hobbyworker.me/fr/services/time-zone-converter/), dans les 22 langues. Cette page affiche
aussi une carte des fuseaux horaires, qui ne fait pas partie de ce dépôt.

## Configuration requise

- Un navigateur récent : Chrome ou Edge à partir de la version 111, Safari à partir de la 16.4, Firefox à partir de
  la 113.
- Aucun serveur n’est contacté. L’outil n’envoie aucune requête et n’utilise ni script ni style en ligne, si bien
  qu’une Content Security Policy n’a besoin d’autoriser que le module lui-même.

## Compilation

```sh
npm install
npm run dev     # la page de démo sur le port 5317, avec choix de la langue et du thème
npm test        # tests unitaires (Vitest)
npm run build   # dist/time-zone-converter.js, sa source map et THIRD_PARTY_LICENSES.txt
```

La compilation et les tests ont été vérifiés avec Node.js 24.

`dist/time-zone-converter.js` est un module ES unique qui inclut Lit et enregistre `<time-zone-converter>` à son
chargement. Distribuez-le avec `THIRD_PARTY_LICENSES.txt`.

## Utilisation

1. Collez une heure telle que l’article l’écrit – la phrase entière convient aussi. Les champs de date, d’heure et
   de fuseau horaire se remplissent au fil de la saisie. Un texte qui ne nomme aucun fuseau horaire garde celui
   déjà choisi, car beaucoup de pages ne nomment le fuseau qu’une seule fois. Le bouton **Exemples**, au bout de la
   ligne sous la zone de texte, propose quelques textes à essayer.
2. Ou remplissez les champs vous-même : les champs de date et d’heure du navigateur, **Maintenant**, et une liste
   de fuseaux horaires qui commence par les plus courants, écrits comme « Los Angeles (PST/PDT) », suivis des
   autres fuseaux horaires que connaît le navigateur. La réponse est toujours calculée à partir des champs, si bien
   que chacun d’eux peut être modifié après le collage. À côté du fuseau horaire, l’outil indique l’écart entre ce
   moment et maintenant – « dans 3 jours », « il y a 5 heures » – dans la langue de la page.
3. Quand le fuseau horaire peut être interprété autrement, les choix apparaissent sous les champs. Une note signale
   aussi quand le texte n’avait pas de date (la date du jour sur place a été utilisée) ou pas de fuseau horaire
   (celui de la liste a été utilisé).
4. La section **Heures converties** montre ce moment dans cinq fuseaux horaires au plus – au début, seulement celui
   de l’appareil, **Suivre le système**. Le nom du fuseau horaire de chaque ligne est une liste, si bien que
   n’importe quelle ligne, la première comprise, peut être changée sur place. Les lignes se déplacent vers le haut
   et vers le bas, et celle du haut est affichée en plus grand. Une ligne indique **Lendemain** ou **Veille** quand
   sa date diffère, et **Heure d'été** quand l’heure d’été est en vigueur à ce moment-là. Quand il n’y a rien à
   convertir, les lignes affichent l’heure actuelle dans chaque fuseau.
5. La section **Récents** garde les huit dernières conversions ; il suffit d’en toucher une pour remplir à nouveau
   les champs. Une conversion sans date vaut pour aujourd’hui, dans le fuseau où elle a été écrite.

## Intégration dans une page

```html
<script type="module" src="time-zone-converter.js"></script>
<time-zone-converter></time-zone-converter>
```

| Attribut | Par défaut | |
|---|---|---|
| `locale` | l’attribut `lang` le plus proche | `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Espagne) `es-419` (Amérique latine) `fr` `pt` (Portugal) `pt-br` (Brésil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` ; les étiquettes comme `zh-TW` ou `pt-BR` sont ramenées à la langue correspondante |
| `value` | | un texte à convertir au démarrage |
| `no-history` | désactivé | ne conserve aucune conversion récente dans `localStorage` |

- Le clair ou le sombre vient de la propriété CSS `color-scheme` : par défaut, le réglage de l’appareil. Pour
  suivre le mode sombre de la page, donnez un `color-scheme` à l’élément :
  `time-zone-converter { color-scheme: inherit; }` reprend celui de la page, ou
  `time-zone-converter { color-scheme: dark; }` tant que la page est sombre. Les navigateurs sans `light-dark()`
  (Chrome et Edge avant la 123, Firefox avant la 120, Safari avant la 17.5) affichent les couleurs claires.
- Propriétés personnalisées CSS : `--time-zone-converter-accent`, `--time-zone-converter-radius`,
  `--time-zone-converter-font`.
- `localStorage` conserve les fuseaux horaires des heures converties (`time-zone-converter:zones`), le fuseau
  choisi dans la liste (`time-zone-converter:from`) et les conversions récentes (`time-zone-converter:recent`).
- Ce que fait l’utilisateur est signalé par un événement `time-zone-converter` avec `bubbles` et `composed`. Son
  `detail` ne contient jamais le texte, la date ou l’heure saisis :

  | `detail.type` | Envoyé | Autres champs |
  |---|---|---|
  | `open` | une fois l’élément affiché | `count` – nombre de fuseaux horaires dans « Heures converties » |
  | `convert` | quand les champs n’ont pas changé pendant 1,5 seconde ; une même heure une fois par page | `method` (`paste` `example` `fields` `now` `recent`), `zone` (l’abréviation telle qu’écrite, comme `PT`, un décalage comme `UTC+9`, ou un nom IANA quand le fuseau a été choisi dans la liste ou interprété comme un autre lieu), `reading` (`usual` `literal` `other`) quand il y avait un choix, `count` |
  | `unread` | quand un texte collé ne donne pas d’heure ou pas de fuseau horaire ; une fois par texte | `result` (`no_time` `no_zone` `none`) |
  | `zones` | quand un fuseau horaire est ajouté, changé, déplacé ou supprimé dans « Heures converties » | `action` (`add` `change` `move` `remove`), `zone` (un nom IANA, ou `system`), `count` |

  `EVENT_NAME` et le type `TimeZoneConverterEventDetail` sont exportés.
- `load(text)` convertit un texte comme s’il avait été collé ; `clear()` vide le texte, la date et l’heure.

Une sous-classe peut agencer l’outil elle-même. `render()` se compose de deux parties – `renderTop()` (le texte,
ainsi que la date, l’heure et le fuseau horaire qu’il remplit) et `renderBottom()` (les conversions récentes et les
heures converties) – et chaque partie apporte son propre espacement, si bien qu’on peut les réassembler avec ce
qu’on veut avant, entre ou après elles :

```js
import { TimeZoneConverterElement, defineTimeZoneConverter, html } from './src/index.ts';

class MyTimeZoneConverter extends TimeZoneConverterElement {
  render() {
    return html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`;
  }
}
defineTimeZoneConverter('time-zone-converter', MyTimeZoneConverter);
```

`src/index.ts` n’enregistre rien, la sous-classe peut donc prendre le nom `time-zone-converter`. Un slot vide ne
prend aucune place, et ce qu’on y met est espacé comme le reste de l’outil.

`renderActions()` dessine des boutons au bout de la ligne de titre de la partie du haut – aucun ici, si bien qu’une
sous-classe peut y placer les siens. Une sous-classe qui montre davantage de la réponse lit `writtenTime` (la date,
l’heure et le fuseau horaire des champs), `instantAt(now)` (le moment converti, ou maintenant tant qu’il n’y en a
pas) et `resultZones` (les fuseaux horaires des heures converties, celui du haut en premier), et annonce un
changement de date avec `shiftText()` dans les mêmes termes.

Les briques de base sont aussi exportées, pour un usage sans l’interface :

```ts
import { parseWrittenTime, convert, wallAt } from './src/index.ts';

const read = parseWrittenTime('Tuesday, Dec. 15 at 10 a.m. PT');
if (read.ok) {
  const { utc } = convert(read.value, Date.now());
  wallAt('Asia/Seoul', utc); // { year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 }
}
```

`parseWrittenTime()` accepte en second argument, facultatif, la langue de la personne qui lit. Elle ne sert qu’aux
dates écrites uniquement en chiffres : `parseWrittenTime('05/12/2026 18:00 CET', 'de')` donne le 5 décembre et, sans
langue, le 12 mai.

`readings()` donne toutes les façons d’interpréter un fuseau horaire (l’habituelle, telle qu’écrite, d’autres
lieux), `otherMeanings()` les autres lieux que désigne une abréviation, et `isDaylightSaving()` si un fuseau est à
l’heure d’été à un moment donné. Chaque fonction reçoit « maintenant » en argument et ne lit jamais d’elle-même
l’horloge ni le fuseau horaire de l’appareil.

## Structure

```
src/
├── core/       lecture et conversion d’une heure écrite, les abréviations et leurs autres sens, localStorage (sans interface)
├── i18n/       en (source), ko, ja, zh-hans, zh-hant, id, es, es-419, fr, pt, pt-br, vi, de, it, pl, ru, th, ar, nl, sv, tr, hi
├── ui/         l’élément <time-zone-converter> (Lit) – la langue de la page, les noms et listes de fuseaux horaires, les conversions récentes, les événements, les styles
├── index.ts    l’API publique ; n’enregistre rien
└── auto.ts     le point d’entrée du bundle ; enregistre <time-zone-converter>
tests/          Vitest – tous les formats ci-dessus, les conversions à travers les changements d’heure, les catalogues, les listes
docs/           ces README
index.html      la page de démo
LICENSES/       la licence de l’icône en haut de la page (CC BY-SA 4.0)
```

Chaque catalogue a les mêmes clés et les mêmes espaces réservés que `en.ts` ; le vérificateur de types et les tests
y veillent. Tous les formats que l’outil lit figurent dans `tests/parse.test.ts` et `tests/languages.test.ts`.

## Limites

- Ne sont pas lus : les noms de villes en anglais (« Seoul time »), les mots comme « tomorrow », un jour sans son mois
  (« the 25th at 10 AM ») et les heures sur 24 heures sans deux-points (« 1800 »).
- Les abréviations en minuscules ne sont lues que juste après am ou pm (« 10am pst ») : après une heure sur 24
  heures, « ist » et « est » sont souvent des mots allemands ou français.
- Dans un texte en anglais, `12/15` sans année n’est pas lu comme une date, donc « 24/7 » non plus.
- Le navigateur dessine les champs de date et d’heure, et leurs fenêtres contextuelles, dans sa propre langue
  plutôt que dans celle de la page.
- Les noms des fuseaux horaires varient d’un navigateur à l’autre. Quand l’un d’eux n’a pas de nom pour un fuseau à
  une date donnée, l’outil prend un nom plus court ou la ville.

## Licence

MIT – voir [LICENSE](../LICENSE). L’icône en haut de la page : CC BY-SA 4.0 – voir
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).
