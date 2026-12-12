import { isRealDate, type CalendarDate, type WrittenTime } from './parse';
import { otherMeanings, type Zone } from './zones';

/** A date and time on a clock somewhere: no zone, no instant. */
export interface WallTime {
  readonly year: number;
  readonly month: number;
  readonly day: number;
  readonly hour: number;
  readonly minute: number;
  readonly second: number;
}

/** A place to read a clock: an IANA zone, or minutes east of UTC. */
export type Place = string | number;

const MINUTE = 60_000;
const DAY = 86_400_000;

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatter(iana: string): Intl.DateTimeFormat {
  let found = formatters.get(iana);
  if (!found) {
    found = new Intl.DateTimeFormat('en-US', {
      timeZone: iana,
      calendar: 'gregory',
      numberingSystem: 'latn',
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
    formatters.set(iana, found);
  }
  return found;
}

/** Whether this browser knows the IANA zone. */
export function isKnownZone(iana: string): boolean {
  try {
    formatter(iana);
    return true;
  } catch {
    return false;
  }
}

/** What the clocks at a place show at an instant (milliseconds since the epoch). */
export function wallAt(place: Place, utc: number): WallTime {
  if (typeof place === 'number') {
    const shifted = new Date(utc + place * MINUTE);
    return {
      year: shifted.getUTCFullYear(),
      month: shifted.getUTCMonth() + 1,
      day: shifted.getUTCDate(),
      hour: shifted.getUTCHours(),
      minute: shifted.getUTCMinutes(),
      second: shifted.getUTCSeconds(),
    };
  }
  const parts: Record<string, number> = {};
  for (const part of formatter(place).formatToParts(utc)) {
    if (part.type !== 'literal') parts[part.type] = Number(part.value);
  }
  return { year: parts.year, month: parts.month, day: parts.day, hour: parts.hour, minute: parts.minute, second: parts.second };
}

function asUtc(wall: WallTime): number {
  return Date.UTC(wall.year, wall.month - 1, wall.day, wall.hour, wall.minute, wall.second);
}

/** Minutes east of UTC in effect in an IANA zone at an instant. */
export function offsetAt(iana: string, utc: number): number {
  const whole = Math.floor(utc / 1000) * 1000;
  return Math.round((asUtc(wallAt(iana, whole)) - whole) / MINUTE);
}

/**
 * Whether a zone is on summer time at an instant: it keeps two offsets in the year, is back on its January one the next
 * January, and is on the later of the two. A zone that moved its clocks for good (Almaty in 2024) has no summer time.
 */
export function isDaylightSaving(place: Place, utc: number): boolean {
  if (typeof place === 'number') return false;
  const year = new Date(utc).getUTCFullYear();
  const january = offsetAt(place, Date.UTC(year, 0, 1));
  const july = offsetAt(place, Date.UTC(year, 6, 1));
  if (january === july || offsetAt(place, Date.UTC(year + 1, 0, 1)) !== january) return false;
  return offsetAt(place, utc) > Math.min(january, july);
}

/** Calendar days from one wall date to another: 1 when `to` is the next day. */
export function daysBetween(from: WallTime, to: WallTime): number {
  return Math.round((Date.UTC(to.year, to.month - 1, to.day) - Date.UTC(from.year, from.month - 1, from.day)) / DAY);
}

export interface Conversion {
  /** The instant the text means, in milliseconds since the epoch. */
  readonly utc: number;
  /** Minutes east of UTC in effect at the source at that instant. */
  readonly sourceOffset: number;
  /**
   * Set when the label pins an offset that isn't in effect there on that date ("PST" in July): the local time of the
   * place was used instead, and this is the instant the label would mean taken literally.
   */
  readonly literalUtc?: number;
  /** The text had no date, so today's date at the source was used. */
  readonly assumedDate: boolean;
}

function instant(wall: WallTime, zone: Zone): Pick<Conversion, 'utc' | 'sourceOffset' | 'literalUtc'> {
  const local = asUtc(wall);
  if (!zone.iana) {
    const sourceOffset = zone.offset ?? 0;
    return { utc: local - sourceOffset * MINUTE, sourceOffset };
  }
  let literalUtc: number | undefined;
  if (zone.offset !== undefined) {
    literalUtc = local - zone.offset * MINUTE;
    if (offsetAt(zone.iana, literalUtc) === zone.offset) return { utc: literalUtc, sourceOffset: zone.offset };
  }
  // The local time of the place on that date. The second pass corrects a first guess made across a clock change.
  let utc = local - offsetAt(zone.iana, local) * MINUTE;
  utc = local - offsetAt(zone.iana, utc) * MINUTE;
  return { utc, sourceOffset: offsetAt(zone.iana, utc), ...(literalUtc === undefined ? {} : { literalUtc }) };
}

/**
 * The instant a written time means. `now` (milliseconds since the epoch) fills in what the text leaves out: with no
 * date, today's date at the source; with no year, the year that puts the date nearest to now.
 */
export function convert(written: WrittenTime, now: number): Conversion {
  const { time, zone } = written;
  const place: Place = zone.iana ?? zone.offset ?? 0;
  const today = wallAt(place, now);
  const at = (date: Required<CalendarDate>) => instant({ ...date, ...time }, zone);

  if (!written.date) return { ...at({ year: today.year, month: today.month, day: today.day }), assumedDate: true };
  const { year, month, day } = written.date;
  if (year !== undefined) return { ...at({ year, month, day }), assumedDate: false };

  // 29 February may be years away, so the search reaches a leap year on either side.
  let best: ReturnType<typeof instant> | undefined;
  for (let candidate = today.year - 4; candidate <= today.year + 4; candidate++) {
    if (!isRealDate({ year: candidate, month, day })) continue;
    const found = at({ year: candidate, month, day });
    if (!best || Math.abs(found.utc - now) < Math.abs(best.utc - now)) best = found;
  }
  return { ...(best ?? at({ year: today.year, month, day })), assumedDate: false };
}

/** One way to read the zone of a written time. */
export interface Reading {
  /** The written time with the zone this reading takes. */
  readonly written: WrittenTime;
  /**
   * `usual`: the text as convert() reads it. `literal`: a label out of season taken at its word, as its offset alone
   * ("PST" in July as UTC−8). `other`: another place the label stands for ("CST" as China).
   */
  readonly kind: 'usual' | 'literal' | 'other';
}

/**
 * Every way to read the zone of a written time, the usual one first. Then a label out of season taken at its word,
 * then the other places the label stands for, unless the text wrote the name out in full.
 */
export function readings(written: WrittenTime, now: number): readonly Reading[] {
  const { zone } = written;
  const found: Reading[] = [{ written, kind: 'usual' }];
  if (zone.iana && zone.offset !== undefined && convert(written, now).literalUtc !== undefined) {
    found.push({ written: { ...written, zone: { label: zone.label, offset: zone.offset } }, kind: 'literal' });
  }
  if (!written.named) {
    for (const other of otherMeanings(zone.label)) found.push({ written: { ...written, zone: other }, kind: 'other' });
  }
  return found;
}
