import { css } from 'lit';

/**
 * Hosts can restyle the tool with:
 * --time-zone-converter-accent, --time-zone-converter-radius, --time-zone-converter-font.
 */
export const styles = css`
  :host {
    --tzc-accent: var(--time-zone-converter-accent, #0b57d0);
    --tzc-accent-text: light-dark(#0b57d0, #a8c7fa);
    --tzc-radius: var(--time-zone-converter-radius, 12px);
    --tzc-surface: light-dark(#fff, #2b2c30);
    --tzc-surface-2: light-dark(#f4f5f7, #33353a);
    --tzc-surface-3: light-dark(#e8eaee, #3e4046);
    --tzc-border: light-dark(#dde0e5, #44474e);
    --tzc-text: light-dark(#1f2328, #e6e7ea);
    --tzc-muted: light-dark(#59616c, #a6abb4);
    --tzc-warn-bg: light-dark(#fff4e5, #3a2c16);
    --tzc-warn-text: light-dark(#7a4200, #ffcc80);
    --tzc-pick-bg: light-dark(#e8f0fe, #233554);
    /* No shadow in the dark: the same shadows, transparent. */
    --tzc-shadow: 0 1px 2px light-dark(rgb(0 0 0 / 4%), transparent), 0 6px 20px light-dark(rgb(0 0 0 / 4%), transparent);

    /* The host spaces the blocks of every part, so a subclass can rearrange the parts and keep the layout. */
    display: grid;
    /* One column no wider than the host: the long names in the zone list would widen it past a phone's screen. */
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
    container-type: inline-size;
    color: var(--tzc-text);
    font-family: var(--time-zone-converter-font, inherit);
    line-height: 1.5;
    /* The device's setting unless the page gives the element its own, e.g. time-zone-converter { color-scheme: inherit; }.
       A page's rule wins over :host; the element's style attribute would win over the page, so it stays out of it. */
    color-scheme: light dark;
    -webkit-text-size-adjust: 100%;
  }

  /* Without light-dark() (Chrome and Edge before 123, Firefox before 120, Safari before 17.5): the light colours. */
  @supports not (color: light-dark(#000, #fff)) {
    :host {
      --tzc-accent-text: #0b57d0;
      --tzc-surface: #fff;
      --tzc-surface-2: #f4f5f7;
      --tzc-surface-3: #e8eaee;
      --tzc-border: #dde0e5;
      --tzc-text: #1f2328;
      --tzc-muted: #59616c;
      --tzc-warn-bg: #fff4e5;
      --tzc-warn-text: #7a4200;
      --tzc-pick-bg: #e8f0fe;
      --tzc-shadow: 0 1px 2px rgb(0 0 0 / 4%), 0 6px 20px rgb(0 0 0 / 4%);
      color-scheme: light;
    }
  }

  :host([hidden]) {
    display: none;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
    color: inherit;
  }

  svg {
    flex: none;
  }

  :focus-visible {
    outline: 2px solid var(--tzc-accent);
    outline-offset: 2px;
  }

  p,
  dl,
  dd {
    margin: 0;
  }

  /* A part (renderTop, renderBottom) adds no box: its blocks sit straight in the host's grid. */
  .part {
    display: contents;
  }

  .panel {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0.625rem;
    padding: 1rem;
    background: var(--tzc-surface);
    border: 1px solid var(--tzc-border);
    border-radius: var(--tzc-radius);
    box-shadow: var(--tzc-shadow);
  }

  /* The text to convert */
  .title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .label {
    font-weight: 700;
  }

  .field {
    position: relative;
  }

  textarea {
    display: block;
    width: 100%;
    min-height: 3.25rem;
    max-height: 15rem;
    padding-block: 0.8rem;
    padding-inline: 0.95rem 2.75rem;
    border: 1px solid var(--tzc-border);
    border-radius: calc(var(--tzc-radius) - 2px);
    background: var(--tzc-surface-2);
    font-size: 1rem;
    line-height: 1.5;
    resize: none;
    overflow-y: auto;
    transition:
      border-color 0.15s,
      box-shadow 0.15s,
      background-color 0.15s;
  }

  textarea::placeholder {
    color: var(--tzc-muted);
    opacity: 0.85;
  }

  /* The field is left to right (what it reads is written in English); its example follows the language while it shows. */
  [dir='rtl'] textarea:placeholder-shown {
    direction: rtl;
  }

  textarea:focus {
    outline: none;
    border-color: var(--tzc-accent);
    background: var(--tzc-surface);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--tzc-accent) 20%, transparent);
  }

  .field-clear {
    position: absolute;
    top: 0.45rem;
    inset-inline-end: 0.45rem;
  }

  .hint {
    color: var(--tzc-muted);
    font-size: 0.85em;
  }

  /* The hint, and at its end a button with texts to try. */
  .hint-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .hint-row .hint {
    flex: 1 1 auto;
    min-width: 0;
  }

  .examples {
    position: relative;
    flex: none;
  }

  .examples-btn {
    padding: 0.15rem 0.7rem;
    border: 1px solid var(--tzc-border);
    border-radius: 999px;
    background: var(--tzc-surface);
    color: var(--tzc-text);
    font-size: 0.82em;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 0.15s;
  }

  .examples-btn:hover,
  .examples-btn[aria-expanded='true'] {
    background: var(--tzc-surface-2);
  }

  /* The pop-up hangs from the button's end, over what is below, and is never wider than the tool. The texts are
     English, each left to right. */
  .examples-pop {
    position: absolute;
    z-index: 3;
    top: calc(100% + 0.35rem);
    inset-inline-end: 0;
    display: grid;
    gap: 0.1rem;
    width: max-content;
    max-width: min(26rem, calc(100cqi - 2.5rem));
    padding: 0.35rem;
    border: 1px solid var(--tzc-border);
    border-radius: calc(var(--tzc-radius) - 2px);
    background: var(--tzc-surface);
    box-shadow: 0 8px 24px rgb(0 0 0 / 16%);
  }

  .example {
    padding: 0.4rem 0.65rem;
    border: 0;
    border-radius: calc(var(--tzc-radius) - 6px);
    background: none;
    color: var(--tzc-text);
    font-size: 0.9em;
    text-align: start;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
  }

  .example:hover {
    background: var(--tzc-surface-2);
  }

  .actions {
    display: flex;
    flex: none;
    gap: 0.5rem;
  }

  .actions:empty {
    display: none;
  }

  .icon-btn {
    display: inline-grid;
    place-items: center;
    width: 2.25rem;
    height: 2.25rem;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: var(--tzc-muted);
    cursor: pointer;
    transition:
      background-color 0.15s,
      color 0.15s;
  }

  .icon-btn:hover {
    background: var(--tzc-surface-3);
    color: var(--tzc-text);
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    min-height: 2.5rem;
    padding: 0.45rem 1rem;
    border: 1px solid var(--tzc-border);
    border-radius: 999px;
    background: var(--tzc-surface);
    color: var(--tzc-text);
    font-size: 0.92em;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
    cursor: pointer;
    transition:
      background-color 0.15s,
      border-color 0.15s;
  }

  .btn:hover {
    background: var(--tzc-surface-2);
  }

  /* The date, time and zone the text fills, or the reader picks */
  .fields {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
    align-items: end;
    gap: 0.625rem;
    padding-top: 0.75rem;
    border-top: 1px dashed var(--tzc-border);
  }

  .pick {
    display: grid;
    gap: 0.25rem;
    min-width: 0;
  }

  .pick > span {
    color: var(--tzc-muted);
    font-size: 0.85em;
    font-weight: 600;
  }

  .pick input,
  .pick select {
    width: 100%;
    min-height: 2.5rem;
    padding: 0.4rem 0.6rem;
    border: 1px solid var(--tzc-border);
    border-radius: calc(var(--tzc-radius) - 4px);
    background: var(--tzc-surface-2);
    color: var(--tzc-text);
    font-variant-numeric: tabular-nums;
  }

  .pick input:focus,
  .pick select:focus {
    outline: none;
    border-color: var(--tzc-accent);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--tzc-accent) 20%, transparent);
  }

  /* Chrome gives a date or time field the direction of the browser's language, not the page's, and no style changes
     it. In a left-to-right browser the field's text would sit on the left of a right-to-left line, so it goes to the
     right like the other fields; in a right-to-left browser it is there already. */
  [dir='rtl'] .pick input {
    text-align: right;
  }

  /* The zone list is as wide as the date field above it, not the line: a short name in a long field reads as empty
     room. On a narrow line, where the date takes the whole line, so does the zone. */
  .zone-pick {
    grid-column: 1;
  }

  /* How far the written time is from now, in the room beside the zone, on the zone's line */
  .until {
    grid-column: 2 / -1;
    display: flex;
    align-items: center;
    gap: 0.35rem;
    min-width: 0;
    min-height: 2.5rem;
    margin: 0;
    color: var(--tzc-muted);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  .until svg {
    flex: none;
    color: var(--tzc-accent);
  }

  /* A list's own arrow sits on its very edge: drawn here instead, inside, in the tool's colours. */
  .select-box {
    position: relative;
    display: grid;
    min-width: 0;
  }

  .select-box select {
    appearance: none;
    padding-inline-end: 2.1rem;
  }

  /* Physical borders: a chevron pointing down either way; only where it sits follows the direction. */
  .select-box::after {
    content: '';
    position: absolute;
    inset-inline-end: 0.85rem;
    top: 50%;
    width: 0.42rem;
    height: 0.42rem;
    border-right: 1.5px solid var(--tzc-muted);
    border-bottom: 1.5px solid var(--tzc-muted);
    transform: translateY(-70%) rotate(45deg);
    pointer-events: none;
  }

  .link-btn {
    padding: 0.2rem 0.3rem;
    border: 0;
    background: none;
    color: var(--tzc-accent-text);
    font-size: inherit;
    text-decoration: underline;
    text-underline-offset: 2px;
    cursor: pointer;
  }

  /* Written times converted lately */
  .recent {
    display: grid;
    gap: 0.4rem;
    font-size: 0.86em;
  }

  .recent-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .recent-label {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    color: var(--tzc-muted);
    font-weight: 600;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .chip {
    display: inline-flex;
    align-items: baseline;
    gap: 0.35rem;
    max-width: 100%;
    padding: 0.25rem 0.75rem;
    border: 1px solid var(--tzc-border);
    border-radius: 999px;
    background: var(--tzc-surface);
    color: var(--tzc-text);
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    transition: background-color 0.15s;
  }

  .chip:hover {
    background: var(--tzc-surface-2);
  }

  .chip bdi {
    color: var(--tzc-accent-text);
    font-weight: 600;
  }

  /* The answer, in each of the reader's zones */
  .result {
    gap: 0.75rem;
  }

  .caption {
    color: var(--tzc-muted);
    font-size: 0.88em;
    font-weight: 600;
  }

  .times {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.55rem 0;
  }

  .row:first-child {
    padding-top: 0;
  }

  .row + .row {
    border-top: 1px solid var(--tzc-border);
  }

  .row-main {
    display: grid;
    flex: 1;
    gap: 0.1rem;
    min-width: 0;
  }

  /* The zone's name is its list: the list lies unseen over it, so a tap opens it, and the name says what it holds at the
     instant shown (a list can only say what it holds now). */
  .row-zone {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-self: start;
    gap: 0.2rem;
    max-width: 100%;
    border-radius: 6px;
    color: var(--tzc-muted);
    font-size: 0.85em;
    cursor: pointer;
  }

  .row-zone:hover {
    color: var(--tzc-text);
  }

  .row-zone:has(select:focus-visible) {
    outline: 2px solid var(--tzc-accent);
    outline-offset: 2px;
  }

  .row-zone svg {
    flex: none;
    width: 14px;
    height: 14px;
  }

  .row-zone select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }

  .when {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.25rem 0.6rem;
    font-size: 1.15rem;
    font-weight: 600;
    line-height: 1.3;
    font-variant-numeric: tabular-nums;
  }

  /* The first zone is the one the reader reads most: it is moved to the top to be shown largest. */
  .row:first-child .when {
    font-size: 1.6rem;
    font-weight: 700;
  }

  .row-tools {
    display: flex;
    flex: none;
    gap: 0.1rem;
  }

  .row-tools .icon-btn {
    width: 2rem;
    height: 2rem;
  }

  .icon-btn:disabled {
    opacity: 0.35;
    background: transparent;
    color: var(--tzc-muted);
    cursor: default;
  }

  .badge {
    padding: 0.1rem 0.55rem;
    border-radius: 999px;
    background: var(--tzc-pick-bg);
    color: var(--tzc-accent-text);
    font-size: 0.8rem;
    font-weight: 600;
    white-space: nowrap;
  }

  .badge.dst {
    background: var(--tzc-surface-3);
    color: var(--tzc-text);
  }

  .note {
    color: var(--tzc-muted);
    font-size: 0.88em;
  }

  .readings {
    display: grid;
    gap: 0.5rem;
    min-width: 0;
    margin: 0;
    padding: 0.75rem;
    border: 0;
    border-radius: calc(var(--tzc-radius) - 4px);
    background: var(--tzc-surface-2);
  }

  .readings legend {
    float: inline-start;
    display: grid;
    gap: 0.15rem;
    width: 100%;
    padding: 0;
    color: var(--tzc-muted);
    font-size: 0.88em;
  }

  .choices {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .choice {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.3rem 0.75rem;
    border: 1px solid var(--tzc-border);
    border-radius: 999px;
    background: var(--tzc-surface);
    font-size: 0.88em;
    cursor: pointer;
  }

  .choice:has(input:checked) {
    border-color: var(--tzc-accent);
    background: var(--tzc-pick-bg);
    color: var(--tzc-accent-text);
    font-weight: 600;
  }

  .choice:has(input:focus-visible) {
    outline: 2px solid var(--tzc-accent);
    outline-offset: 2px;
  }

  .choice input {
    margin: 0;
    accent-color: var(--tzc-accent);
  }

  .msg {
    padding: 0.75rem 1rem;
    border-radius: calc(var(--tzc-radius) - 4px);
    background: var(--tzc-warn-bg);
    color: var(--tzc-warn-text);
    font-size: 0.9em;
  }

  /* The list to add a zone from */
  .zone {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem 0.6rem;
    color: var(--tzc-muted);
    font-size: 0.88em;
  }

  /* The list shrinks beside the + rather than going under it. */
  .add {
    flex-wrap: nowrap;
  }

  .add .select-box {
    flex: 0 1 auto;
  }

  .result > .zone:not(:first-child) {
    padding-top: 0.75rem;
    border-top: 1px dashed var(--tzc-border);
  }


  select {
    flex: 0 1 auto;
    min-width: 0;
    max-width: 100%;
    padding: 0.3rem 0.5rem;
    border: 1px solid var(--tzc-border);
    border-radius: 8px;
    background: var(--tzc-surface-2);
    color: var(--tzc-text);
    cursor: pointer;
  }

  /* An offset held left to right in a right-to-left line: UTC−8 stays UTC−8. */
  .num {
    direction: ltr;
    unicode-bidi: isolate;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  @container (max-width: 30rem) {
    .row:first-child .when {
      font-size: 1.35rem;
    }

    .when {
      font-size: 1.05rem;
    }

    /* The date on its own line: a date field needs the room. */
    .fields {
      grid-template-columns: minmax(0, 1fr) auto;
    }

    .fields > .pick:first-child,
    .zone-pick,
    .until {
      grid-column: 1 / -1;
    }

    .until {
      min-height: 0;
      margin-top: -0.25rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      transition: none !important;
    }
  }
`;
