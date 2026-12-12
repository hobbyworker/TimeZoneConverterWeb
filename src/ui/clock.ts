import { isKnownZone, offsetAt, type Place } from '../core/convert';
import type { CalendarDate, ClockTime } from '../core/parse';
import { labeledZones, offsetLabel, zoneByLabel, type Zone } from '../core/zones';

/**
 * What the screen shows of zones and instants, in the reader's language. Only the screen reads the device's zone and
 * the current time: the conversion in core takes both as arguments.
 */

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatter(tag: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${tag} ${JSON.stringify(options)}`;
  let found = formatters.get(key);
  if (!found) {
    found = new Intl.DateTimeFormat(tag, options);
    formatters.set(key, found);
  }
  return found;
}

function nameIn(tag: string, timeZone: string, style: 'long' | 'longGeneric' | 'longOffset', utc: number): string {
  return formatter(tag, { timeZone, timeZoneName: style }).formatToParts(utc).find((p) => p.type === 'timeZoneName')?.value ?? '';
}

const UTC_NAMES = new Set(['UTC', 'Etc/UTC', 'Etc/GMT', 'GMT']);

/** The zone this device is set to, `UTC` when the browser doesn't say. */
export function deviceZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

/**
 * The name of a zone in a language: "Pacific Daylight Time" (`long`, the name in effect at the instant) or "Pacific
 * Time" (`longGeneric`). Empty when the language has no name for it, only an offset such as GMT+03:00.
 */
export function zoneName(tag: string, iana: string, utc: number, style: 'long' | 'longGeneric'): string {
  if (UTC_NAMES.has(iana)) return '';
  const name = nameIn(tag, iana, style, utc);
  return name === nameIn(tag, iana, 'longOffset', utc) ? '' : name;
}

/**
 * The first name the language has for a zone in the given styles, else its city: newer browsers name London in winter
 * only "GMT+00:00" in the `long` style, and "United Kingdom Time" in `longGeneric`. Empty for UTC itself.
 */
export function placeName(tag: string, iana: string, utc: number, styles: readonly ('long' | 'longGeneric')[]): string {
  for (const style of styles) {
    const name = zoneName(tag, iana, utc, style);
    if (name) return name;
  }
  return UTC_NAMES.has(iana) ? '' : cityOf(iana);
}

/** The last part of an IANA name, which names a city: `America/Argentina/Buenos_Aires` → Buenos Aires. */
export function cityOf(iana: string): string {
  return iana.slice(iana.lastIndexOf('/') + 1).replace(/_/g, ' ');
}

/** "Tue, December 15, 10:00 AM" at a place, as the language writes it, with the year when asked. Digits are 0–9. */
export function formatWhen(tag: string, utc: number, place: Place, withYear: boolean): string {
  const offsetOnly = typeof place === 'number';
  return formatter(tag, {
    timeZone: offsetOnly ? 'UTC' : place,
    calendar: 'gregory',
    numberingSystem: 'latn',
    ...(withYear ? { year: 'numeric' } : {}),
    month: 'long',
    day: 'numeric',
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(offsetOnly ? utc + place * 60_000 : utc);
}

/**
 * "Dec 15, 10:00 AM", or "10:00 AM" without a date: a written date and time as the language writes them, at no place.
 * The year only when asked. Digits are 0–9.
 */
export function formatWritten(tag: string, time: ClockTime, date: CalendarDate | undefined, withYear: boolean): string {
  // A leap year when the date has none, so 29 February is still a date.
  const utc = Date.UTC(date?.year ?? 2000, (date?.month ?? 1) - 1, date?.day ?? 1, time.hour, time.minute);
  return formatter(tag, {
    timeZone: 'UTC',
    calendar: 'gregory',
    numberingSystem: 'latn',
    ...(date ? { ...(withYear ? { year: 'numeric' } : {}), month: 'short', day: 'numeric' } : {}),
    hour: 'numeric',
    minute: '2-digit',
  }).format(utc);
}

/**
 * A zone in a few letters: the label as written (PST, UTC+9), with the city when it was read as another place's
 * ("CST (Shanghai)"); the city of a zone picked in the list; else the offset.
 */
export function zoneShort(zone: Zone): string {
  if (zone.iana) {
    if (zone.label.includes('/')) return cityOf(zone.iana);
    return zoneByLabel(zone.label)?.iana === zone.iana ? zone.label : `${zone.label} (${cityOf(zone.iana)})`;
  }
  return /^(?:UTC|GMT)$/.test(zone.label) && !zone.offset ? zone.label : offsetLabel(zone.offset ?? 0);
}

export interface ZoneOption {
  /** What the list hands back: see zoneOfValue. */
  readonly value: string;
  /** "(UTC+9) Korean Standard Time · Seoul", "Los Angeles (PST/PDT)", "UTC−8". */
  readonly text: string;
}

// Left-to-right isolate: keeps "UTC−8" in one piece inside a right-to-left line, where a <bdi> can't go (<option>).
const LRI = '\u2066';
const PDI = '\u2069';
const held = (text: string) => `${LRI}${text}${PDI}`;

/** How the list of zones shows one: the offset in effect now, its name in the language, and its city. */
export function zoneText(tag: string, iana: string, now: number): string {
  if (UTC_NAMES.has(iana)) return 'UTC';
  const offset = `(${held(offsetLabel(offsetAt(iana, now)))})`;
  const name = zoneName(tag, iana, now, 'longGeneric');
  return name ? `${offset} ${name} · ${cityOf(iana)}` : `${offset} ${cityOf(iana)}`;
}

/** Zones the lists leave out, by choice. A time written in one still converts, and a device set to one still has it. */
const LEFT_OUT = new Set(['Asia/Pyongyang']);

function supportedZones(): readonly string[] {
  const zones = typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : [];
  return zones.filter((iana) => !LEFT_OUT.has(iana));
}

/** West to east by the offset in effect now, then as the text reads. */
function sorted(options: readonly (ZoneOption & { offset: number; rank?: number })[]): ZoneOption[] {
  return [...options]
    .sort((a, b) => a.offset - b.offset || (a.rank ?? 0) - (b.rank ?? 0) || (a.text < b.text ? -1 : a.text > b.text ? 1 : 0))
    .map(({ value, text }) => ({ value, text }));
}

/** Kept per language and hour: an offset changes only when a clock does. */
const lists = new Map<string, unknown>();

function cached<T>(key: string, make: () => T): T {
  if (!lists.has(key)) {
    if (lists.size > 8) lists.clear();
    lists.set(key, make());
  }
  return lists.get(key) as T;
}

/** The reader's zone: every zone the browser knows, and `extra` (the device's own, which some browsers name differently). */
export function zoneOptions(tag: string, now: number, extra: string): readonly ZoneOption[] {
  return cached(`mine ${tag} ${Math.floor(now / 3_600_000)} ${extra}`, () =>
    sorted(
      [...new Set(['UTC', ...supportedZones(), extra])].map((iana) => ({
        value: iana,
        text: zoneText(tag, iana, now),
        offset: UTC_NAMES.has(iana) ? 0 : offsetAt(iana, now),
      })),
    ),
  );
}

/** Every offset a place uses or has used lately, for a time written as an offset alone (UTC+9, or PST taken at its word). */
const OFFSETS = [
  -720, -660, -600, -570, -540, -480, -420, -360, -300, -240, -210, -180, -120, -60, 0, 60, 120, 180, 210, 240, 270, 300,
  330, 345, 360, 390, 420, 480, 525, 540, 570, 600, 630, 660, 720, 765, 780, 840,
];

const COMMON_UTC = 'common:UTC';

/**
 * The zone a written time was written in, in two lists. `common`: the places articles name by a label, as a city and
 * its labels ("Los Angeles (PST/PDT)"). `all`: every offset alone and every zone the browser knows, and `extra` when
 * it is in neither.
 */
export function sourceOptions(tag: string, now: number, extra = ''): { common: readonly ZoneOption[]; all: readonly ZoneOption[] } {
  return cached(`source ${tag} ${Math.floor(now / 3_600_000)} ${extra}`, () => {
    const common = sorted([
      { value: COMMON_UTC, text: 'UTC / GMT', offset: 0 },
      ...labeledZones().map(({ iana, labels }) => ({
        value: `common:${iana}`,
        text: `${cityOf(iana)} (${labels.join('/')})`,
        offset: offsetAt(iana, now),
      })),
    ]);
    const offsets = new Set(OFFSETS);
    const extraZone = zoneOfValue(extra);
    if (extraZone && !extraZone.iana) offsets.add(extraZone.offset ?? 0);
    const zones = new Set(supportedZones().filter((iana) => !UTC_NAMES.has(iana)));
    if (extraZone?.iana && !extra.startsWith('common:')) zones.add(extraZone.iana);
    const all = sorted([
      ...[...offsets].map((offset) => ({ value: `offset:${offset}`, text: held(offsetLabel(offset)), offset, rank: 0 })),
      ...[...zones].map((iana) => ({ value: iana, text: zoneText(tag, iana, now), offset: offsetAt(iana, now), rank: 1 })),
    ]);
    return { common, all };
  });
}

/** The zone a value of sourceOptions stands for: an IANA name, `common:` and an IANA name, or `offset:` and minutes. */
export function zoneOfValue(value: string): Zone | undefined {
  if (value === COMMON_UTC) return { label: 'UTC', offset: 0 };
  const offset = /^offset:(-?\d+)$/.exec(value)?.[1];
  if (offset !== undefined) {
    const minutes = Number(offset);
    return Math.abs(minutes) <= 840 ? { label: offsetLabel(minutes), offset: minutes } : undefined;
  }
  const iana = value.startsWith('common:') ? value.slice('common:'.length) : value;
  return iana && isKnownZone(iana) ? { label: iana, iana } : undefined;
}

/** The value of sourceOptions that shows a zone: its place in the short list when it has one. */
export function valueOfZone(zone: Zone): string {
  if (!zone.iana) return zone.offset || !/^(?:UTC|GMT)$/.test(zone.label) ? `offset:${zone.offset ?? 0}` : COMMON_UTC;
  return labeledZones().some((labeled) => labeled.iana === zone.iana) ? `common:${zone.iana}` : zone.iana;
}

const relatives = new Map<string, Intl.RelativeTimeFormat>();

function relative(tag: string, numeric: 'always' | 'auto'): Intl.RelativeTimeFormat {
  const key = `${tag} ${numeric}`;
  let found = relatives.get(key);
  if (!found) {
    found = new Intl.RelativeTimeFormat(tag, { numeric });
    relatives.set(key, found);
  }
  return found;
}

const DAY_MINUTES = 1440;
const MONTH_MINUTES = 43_830;
const YEAR_MINUTES = 525_960;

/**
 * How far an instant is from now, as the language says it: "in 20 minutes", "5 hours ago", "in 3 days", "now". In
 * minutes up to two hours, in hours up to two days, then in days, months and years.
 */
export function untilText(tag: string, utc: number, now: number): string {
  const minutes = Math.round(Math.abs(utc - now) / 60_000);
  if (!minutes) return relative(tag, 'auto').format(0, 'second');
  const [count, unit]: [number, Intl.RelativeTimeFormatUnit] =
    minutes < 120
      ? [minutes, 'minute']
      : minutes < 2 * DAY_MINUTES
        ? [Math.round(minutes / 60), 'hour']
        : minutes < 60 * DAY_MINUTES
          ? [Math.round(minutes / DAY_MINUTES), 'day']
          : minutes < 2 * YEAR_MINUTES
            ? [Math.round(minutes / MONTH_MINUTES), 'month']
            : [Math.round(minutes / YEAR_MINUTES), 'year'];
  return relative(tag, 'always').format(utc < now ? -count : count, unit);
}
