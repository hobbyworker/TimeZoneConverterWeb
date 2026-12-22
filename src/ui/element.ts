import { LitElement, html, nothing, type CSSResultGroup, type PropertyValues, type TemplateResult } from 'lit';
import { guard } from 'lit/directives/guard.js';
import { live } from 'lit/directives/live.js';
import { convert, daysBetween, isDaylightSaving, offsetAt, readings, wallAt, type Place, type Reading } from '../core/convert';
import { parseWrittenTime, type CalendarDate, type ClockTime, type PartialTime, type WrittenTime } from '../core/parse';
import { readJson, removeKey, writeJson } from '../core/storage';
import { offsetLabel, sameZone, type Zone } from '../core/zones';
import { getMessages, intlTag, localeDir, type Locale, type Messages } from '../i18n';
import {
  deviceZone,
  formatWhen,
  formatWritten,
  placeName,
  sourceOptions,
  untilText,
  valueOfZone,
  zoneOfValue,
  zoneOptions,
  zoneShort,
  zoneText,
  type ZoneOption,
} from './clock';
import { EVENT_NAME, listZoneValue, unreadResult, zoneValue, type ConvertMethod, type TimeZoneConverterEventDetail } from './events';
import { EXAMPLES } from './examples';
import { icons } from './icons';
import { PageSync } from './page-sync';
import { addRecent, readRecent, type RecentItem } from './recent';
import { styles } from './styles';
import { ZONE_LIMIT, addZone, isDefaultZones, moveZone, readZones, removeZone, replaceZone, type ZoneList } from './zone-list';

/** The zones the answer is shown in: a ZoneList. */
const ZONES_KEY = 'time-zone-converter:zones';
/** The value of the device's zone in the list to add a zone from: one no IANA name can have. */
const SYSTEM = ':system';
/** The zone last picked by hand for a written time, a value of sourceOptions. */
const FROM_KEY = 'time-zone-converter:from';
/** The written times converted lately. */
const RECENT_KEY = 'time-zone-converter:recent';
/** How long the fields stay as they are before they count as converted: a time half typed isn't kept or counted. */
const RECENT_DELAY = 1500;
/** How often the converted times (while they show the time now) and how far off the written time is look at the clock. */
const TICK = 20_000;
const MINUTE = 60_000;

/** The written time as the fields hold it: what the text gave, changed or completed by hand. */
interface Entry {
  /** Absent: today there. Without a year: the year nearest to now. */
  readonly date?: CalendarDate;
  readonly time?: ClockTime;
  readonly zone?: Zone;
  readonly named?: true;
}

/** What the text left out, for the notes under the fields. Cleared for a field the reader fills in. */
interface Gaps {
  readonly time?: boolean;
  readonly date?: boolean;
  readonly zone?: boolean;
}

/** Fills `{name}` placeholders with isolated text, so a label or an offset keeps its own direction in any language. */
function isolate(message: string, params: Record<string, string>): TemplateResult {
  return html`${message.split(/(\{\w+\})/).map((part) => {
    const name = /^\{(\w+)\}$/.exec(part)?.[1];
    return name !== undefined && name in params ? html`<bdi>${params[name]}</bdi>` : part;
  })}`;
}

const pad = (n: number) => String(n).padStart(2, '0');

function placeOf(zone: Zone): Place {
  return zone.iana ?? zone.offset ?? 0;
}

/**
 * `<time-zone-converter>`: a time written for another time zone, read in your own. Paste the text, or pick the date,
 * time and zone; a pasted text fills the fields, which can then be changed.
 *
 * Attributes: `locale`, `value`, `no-history`. Light or dark follows its CSS `color-scheme`. Parts: renderTop() and
 * renderBottom(), and renderActions() at the end of the top one's title, for subclasses; a subclass that shows more
 * reads writtenTime, instantAt() and resultZones. What the reader does goes out as a bubbling, composed
 * `time-zone-converter` event (events.ts), without the text, date or time they wrote.
 */
export class TimeZoneConverterElement extends LitElement {
  /** Typed as a group so subclasses can extend it: `static styles = [TimeZoneConverterElement.styles, css`…`]`. */
  static override styles: CSSResultGroup = styles;

  static override properties = {
    locale: { type: String },
    value: { type: String },
    noHistory: { type: Boolean, attribute: 'no-history' },
    _input: { state: true },
    _entry: { state: true },
    _gaps: { state: true },
    _textZone: { state: true },
    _from: { state: true },
    _zones: { state: true },
    _recent: { state: true },
    _examplesShown: { state: true },
  };

  /** Language override. By default the nearest `lang` attribute (usually `<html lang>`) decides. */
  declare locale: string | undefined;
  /** The text to convert when the element starts. */
  declare value: string | undefined;
  /** Don't keep recently converted times in localStorage. */
  declare noHistory: boolean;

  private declare _input: string;
  /** What the answer is worked out from. */
  private declare _entry: Entry;
  private declare _gaps: Gaps;
  /** The zone as the text wrote it, when it wrote one: what the ways to read it start from. */
  private declare _textZone: { readonly zone: Zone; readonly named?: true } | undefined;
  /** The value of the zone list for the written time, '' for none. */
  private declare _from: string;
  /** The zones the answer is shown in, '' for the device's. Kept in localStorage. */
  private declare _zones: ZoneList;
  /** Written times converted lately, newest first. Kept in localStorage. */
  private declare _recent: readonly RecentItem[];
  /** Whether the examples' pop-up is open. */
  private declare _examplesShown: boolean;

  readonly #page = new PageSync(this);
  #recentTimer: ReturnType<typeof setTimeout> | undefined;
  /** How the fields got what they hold, for the event once they are converted. */
  #method: ConvertMethod = 'paste';
  /** The times and texts already told to the page, so each is told once. Kept here only: never sent. */
  readonly #told = new Set<string>();
  #tick: ReturnType<typeof setInterval> | undefined;

  constructor() {
    super();
    this._input = '';
    this._entry = {};
    this._gaps = {};
    this._from = '';
    this._zones = readZones(undefined);
    this.noHistory = false;
    this._recent = [];
    this._examplesShown = false;
  }

  /** Resolved UI language. */
  protected get currentLocale(): Locale {
    return this.#page.locale;
  }

  protected get messages(): Messages {
    return getMessages(this.#page.locale);
  }

  /** The written time the fields hold, when they hold enough to convert: for a subclass to show it its own way. */
  protected get writtenTime(): WrittenTime | undefined {
    return this.#written();
  }

  /** The instant the converted times are for: the written time's, or now to the minute while there is none. */
  protected instantAt(now: number): number {
    const written = this.#written();
    return written ? convert(written, now).utc : Math.floor(now / MINUTE) * MINUTE;
  }

  /** The zones of the converted times, first the one shown largest: IANA names, the device's for "follow system". */
  protected get resultZones(): readonly string[] {
    const device = deviceZone();
    return this._zones.map((zone) => zone || device);
  }

  /** Converts a text as if it had been pasted in. */
  load(text: string): void {
    this._input = text;
    this.#method = 'paste';
    this.#readText(text);
  }

  /** Clears the text, and the date and time. The zone stays, for the next time written in it. */
  clear(): void {
    this.load('');
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._zones = readZones(readJson(ZONES_KEY));
    const from = readJson(FROM_KEY);
    const zone = typeof from === 'string' ? zoneOfValue(from) : undefined;
    if (zone && !this._entry.zone) {
      this._from = from as string;
      this._entry = { ...this._entry, zone };
    }
    this._recent = this.noHistory ? [] : readRecent(readJson(RECENT_KEY));
    if (!this._input && this.value) this.load(this.value);
    this.#tick = setInterval(() => this.#onTick(), TICK);
    document.addEventListener('pointerdown', this.#onOutside);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.#recentTimer);
    clearInterval(this.#tick);
    document.removeEventListener('pointerdown', this.#onOutside);
  }

  protected override firstUpdated(): void {
    this.#send({ type: 'open', count: this._zones.length });
  }

  protected override willUpdate(changed: PropertyValues): void {
    if (changed.has('locale')) this.#page.refresh();
  }

  protected override updated(changed: PropertyValues): void {
    if (changed.has('_entry') || changed.has('_textZone')) this.#keepLater();
    if (changed.has('_input')) {
      const area = this.renderRoot.querySelector('textarea');
      if (area) this.#autosize(area);
    }
  }

  /**
   * The tool in two parts, so a subclass can lay it out itself and put anything around or between them, e.g.
   * html`${this.renderTop()}<slot name="between"></slot>${this.renderBottom()}`.
   * The host is the grid that spaces every block, and a part adds no box of its own.
   */
  override render(): TemplateResult {
    return html`${this.renderTop()}${this.renderBottom()}`;
  }

  /** The text field, and the date, time and zone it fills. */
  protected renderTop(): TemplateResult {
    const t = this.messages;
    const tag = intlTag(this.#page.locale);
    const now = Date.now();
    return html`<div class="part" lang=${tag} dir=${localeDir(this.#page.locale)}>
      <div class="panel entry">
        <div class="title-row">
          <label class="label" for="tzc-input">${t.inputLabel}</label>
          <div class="actions">${this.renderActions()}</div>
        </div>
        <div class="field" dir="ltr">
          <textarea
            id="tzc-input"
            rows="1"
            .value=${this._input}
            placeholder=${t.inputPlaceholder}
            spellcheck="false"
            autocomplete="off"
            autocapitalize="off"
            enterkeyhint="done"
            aria-describedby="tzc-hint"
            @input=${this.#onInput}
            @keydown=${this.#onKeydown}
          ></textarea>
          ${this._input
            ? html`<button type="button" class="icon-btn field-clear" title=${t.clearInput} aria-label=${t.clearInput} @click=${this.#onClear}>
                ${icons.close}
              </button>`
            : nothing}
        </div>
        <div class="hint-row">
          <p class="hint" id="tzc-hint">${t.inputHint}</p>
          ${this.#renderExamples(t)}
        </div>
        <div class="fields">
          <label class="pick">
            <span>${t.dateLabel}</span>
            <input type="date" .value=${live(this.#dateValue(now))} @change=${this.#onDate} />
          </label>
          <label class="pick">
            <span>${t.timeLabel}</span>
            <input type="time" .value=${live(this.#timeValue())} @change=${this.#onTime} />
          </label>
          <button type="button" class="btn now" @click=${this.#onNow}>${t.now}</button>
          <label class="pick zone-pick">
            <span>${t.zoneLabel}</span>
            <span class="select-box">${this.#renderFrom(t, tag, now)}</span>
          </label>
          ${this.#renderUntil(tag, now)}
        </div>
        ${this.#renderNotes(t, tag, now)}
      </div>
    </div>`;
  }

  /** Buttons at the end of the title line, for a subclass to add its own: none here. Hidden while empty. */
  protected renderActions(): TemplateResult | typeof nothing {
    return nothing;
  }

  /** The times converted lately, and the answer in each of the reader's zones. */
  protected renderBottom(): TemplateResult {
    const t = this.messages;
    const tag = intlTag(this.#page.locale);
    const now = Date.now();
    return html`<div class="part" lang=${tag} dir=${localeDir(this.#page.locale)}>
      ${this.#renderRecent(t, tag, now)}
      ${this.#renderTimes(t, tag, now)}
    </div>`;
  }

  #renderRecent(t: Messages, tag: string, now: number): TemplateResult | typeof nothing {
    if (this.noHistory || !this._recent.length) return nothing;
    const thisYear = wallAt(deviceZone(), now).year;
    return html`<div class="recent">
      <div class="recent-head">
        <span class="recent-label">${icons.clock}${t.recent}</span>
        <button type="button" class="link-btn" @click=${this.#clearRecent}>${t.clearRecent}</button>
      </div>
      <ul class="chips">
        ${this._recent.map((item) => {
          const withYear = item.date?.year !== undefined && item.date.year !== thisYear;
          const when = formatWritten(tag, item.time, item.date, withYear);
          const zone = zoneShort(item.zone);
          return html`<li>
            <button type="button" class="chip" title=${`${when} ${zone}`} @click=${() => this.#useRecent(item)}>
              <span>${when}</span> <bdi class="num">${zone}</bdi>
            </button>
          </li>`;
        })}
      </ul>
    </div>`;
  }

  #renderFrom(t: Messages, tag: string, now: number): TemplateResult {
    const value = this._from;
    const option = (o: ZoneOption) => html`<option value=${o.value} .selected=${o.value === value}>${o.text}</option>`;
    return html`<select @change=${this.#onFrom}>
      ${guard([tag, Math.floor(now / 3_600_000), value], () => {
        const { common, all } = sourceOptions(tag, now, value);
        return html`<option value="" .selected=${!value}>${t.pickZone}</option>
          <optgroup label=${t.commonZones}>${common.map(option)}</optgroup>
          <optgroup label=${t.allZones}>${all.map(option)}</optgroup>`;
      })}
    </select>`;
  }

  /** How far the written time is from now, beside the zone: nothing while there is no written time. */
  #renderUntil(tag: string, now: number): TemplateResult | typeof nothing {
    const written = this.#written();
    if (!written) return nothing;
    return html`<p class="until">${icons.clock}<span>${untilText(tag, convert(written, now).utc, now)}</span></p>`;
  }

  /** What the text left out or could mean otherwise, under the fields. */
  #renderNotes(t: Messages, tag: string, now: number): TemplateResult | typeof nothing {
    const { time, zone } = this._entry;
    const gaps = this._gaps;
    if (gaps.time && !time) return html`<p class="msg" role="status">${t.noTime}</p>`;
    if (gaps.zone && !zone) return html`<p class="msg" role="status">${t.noZone}</p>`;
    if (!time || !zone) return nothing;

    const options = this.#readings(now);
    const label = this._textZone?.zone.label ?? '';
    const hasLiteral = options.some((r) => r.kind === 'literal');
    const hasOther = options.some((r) => r.kind === 'other');
    return html`${gaps.zone ? html`<p class="note">${t.zoneFromList}</p>` : nothing}
      ${gaps.date ? html`<p class="note">${t.assumedToday}</p>` : nothing}
      ${options.length > 1
        ? html`<fieldset class="readings">
            <legend>
              ${hasLiteral ? html`<span>${isolate(t.outOfSeason, { label })}</span>` : nothing}
              ${hasOther ? html`<span>${isolate(t.otherPlaces, { label })}</span>` : nothing}
            </legend>
            <div class="choices">
              ${options.map(
                (r) => html`<label class="choice">
                  <input type="radio" name="tzc-reading" .checked=${sameZone(r.written.zone, zone)} @change=${() => this.#pickReading(r)} />
                  <span>${this.#readingName(t, tag, r.kind, r.written.zone, now)}</span>
                </label>`,
              )}
            </div>
          </fieldset>`
        : nothing}`;
  }

  /**
   * The written time in each of the reader's zones, the first one largest, or the time now in each before there is one:
   * a day before or after is told against the written date, or against the first zone's now. Each zone is changed in its
   * own list, the first too.
   */
  #renderTimes(t: Messages, tag: string, now: number): TemplateResult {
    const zones = this._zones;
    const device = deviceZone();
    const places = this.resultZones;
    const written = this.#written();
    const utc = this.instantAt(now);
    const walls = places.map((place) => wallAt(place, utc));
    const base = written ? wallAt(placeOf(written.zone), utc) : walls[0]!;
    const thisYear = wallAt(places[0]!, now).year;
    const withYear = [base, ...walls].some((wall) => wall.year !== thisYear);
    const hour = Math.floor(now / 3_600_000);
    const last = zones.length - 1;
    const tool = (label: string, icon: TemplateResult, disabled: boolean, onClick: () => void, kind: string) =>
      html`<button type="button" class="icon-btn" data-tool=${kind} title=${label} aria-label=${label} ?disabled=${disabled} @click=${onClick}>
        ${icon}
      </button>`;
    // The zones a row's list offers, or the list to add one (current undefined): the device's and every zone the browser
    // knows, but none another row has.
    const options = (current: string | undefined) =>
      guard([tag, hour, device, zones.join(' '), current], () => {
        const option = (o: ZoneOption) => html`<option value=${o.value} .selected=${o.value === current}>${o.text}</option>`;
        return html`${current === '' || !zones.includes('')
          ? html`<option value=${SYSTEM} .selected=${current === ''}>${t.followSystem} · ${zoneText(tag, device, now)}</option>`
          : nothing}
        ${zoneOptions(tag, now, device)
          .filter((o) => o.value === current || !zones.includes(o.value))
          .map(option)}`;
      });
    return html`<section class="panel result">
      <p class="caption">${t.convertedTimes}${written ? nothing : html` · ${t.now}`}</p>
      <ol class="times" aria-live=${written ? 'polite' : 'off'}>
        ${zones.map((zone, i) => {
          const place = places[i]!;
          const shift = daysBetween(base, walls[i]!);
          return html`<li class="row">
            <div class="row-main">
              <label class="row-zone">
                <span>${zone ? nothing : html`${t.followSystem} · `}${this.#zoneTitle(tag, place, utc)}</span>
                ${icons.down}
                <select data-tool="zone" aria-label=${t.zoneLabel} @change=${(e: Event) => this.#onChangeZone(i, e)}>
                  ${options(zone)}
                </select>
              </label>
              <p class="when">
                <time datetime=${new Date(utc).toISOString()}>${formatWhen(tag, utc, place, withYear)}</time>
                ${shift ? html`<span class="badge">${this.shiftText(t, tag, shift)}</span>` : nothing}
                ${isDaylightSaving(place, utc) ? html`<span class="badge dst">${t.daylightSaving}</span>` : nothing}
              </p>
            </div>
            ${last
              ? html`<div class="row-tools">
                  ${tool(t.moveUp, icons.up, i === 0, () => this.#onMove(i, -1), 'up')}
                  ${tool(t.moveDown, icons.down, i === last, () => this.#onMove(i, 1), 'down')}
                  ${tool(t.deleteZone, icons.close, false, () => this.#onDelete(i), 'delete')}
                </div>`
              : nothing}
          </li>`;
        })}
      </ol>
      ${zones.length < ZONE_LIMIT
        ? html`<label class="zone add">
            ${icons.plus}
            <span class="select-box">
              <select aria-label=${t.addZone} @change=${this.#onAdd}>
                <option value="" selected>${t.addZone}</option>
                ${options(undefined)}
              </select>
            </span>
          </label>`
        : nothing}
    </section>`;
  }

  /** The fields as a written time, when they hold enough to convert: a time and a zone. */
  #written(): WrittenTime | undefined {
    const { date, time, zone, named } = this._entry;
    if (!time || !zone) return undefined;
    return { time, zone, ...(date ? { date } : {}), ...(named ? { named } : {}) };
  }

  /**
   * The ways to read the zone of the text, for the date and time in the fields: none once a zone that is not one of
   * them is picked in the list.
   */
  #readings(now: number): readonly Reading[] {
    const written = this.#written();
    const text = this._textZone;
    if (!written || !text) return [];
    const { named: _, ...rest } = written;
    const options = readings({ ...rest, zone: text.zone, ...(text.named ? { named: true as const } : {}) }, now);
    return options.some((r) => sameZone(r.written.zone, written.zone)) ? options : [];
  }

  /** The date the date field shows: the one given, else the one worked out (today there, or the nearest year). */
  #dateValue(now: number): string {
    const { date, zone } = this._entry;
    const written = this.#written();
    let shown: Required<CalendarDate>;
    if (written) {
      // The date the answer was worked out for.
      shown = wallAt(placeOf(written.zone), convert(written, now).utc);
    } else {
      const today = wallAt(zone ? placeOf(zone) : deviceZone(), now);
      shown = date ? { year: date.year ?? today.year, month: date.month, day: date.day } : today;
    }
    return `${String(shown.year).padStart(4, '0')}-${pad(shown.month)}-${pad(shown.day)}`;
  }

  #timeValue(): string {
    const time = this._entry.time;
    if (!time) return '';
    return `${pad(time.hour)}:${pad(time.minute)}${time.second ? `:${pad(time.second)}` : ''}`;
  }

  /** "Korean Standard Time (UTC+9)": one of the reader's zones as it is at the instant. */
  #zoneTitle(tag: string, iana: string, utc: number): TemplateResult {
    const offset = html`<span class="num">${offsetLabel(offsetAt(iana, utc))}</span>`;
    const name = placeName(tag, iana, utc, ['long', 'longGeneric']);
    return name ? html`${name} (${offset})` : offset;
  }

  /**
   * How a choice of reading shows: "Pacific Daylight Time (UTC−7)" for the usual one, which tells the season;
   * "China Time (UTC+8)" for another place, which tells the place; "UTC−8 (as written)".
   */
  #readingName(t: Messages, tag: string, kind: Reading['kind'], zone: Zone, now: number): TemplateResult {
    const written = { ...this.#written()!, zone };
    const { utc, sourceOffset } = convert(written, now);
    const offset = offsetLabel(sourceOffset);
    if (kind === 'literal') return isolate(t.asWritten, { offset });
    const name = zone.iana ? placeName(tag, zone.iana, utc, kind === 'other' ? ['longGeneric', 'long'] : ['long', 'longGeneric']) : '';
    const held = html`<span class="num">${offset}</span>`;
    return name ? html`${name} (${held})` : held;
  }

  /** "Next day", "Previous day", "in 2 days": a date before or after another, for a subclass to tell it the same way. */
  protected shiftText(t: Messages, tag: string, days: number): string {
    if (days === 1) return t.nextDay;
    if (days === -1) return t.previousDay;
    return new Intl.RelativeTimeFormat(tag, { numeric: 'always', numberingSystem: 'latn' } as Intl.RelativeTimeFormatOptions).format(days, 'day');
  }

  // The text

  /**
   * The fields take what the text gives. A time or date the text lacks is cleared (no date means today there); a zone
   * it lacks is kept, since a page often gives the zone once, apart from its times.
   */
  #readText(text: string): void {
    const kept = this._entry.zone;
    this._textZone = undefined;
    const trimmed = text.trim();
    if (!trimmed) {
      this._entry = kept ? { zone: kept } : {};
      this._gaps = {};
      return;
    }
    const result = parseWrittenTime(trimmed, this.#page.locale);
    const parts: PartialTime = result.ok ? result.value : result;
    const zone = parts.zone ?? kept;
    this._entry = {
      ...(parts.time ? { time: parts.time } : {}),
      ...(parts.date ? { date: parts.date } : {}),
      ...(zone ? { zone } : {}),
      ...(parts.zone && parts.named ? { named: true as const } : {}),
    };
    if (parts.zone) {
      this._from = valueOfZone(parts.zone);
      this._textZone = { zone: parts.zone, ...(parts.named ? { named: true as const } : {}) };
    }
    this._gaps = { time: !parts.time, date: !parts.date, zone: !parts.zone };
  }

  #onInput = (e: Event) => {
    this._input = (e.target as HTMLTextAreaElement).value;
    this.#method = 'paste';
    this.#readText(this._input);
  };

  /** The answer follows the text as it is typed, so Enter has nothing to submit: it doesn't add a line either. */
  #onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) e.preventDefault();
  };

  /** Texts to try: a button at the end of the hint, and a pop-up under it. Esc, a press outside or a pick closes it. */
  #renderExamples(t: Messages): TemplateResult {
    const shown = this._examplesShown;
    return html`<div class="examples" @keydown=${this.#onExamplesKey}>
      <button
        type="button"
        class="examples-btn"
        aria-haspopup="true"
        aria-expanded=${shown ? 'true' : 'false'}
        aria-controls=${shown ? 'tzc-examples' : nothing}
        @click=${this.#toggleExamples}
      >
        ${t.examples}
      </button>
      ${shown
        ? html`<div class="examples-pop" id="tzc-examples" role="group" aria-label=${t.examples}>
            ${EXAMPLES.map((text) => html`<button type="button" class="example" dir="ltr" @click=${() => this.#useExample(text)}>${text}</button>`)}
          </div>`
        : nothing}
    </div>`;
  }

  #toggleExamples = async () => {
    this._examplesShown = !this._examplesShown;
    if (!this._examplesShown) return;
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLButtonElement>('.example')?.focus();
  };

  #closeExamples(focusButton: boolean): void {
    this._examplesShown = false;
    if (focusButton) this.renderRoot.querySelector<HTMLButtonElement>('.examples-btn')?.focus();
  }

  #onExamplesKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this._examplesShown) {
      e.preventDefault();
      this.#closeExamples(true);
    }
  };

  #onOutside = (e: PointerEvent) => {
    if (!this._examplesShown) return;
    const box = this.renderRoot.querySelector('.examples');
    if (box && !e.composedPath().includes(box)) this.#closeExamples(false);
  };

  /** An example goes in as if pasted, and is counted as an example. */
  #useExample(text: string): void {
    this.#closeExamples(true);
    this.load(text);
    this.#method = 'example';
  }

  #onClear = () => {
    this.clear();
    this.renderRoot.querySelector('textarea')?.focus();
  };

  // The fields

  #onDate = (e: Event) => {
    const match = /^(\d{4,})-(\d{2})-(\d{2})$/.exec((e.target as HTMLInputElement).value);
    const { date: _, ...rest } = this._entry;
    this._entry = match ? { ...rest, date: { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) } } : rest;
    this._gaps = { ...this._gaps, date: false };
    this.#method = 'fields';
  };

  #onTime = (e: Event) => {
    const match = /^(\d{2}):(\d{2})(?::(\d{2}))?/.exec((e.target as HTMLInputElement).value);
    const { time: _, ...rest } = this._entry;
    this._entry = match ? { ...rest, time: { hour: Number(match[1]), minute: Number(match[2]), second: Number(match[3] ?? 0) } } : rest;
    this._gaps = { ...this._gaps, time: false };
    this.#method = 'fields';
  };

  /** Now, where the written time is (or here, before a zone is picked). */
  #onNow = () => {
    const zone = this._entry.zone;
    const wall = wallAt(zone ? placeOf(zone) : deviceZone(), Date.now());
    this._entry = {
      ...this._entry,
      date: { year: wall.year, month: wall.month, day: wall.day },
      time: { hour: wall.hour, minute: wall.minute, second: 0 },
    };
    this._gaps = { ...this._gaps, date: false, time: false };
    this.#method = 'now';
  };

  #onFrom = (e: Event) => {
    const value = (e.target as HTMLSelectElement).value;
    const zone = zoneOfValue(value);
    const { zone: _, named: __, ...rest } = this._entry;
    this._entry = zone ? { ...rest, zone } : rest;
    this._from = zone ? value : '';
    this.#method = 'fields';
    if (this._from) writeJson(FROM_KEY, this._from);
    else removeKey(FROM_KEY);
  };

  #pickReading(reading: Reading): void {
    this._entry = { ...this._entry, zone: reading.written.zone };
    this._from = valueOfZone(reading.written.zone);
    this.#method = 'fields';
  }

  // Recent

  /** Settles the written time once the fields have stayed as they are for a moment. */
  #keepLater(): void {
    clearTimeout(this.#recentTimer);
    this.#recentTimer = setTimeout(() => this.#settle(), RECENT_DELAY);
  }

  /** Keeps the written time with the recent ones, and tells the page it was converted, or that the text gave nothing. */
  #settle(): void {
    const written = this.#written();
    if (!written) {
      this.#tellUnread();
      return;
    }
    if (!this.noHistory) this.#keep(written);
    const reading = this.#readings(Date.now()).find((r) => sameZone(r.written.zone, written.zone))?.kind;
    if (!this.#once(JSON.stringify([written, reading ?? '']))) return;
    this.#send({
      type: 'convert',
      method: this.#method,
      zone: zoneValue(written.zone, reading),
      ...(reading ? { reading } : {}),
      count: this._zones.length,
    });
  }

  /** A text that gave nothing to convert: why, once for the same text. */
  #tellUnread(): void {
    const text = this._input.trim();
    if (!text || this.#method !== 'paste') return;
    const result = unreadResult({ time: !this._gaps.time, zone: !this._gaps.zone }, Boolean(this._entry.zone));
    if (result && this.#once(`text:${text}`)) this.#send({ type: 'unread', result });
  }

  /** True the first time a key is seen. */
  #once(key: string): boolean {
    if (this.#told.has(key)) return false;
    this.#told.add(key);
    return true;
  }

  #send(detail: TimeZoneConverterEventDetail): void {
    this.dispatchEvent(new CustomEvent(EVENT_NAME, { detail, bubbles: true, composed: true }));
  }

  #keep(written: WrittenTime): void {
    const { time, date, zone, named } = written;
    const read = this.#readings(Date.now()).length ? this._textZone?.zone : undefined;
    const item: RecentItem = { time, zone, ...(date ? { date } : {}), ...(named ? { named } : {}), ...(read ? { read } : {}) };
    this._recent = addRecent(this._recent, item);
    writeJson(RECENT_KEY, this._recent);
  }

  /** The fields as the item had them, and the text cleared: the fields are what the answer follows. */
  #useRecent(item: RecentItem): void {
    const { time, date, zone, named, read } = item;
    this._input = '';
    this._entry = { time, zone, ...(date ? { date } : {}), ...(named ? { named } : {}) };
    this._from = valueOfZone(zone);
    this._textZone = read ? { zone: read, ...(named ? { named } : {}) } : undefined;
    this._gaps = {};
    this.#method = 'recent';
  }

  #clearRecent = () => {
    clearTimeout(this.#recentTimer);
    this._recent = [];
    removeKey(RECENT_KEY);
  };

  // The reader's zones

  /** Puts the zones in place and keeps them; tells the page what changed, if anything did. */
  #setZones(zones: ZoneList, action: 'add' | 'change' | 'move' | 'remove', zone?: string): void {
    if (zones === this._zones) return;
    this._zones = zones;
    if (isDefaultZones(zones)) removeKey(ZONES_KEY);
    else writeJson(ZONES_KEY, zones);
    this.#send({ type: 'zones', action, ...(zone !== undefined ? { zone: listZoneValue(zone) } : {}), count: zones.length });
  }

  #onAdd = (e: Event) => {
    const select = e.target as HTMLSelectElement;
    const value = select.value;
    select.value = '';
    const zone = value === SYSTEM ? '' : value;
    if (value) this.#setZones(addZone(this._zones, zone), 'add', zone);
  };

  /** Changes a row's zone where it is: the first row's too. */
  #onChangeZone(index: number, e: Event): void {
    const value = (e.target as HTMLSelectElement).value;
    const zone = value === SYSTEM ? '' : value;
    this.#setZones(replaceZone(this._zones, index, zone), 'change', zone);
  }

  /** Moves a zone, and the focus with it: to the button the other way once it can go no further. */
  async #onMove(index: number, by: -1 | 1): Promise<void> {
    this.#setZones(moveZone(this._zones, index, by), 'move');
    await this.updateComplete;
    const to = index + by;
    const end = by < 0 ? to === 0 : to === this._zones.length - 1;
    const kind = (by < 0) !== end ? 'up' : 'down';
    this.#rowTool(to, kind)?.focus();
  }

  /** Removes a zone, and puts the focus on the row that takes its place, or the list to add one from. */
  async #onDelete(index: number): Promise<void> {
    this.#setZones(removeZone(this._zones, index), 'remove');
    await this.updateComplete;
    const next = this._zones.length > 1 ? this.#rowTool(Math.min(index, this._zones.length - 1), 'delete') : undefined;
    (next ?? this.renderRoot.querySelector<HTMLElement>('.add select'))?.focus();
  }

  #rowTool(index: number, kind: string): HTMLElement | null | undefined {
    return this.renderRoot.querySelectorAll('.row')[index]?.querySelector<HTMLElement>(`[data-tool="${kind}"]`);
  }

  /**
   * Keeps the converted times on the time now while they show it, and how far off the written time is, unless a field
   * is in use: a date half typed would be reset, and a list open would close.
   */
  #onTick(): void {
    const active = (this.renderRoot as ShadowRoot).activeElement;
    if (active && active.matches('input, select, textarea')) return;
    this.requestUpdate();
  }

  #autosize(area: HTMLTextAreaElement): void {
    area.style.height = 'auto';
    area.style.height = `${area.scrollHeight + 2}px`;
  }
}

export function defineTimeZoneConverter(tagName = 'time-zone-converter', ctor: CustomElementConstructor = TimeZoneConverterElement): void {
  if (!customElements.get(tagName)) customElements.define(tagName, ctor);
}

declare global {
  interface HTMLElementTagNameMap {
    'time-zone-converter': TimeZoneConverterElement;
  }
}
