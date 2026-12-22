import { isCjk, toEnglishForm } from './languages';
import { findZoneNames } from './zone-names';
import { offsetZone, zoneByLabel, zoneByLongName, zoneByRegionWord, type Zone } from './zones';

export interface ClockTime {
  readonly hour: number;
  readonly minute: number;
  readonly second: number;
}

export interface CalendarDate {
  /** Absent when the text names only a month and a day. */
  readonly year?: number;
  readonly month: number;
  readonly day: number;
}

/** A time as written somewhere else in the world: what the text says, before any conversion. */
export interface WrittenTime {
  readonly time: ClockTime;
  /** Absent when the text has no date. */
  readonly date?: CalendarDate;
  readonly zone: Zone;
  /** The zone was written out in full ("Central Standard Time"), so the label's other meanings don't apply. */
  readonly named?: true;
}

export type ParseError = 'no-time' | 'no-zone';

/** The parts of a written time a text gave, when it didn't give them all. */
export interface PartialTime {
  readonly time?: ClockTime;
  readonly date?: CalendarDate;
  readonly zone?: Zone;
  readonly named?: true;
}

/**
 * What was read, or why nothing could be. A text that lacks the time or the zone still gives the other parts it has,
 * for the reader to add what is missing.
 */
export type ParseResult =
  | { readonly ok: true; readonly value: WrittenTime }
  | ({ readonly ok: false; readonly error: 'no-time' } & Omit<PartialTime, 'time'>)
  | ({ readonly ok: false; readonly error: 'no-zone'; readonly time: ClockTime } & Pick<PartialTime, 'date'>);

interface Found<T> {
  readonly value: T;
  readonly start: number;
  readonly end: number;
}

interface FoundTime extends Found<ClockTime> {
  /** Written with am or pm. */
  readonly meridiem: boolean;
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH =
  '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';

/** 2026-12-15 18:00:00Z, 2026-12-15 10:00-08:00 (the T between date and time is a space by now). */
const ISO = /\b(\d{4})-(\d{2})-(\d{2})\s(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?\s?(?:(Z)|([+-])(\d{2}):?(\d{2}))(?![\w:])/;
/** UTC+9, GMT-5, UTC+05:30, UTC +0530. */
const OFFSET = /\b(?:UTC|GMT)\s?([+-])\s?(\d{1,2})(?::?(\d{2}))?\b/i;
const TIME_12 = /\b(\d{1,2})(?::(\d{2})(?::(\d{2}))?)?\s?([ap])m\b/i;
/** 10-11 am, 9:30 to 11 pm: the start of the range, which takes its am or pm from the end. */
const RANGE_12 = /\b(\d{1,2})(?::(\d{2}))?\s?(?:-|to)\s?(\d{1,2})(?::\d{2})?\s?([ap])m\b/i;
/** 18:00, 18:00:30, and 18:00Z with the Z left for the label. */
const TIME_24 = /\b(\d{1,2}):(\d{2})(?::(\d{2}))?(?=Z\b|\b)/;
const TIME_WORD = /\b(noon|midnight)\b/i;
/** Right after a time: " PST", " (ET)", "Z". */
const LABEL_AFTER = /^\s?\(?([A-Za-z]{1,5})\b/;
/** After a time and a space: " +0900", " -08:00", " (+09:00)". Without the space it could be a range, 18:00-19:00. */
const OFFSET_AFTER = /^\s\(?([+-])(\d{2}):?(\d{2})\b/;
/** Right before a time: "TSI 20:00", "PT 12월 15일 오전 10시" (the date is "Dec 15," by now). */
const LABEL_BEFORE = /\b([A-Z]{2,5})\s(?:[A-Z][a-z]{2} \d{1,2}(?:, \d{4})?, )?$/;
const LABEL_OF_NEXT = /^\s?\([A-Za-z]{1,5}\s?[^\s)/,]/;
const REGION_AFTER = /^\s?(pacific|mountain|central|eastern)\b(?!\s(?:europe|africa|indonesia|australia))/i;
const LABEL_ANYWHERE = /\b[A-Z]{2,5}\b/g;

const DATE_ISO = /\b(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\b/;
const DATE_MONTH_DAY = new RegExp(`\\b${MONTH}\\.?\\s?(\\d{1,2})(?:st|nd|rd|th)?\\b(?:,?\\s(\\d{4})\\b)?`, 'i');
const DATE_DAY_MONTH = new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s(?:of\\s)?${MONTH}\\b\\.?(?:,?\\s(\\d{4})\\b)?`, 'i');
/** 12/15/2026 and 12-15-2026, month first unless the first number can't be a month (languages.ts has read the ones written day first). Without a year, "24/7" would be a date. */
const DATE_SLASH = /\b(\d{1,2})(?:\/(\d{1,2})\/(\d{4}|\d{2})|-(\d{1,2})-(\d{4}))\b/;
/** 15.12.2026, day first. */
const DATE_DOTS = /\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/;

function normalize(text: string): string {
  return text
    .normalize('NFKC')
    .replace(/[‒–—−]/g, '-')
    .replace(/\b([ap])\.\s?m\b\.?/gi, '$1m')
    .replace(/(\d)T(\d)/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Spaces over a span, so what was found there isn't read again and the positions of the rest stay. */
function blank(text: string, start: number, end: number): string {
  return text.slice(0, start) + ' '.repeat(end - start) + text.slice(end);
}

function clock(hour: number, minute: number, second: number): ClockTime | undefined {
  return hour <= 23 && minute <= 59 && second <= 59 ? { hour, minute, second } : undefined;
}

function findTime(text: string): FoundTime | undefined {
  const found: FoundTime[] = [];
  const add = (match: RegExpExecArray, value: ClockTime | undefined, meridiem: boolean) => {
    if (value) found.push({ value, meridiem, start: match.index, end: match.index + match[0].length });
  };
  const hour12 = (hour: number, pm: boolean) => (hour % 12) + (pm ? 12 : 0);

  const m12 = TIME_12.exec(text);
  if (m12) {
    const hour = Number(m12[1]);
    const pm = m12[4].toLowerCase() === 'p';
    if (hour >= 1 && hour <= 12) add(m12, clock(hour12(hour, pm), Number(m12[2] ?? 0), Number(m12[3] ?? 0)), true);
  }
  const range = RANGE_12.exec(text);
  if (range) {
    const [start, end] = [Number(range[1]), Number(range[3])];
    if (start >= 1 && start <= 12 && end >= 1 && end <= 12) {
      // "10-11 am" starts at 10 am; "11-1 pm" and "9-5 pm" start before noon.
      const endPm = range[4].toLowerCase() === 'p';
      const pm = start % 12 > end % 12 ? !endPm : endPm;
      add(range, clock(hour12(start, pm), Number(range[2] ?? 0), 0), true);
    }
  }
  const m24 = TIME_24.exec(text);
  if (m24) add(m24, clock(Number(m24[1]), Number(m24[2]), Number(m24[3] ?? 0)), false);
  const word = TIME_WORD.exec(text);
  if (word) add(word, { hour: word[1].toLowerCase() === 'noon' ? 12 : 0, minute: 0, second: 0 }, false);

  // The first one in the text; "10:00 AM" starts where "10:00" does, and the longer reading wins.
  return found.sort((a, b) => a.start - b.start || b.end - a.end)[0];
}

/**
 * The zone named in a language other than English that belongs to the time. Korean, Japanese, Chinese and Hindi name it
 * before the time ("한국시간 26일 오전 3시(미 동부시간 25일 오후 1시)"); elsewhere the nearer one, before or after.
 */
function findNamedZone(text: string, time: FoundTime): Zone | undefined {
  const names = findZoneNames(text);
  const before = names.filter((name) => name.end <= time.start).pop();
  const after = names.find((name) => name.start >= time.end);
  if (!before || !after) return (before ?? after)?.zone;
  if (isCjk(text) || /\p{Script=Devanagari}/u.test(text)) return before.zone;
  return time.start - before.end < after.start - time.end ? before.zone : after.zone;
}

function findZone(text: string, time: FoundTime): { zone: Zone; named?: true } | undefined {
  const after = text.slice(time.end);
  const offset = OFFSET_AFTER.exec(after);
  if (offset) {
    const zone = offsetZone(offset[1] as '+' | '-', Number(offset[2]), Number(offset[3]));
    if (zone) return { zone };
  }
  // Small letters count only after am or pm ("10am pst"): after a 24-hour time, "ist" and "est" are German and French words.
  const label = LABEL_AFTER.exec(after);
  const adjacent = label && (time.meridiem || label[1] === label[1].toUpperCase()) ? zoneByLabel(label[1]) : undefined;
  // "미 동부시간 오후 1시(KST 오전 3시)": in brackets with more after it, the label is of the next time.
  const next = adjacent && isCjk(text) && LABEL_OF_NEXT.test(after);
  if (adjacent && !next) return { zone: adjacent };
  const long = zoneByLongName(text);
  if (long) return { zone: long, named: true };
  const before = LABEL_BEFORE.exec(text.slice(0, time.start));
  const leading = before && zoneByLabel(before[1]);
  if (leading) return { zone: leading };
  const named = findNamedZone(text, time);
  if (named) return { zone: named, named: true };
  const region = REGION_AFTER.exec(after);
  const regional = region && zoneByRegionWord(region[1]);
  if (regional) return { zone: regional, named: true };

  // Elsewhere in the text only capitals count ("est" is a French word, "PT" a label): the one nearest the time.
  let best: { zone: Zone; distance: number } | undefined;
  for (const match of text.matchAll(LABEL_ANYWHERE)) {
    const zone = zoneByLabel(match[0]);
    if (!zone) continue;
    const start = match.index ?? 0;
    const distance = start >= time.end ? start - time.end : time.start - (start + match[0].length);
    if (!best || distance < best.distance) best = { zone, distance };
  }
  return best && { zone: best.zone };
}

/** A zone in a text without a time, which has nothing to be near: written out in full, or the first label in capitals. */
function findZoneAlone(text: string): { zone: Zone; named?: true } | undefined {
  const long = zoneByLongName(text) ?? findZoneNames(text)[0]?.zone;
  if (long) return { zone: long, named: true };
  for (const match of text.matchAll(LABEL_ANYWHERE)) {
    const zone = zoneByLabel(match[0]);
    if (zone) return { zone };
  }
  return undefined;
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** Whether the date exists. Without a year, 29 February counts: some year has it. */
export function isRealDate({ year, month, day }: CalendarDate): boolean {
  return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year ?? 2024, month);
}

function realYear(text: string | undefined): number | undefined {
  const year = Number(text);
  return text && year >= 1900 && year <= 2200 ? year : undefined;
}

function monthNumber(name: string): number {
  return MONTHS.indexOf(name.slice(0, 3).toLowerCase()) + 1;
}

function findDate(text: string): CalendarDate | undefined {
  const candidates: CalendarDate[] = [];
  const iso = DATE_ISO.exec(text);
  if (iso) candidates.push({ year: Number(iso[1]), month: Number(iso[2]), day: Number(iso[3]) });
  const monthDay = DATE_MONTH_DAY.exec(text);
  if (monthDay) candidates.push({ year: realYear(monthDay[3]), month: monthNumber(monthDay[1]), day: Number(monthDay[2]) });
  const dayMonth = DATE_DAY_MONTH.exec(text);
  if (dayMonth) candidates.push({ year: realYear(dayMonth[3]), month: monthNumber(dayMonth[2]), day: Number(dayMonth[1]) });
  const slash = DATE_SLASH.exec(text);
  if (slash) {
    const [a, b] = [Number(slash[1]), Number(slash[2] ?? slash[4])];
    const year = Number(slash[3] ?? slash[5]) + (slash[3]?.length === 2 ? 2000 : 0);
    candidates.push(a > 12 ? { year, month: b, day: a } : { year, month: a, day: b });
  }
  const dots = DATE_DOTS.exec(text);
  if (dots) candidates.push({ year: Number(dots[3]), month: Number(dots[2]), day: Number(dots[1]) });
  return candidates.find(isRealDate);
}

/**
 * Reads a time written for another part of the world, as an announcement or an article gives it:
 * "Dec 15, 10:00 AM PST", "Tuesday, Dec. 15 at 10 a.m. PT", "3 PM ET", "18:00 UTC+9", "2026-12-15T18:00:00Z". In the
 * other languages of the tool too (languages.ts): "12월 15일 오전 10:00 PT", "15 décembre à 16h59, heure de Paris".
 *
 * `language` is the reader's ("de", "pt-BR"). It decides only what 05/12/2026 is when the text doesn't tell: 5 December
 * where the day comes first, May 12 without a language and in an American text (am or pm, or a US zone).
 */
export function parseWrittenTime(input: string, language?: string): ParseResult {
  let text = toEnglishForm(normalize(input), language);

  const iso = ISO.exec(text);
  if (iso) {
    const date: CalendarDate = { year: Number(iso[1]), month: Number(iso[2]), day: Number(iso[3]) };
    const time = clock(Number(iso[4]), Number(iso[5]), Number(iso[6] ?? 0));
    const zone = iso[7] ? zoneByLabel('UTC') : offsetZone(iso[8] as '+' | '-', Number(iso[9]), Number(iso[10]));
    if (time && zone && isRealDate(date)) return { ok: true, value: { time, date, zone } };
  }

  let found: { zone: Zone; named?: true } | undefined;
  const offset = OFFSET.exec(text);
  if (offset) {
    const zone = offsetZone(offset[1] as '+' | '-', Number(offset[2]), Number(offset[3] ?? 0));
    if (zone) found = { zone };
    // Blanked even when no place uses such an offset, or "UTC+15" would be read as UTC.
    text = blank(text, offset.index, offset.index + offset[0].length);
  }

  const time = findTime(text);
  if (!time) {
    found ??= findZoneAlone(text);
    const date = findDate(text);
    return { ok: false, error: 'no-time', ...(date ? { date } : {}), ...found };
  }
  // "10 AM PT / 3 AM UTC+9": the offset is of the second time when the first has a zone of its own before that one.
  if (offset && time.end <= offset.index) {
    const next = findTime(text.slice(time.end, offset.index));
    const own = next && findZone(text.slice(time.start, time.end + next.start), { ...time, start: 0, end: time.end - time.start });
    if (own) found = own;
  }
  found ??= findZone(text, time);
  const date = findDate(blank(text, time.start, time.end));
  if (!found) return { ok: false, error: 'no-zone', time: time.value, ...(date ? { date } : {}) };
  return { ok: true, value: { time: time.value, ...(date ? { date } : {}), ...found } };
}
