import { isKnownZone } from '../core/convert';
import { isRealDate, type CalendarDate, type ClockTime } from '../core/parse';
import { sameZone, type Zone } from '../core/zones';

/**
 * A written time the reader converted lately, as the fields held it: one press fills them again. Without a date it
 * stays without one, so it means today there whenever it is used.
 */
export interface RecentItem {
  readonly date?: CalendarDate;
  readonly time: ClockTime;
  readonly zone: Zone;
  readonly named?: true;
  /** The zone as the text wrote it, when the fields hold one of its readings: the choices come back with the item. */
  readonly read?: Zone;
}

export const RECENT_LIMIT = 8;

function sameDate(a: CalendarDate | undefined, b: CalendarDate | undefined): boolean {
  if (!a || !b) return !a && !b;
  return a.year === b.year && a.month === b.month && a.day === b.day;
}

/** The same written time: worked out the same way, whatever it was called. */
export function sameItem(a: RecentItem, b: RecentItem): boolean {
  return (
    sameDate(a.date, b.date) &&
    a.time.hour === b.time.hour &&
    a.time.minute === b.time.minute &&
    a.time.second === b.time.second &&
    sameZone(a.zone, b.zone)
  );
}

/** The item first, without the same one further down, and no more than RECENT_LIMIT. */
export function addRecent(list: readonly RecentItem[], item: RecentItem): RecentItem[] {
  return [item, ...list.filter((other) => !sameItem(other, item))].slice(0, RECENT_LIMIT);
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;
const isInt = (value: unknown, min: number, max: number): value is number =>
  Number.isInteger(value) && (value as number) >= min && (value as number) <= max;

function readZone(value: unknown): Zone | undefined {
  if (!isObject(value) || typeof value.label !== 'string' || !value.label) return undefined;
  const { label, iana, offset } = value;
  if (iana !== undefined && (typeof iana !== 'string' || !isKnownZone(iana))) return undefined;
  if (offset !== undefined && !isInt(offset, -840, 840)) return undefined;
  if (iana === undefined && offset === undefined) return undefined;
  return { label, ...(iana !== undefined ? { iana } : {}), ...(offset !== undefined ? { offset } : {}) };
}

function readTime(value: unknown): ClockTime | undefined {
  if (!isObject(value)) return undefined;
  const { hour, minute, second } = value;
  if (!isInt(hour, 0, 23) || !isInt(minute, 0, 59) || !isInt(second ?? 0, 0, 59)) return undefined;
  return { hour, minute, second: (second as number | undefined) ?? 0 };
}

function readDate(value: unknown): CalendarDate | undefined {
  if (!isObject(value)) return undefined;
  const { year, month, day } = value;
  if (year !== undefined && year !== null && !isInt(year, 1, 9999)) return undefined;
  if (!isInt(month, 1, 12) || !isInt(day, 1, 31)) return undefined;
  const date: CalendarDate = { year: (year as number | null | undefined) ?? undefined, month, day };
  return isRealDate(date) ? date : undefined;
}

/** What localStorage held, kept only where it still makes sense: another version, or another hand, may have written it. */
export function readRecent(stored: unknown): RecentItem[] {
  if (!Array.isArray(stored)) return [];
  const items: RecentItem[] = [];
  for (const value of stored) {
    if (!isObject(value)) continue;
    const time = readTime(value.time);
    const zone = readZone(value.zone);
    if (!time || !zone) continue;
    const date = value.date === undefined ? undefined : readDate(value.date);
    if (value.date !== undefined && !date) continue;
    const read = value.read === undefined ? undefined : readZone(value.read);
    const item: RecentItem = {
      time,
      zone,
      ...(date ? { date } : {}),
      ...(value.named === true ? { named: true as const } : {}),
      ...(read ? { read } : {}),
    };
    if (!items.some((other) => sameItem(other, item))) items.push(item);
  }
  return items.slice(0, RECENT_LIMIT);
}
