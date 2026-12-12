import { describe, expect, it } from 'vitest';
import { zoneByLabel } from '../src/core/zones';
import { formatWritten, zoneShort } from '../src/ui/clock';
import { RECENT_LIMIT, addRecent, readRecent, sameItem, type RecentItem } from '../src/ui/recent';

const pst = zoneByLabel('PST')!;
const ten = { hour: 10, minute: 0, second: 0 };
const dec15 = { year: 2026, month: 12, day: 15 };
const item = (hour: number, extra: Partial<RecentItem> = {}): RecentItem => ({ time: { hour, minute: 0, second: 0 }, zone: pst, ...extra });

describe('addRecent', () => {
  it('puts the newest first and keeps no more than the limit', () => {
    let list: RecentItem[] = [];
    for (let hour = 0; hour < RECENT_LIMIT + 3; hour++) list = addRecent(list, item(hour));
    expect(list).toHaveLength(RECENT_LIMIT);
    expect(list[0]!.time.hour).toBe(RECENT_LIMIT + 2);
  });

  it('moves the same written time to the top instead of keeping it twice', () => {
    const list = addRecent(addRecent(addRecent([], item(9)), item(10)), item(9));
    expect(list.map((i) => i.time.hour)).toEqual([9, 10]);
  });

  it('counts a zone by how it is worked out, not by what it was called', () => {
    const picked = { label: 'America/Los_Angeles', iana: 'America/Los_Angeles' };
    expect(sameItem(item(10), item(10, { zone: picked }))).toBe(true);
    expect(sameItem(item(10), item(10, { zone: { label: 'PST', offset: -480 } }))).toBe(false);
    expect(sameItem(item(10), item(10, { date: dec15 }))).toBe(false);
    expect(sameItem(item(10, { date: dec15 }), item(10, { date: { month: 12, day: 15 } }))).toBe(false);
  });
});

describe('readRecent', () => {
  it('reads back what it wrote', () => {
    const list = [
      item(10, { date: dec15, read: pst }),
      item(11, { date: { month: 2, day: 29 } }),
      { time: ten, zone: { label: 'UTC+9', offset: 540 } },
      { time: ten, zone: zoneByLabel('CST')!, named: true as const },
    ];
    expect(readRecent(JSON.parse(JSON.stringify(list)))).toEqual(list);
  });

  it('drops what makes no sense, and keeps the rest', () => {
    const good = item(10);
    const stored = [
      null,
      'x',
      { time: ten },
      { zone: pst },
      { time: { hour: 24, minute: 0, second: 0 }, zone: pst },
      { time: ten, zone: { label: 'X', iana: 'Nowhere/Land' } },
      { time: ten, zone: { label: 'X', offset: 900 } },
      { time: ten, zone: { label: 'X' } },
      { time: ten, zone: pst, date: { month: 2, day: 30 } },
      { time: ten, zone: pst, date: 'tomorrow' },
      good,
      good,
    ];
    expect(readRecent(JSON.parse(JSON.stringify(stored)))).toEqual([good]);
    expect(readRecent(undefined)).toEqual([]);
    expect(readRecent({ length: 1 })).toEqual([]);
  });

  it('keeps no more than the limit', () => {
    const stored = Array.from({ length: 20 }, (_, hour) => item(hour % 24));
    expect(readRecent(stored)).toHaveLength(RECENT_LIMIT);
  });
});

describe('how a recent item reads', () => {
  it('writes the date and time as written, the date only when there is one', () => {
    expect(formatWritten('en', ten, dec15, false)).toBe('Dec 15, 10:00 AM');
    expect(formatWritten('en', ten, dec15, true)).toContain('2026');
    expect(formatWritten('en', ten, undefined, false)).toBe('10:00 AM');
    expect(formatWritten('en', ten, { month: 2, day: 29 }, false)).toBe('Feb 29, 10:00 AM');
    expect(formatWritten('ar', ten, dec15, false)).not.toMatch(/[٠-٩]/);
  });

  it('names the zone in a few letters', () => {
    expect(zoneShort(pst)).toBe('PST');
    expect(zoneShort({ label: 'CST', iana: 'Asia/Shanghai', offset: 480 })).toBe('CST (Shanghai)');
    expect(zoneShort({ label: 'America/New_York', iana: 'America/New_York' })).toBe('New York');
    expect(zoneShort({ label: 'PST', offset: -480 })).toBe('UTC−8');
    expect(zoneShort({ label: 'UTC+9', offset: 540 })).toBe('UTC+9');
    expect(zoneShort({ label: 'GMT', offset: 0 })).toBe('GMT');
  });
});
