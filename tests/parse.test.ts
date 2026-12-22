import { describe, expect, it } from 'vitest';
import { parseWrittenTime, type WrittenTime } from '../src/core/parse';
import { zoneByLabel } from '../src/core/zones';

function read(text: string): WrittenTime {
  const result = parseWrittenTime(text);
  if (!result.ok) throw new Error(`${text}: ${result.error}`);
  return result.value;
}

/** "2026-12-15 10:00 PST" style summary of what was read: date (or -), time, label. */
function summary(text: string): string {
  const { date, time, zone } = read(text);
  const pad = (n: number) => String(n).padStart(2, '0');
  const day = date ? `${date.year ?? '????'}-${pad(date.month)}-${pad(date.day)}` : '-';
  return `${day} ${pad(time.hour)}:${pad(time.minute)}${time.second ? `:${pad(time.second)}` : ''} ${zone.label}`;
}

describe('times as articles write them', () => {
  it.each([
    ['Dec 15, 10:00 AM PST', '????-12-15 10:00 PST'],
    ['Dec 15, 2026 10:00 AM PST', '2026-12-15 10:00 PST'],
    ['December 15, 2026 at 10:00 a.m. PT', '2026-12-15 10:00 PT'],
    ['Tuesday, Dec. 15 at 10 a.m. PT / 1 p.m. ET', '????-12-15 10:00 PT'],
    ['The keynote starts on June 8th, 2026 at 10am PDT.', '2026-06-08 10:00 PDT'],
    ['15 December 2026, 18:00 GMT', '2026-12-15 18:00 GMT'],
    ['15th of December at 6pm GMT', '????-12-15 18:00 GMT'],
    ['Sept. 9 at 1 p.m. ET', '????-09-09 13:00 ET'],
    ['3 PM ET', '- 15:00 ET'],
    ['3pm est', '- 15:00 EST'],
    ['12 AM PST', '- 00:00 PST'],
    ['12:30 PM EST', '- 12:30 EST'],
    ['noon ET', '- 12:00 ET'],
    ['midnight PT on Dec 15', '????-12-15 00:00 PT'],
    ['22:00 CET', '- 22:00 CET'],
    ['9:30 PM (CEST)', '- 21:30 CEST'],
    ['18:00:30 UTC', '- 18:00:30 UTC'],
    ['2026-12-15 18:00 UTC', '2026-12-15 18:00 UTC'],
    ['2026/12/15 09:00 JST', '2026-12-15 09:00 JST'],
    ['12/15/2026 10:00 AM PST', '2026-12-15 10:00 PST'],
    ['15/12/2026 10:00 GMT', '2026-12-15 10:00 GMT'],
    ['15.12.2026 um 20:00 CET', '2026-12-15 20:00 CET'],
    ['Live at 8 p.m. Eastern on Thursday', '- 20:00 ET'],
    ['10 a.m. Pacific Time', '- 10:00 PT'],
    ['10:00 Central European Time', '- 10:00 CET'],
    ['7 PM Eastern Standard Time, January 5', '????-01-05 19:00 EST'],
    ['8 PM Australian Eastern Standard Time', '- 20:00 AEST'],
    ['8 PM Australian Eastern Time', '- 20:00 AET'],
    ['8 PM Australian Central Daylight Time', '- 20:00 ACDT'],
    ['8 PM Central European Standard Time', '- 20:00 CET'],
    ['8 PM Eastern European Standard Time', '- 20:00 EET'],
    ['8 PM Central Africa Time', '- 20:00 CAT'],
    ['8 PM Eastern Indonesia Time', '- 20:00 WIT'],
  ])('%s → %s', (text, expected) => {
    expect(summary(text)).toBe(expected);
  });

  it('reads typographic dashes, narrow spaces and full-width digits', () => {
    expect(summary('Dec 15, 10:00 AM PST')).toBe('????-12-15 10:00 PST');
    expect(summary('１８：００ UTC')).toBe('- 18:00 UTC');
    expect(summary('18:00 UTC−8')).toBe('- 18:00 UTC−8');
  });
});

describe('offsets', () => {
  it.each([
    ['18:00 UTC+9', '- 18:00 UTC+9', 540],
    ['18:00 UTC +9', '- 18:00 UTC+9', 540],
    ['6 PM GMT-5', '- 18:00 UTC−5', -300],
    ['10:00 UTC+05:30', '- 10:00 UTC+5:30', 330],
    ['10:00 GMT+0530', '- 10:00 UTC+5:30', 330],
    ['UTC-8, Dec 15 at 10:00', '????-12-15 10:00 UTC−8', -480],
    ['10:00 +0900', '- 10:00 UTC+9', 540],
    ['10:00 (-08:00)', '- 10:00 UTC−8', -480],
    ['18:00Z', '- 18:00 UTC', 0],
  ])('%s → %s', (text, expected, offset) => {
    expect(summary(text)).toBe(expected);
    expect(read(text).zone.offset).toBe(offset);
    expect(read(text).zone.iana).toBeUndefined();
  });

  it.each([
    ['10 AM PT / 3 AM UTC+9', '- 10:00 PT'],
    ['Dec 15, 10 AM PST (Dec 16, 3 AM UTC+9)', '????-12-15 10:00 PST'],
    ['10 AM Pacific, 7 PM GMT+1', '- 10:00 PT'],
    ['10 AM UTC-8 / 3 AM UTC+9', '- 10:00 UTC−8'],
    ['10 a.m. BST (UTC+1)', '- 10:00 UTC+1'],
    ['10 AM - 11 AM UTC+9', '- 10:00 UTC+9'],
    ['ET listings: 10:00 to 11:00 UTC+9', '- 10:00 UTC+9'],
  ])('belong to the time they are written with: %s → %s', (text, expected) => {
    expect(summary(text)).toBe(expected);
  });

  it('reads ISO 8601 in one piece', () => {
    expect(summary('2026-12-15T18:00:00Z')).toBe('2026-12-15 18:00 UTC');
    expect(summary('2026-12-15T10:00:00-08:00')).toBe('2026-12-15 10:00 UTC−8');
    expect(summary('2026-12-15T10:00:00.123+0900')).toBe('2026-12-15 10:00 UTC+9');
    expect(summary('starts 2026-06-08 19:30+02:00')).toBe('2026-06-08 19:30 UTC+2');
  });

  it("doesn't take an offset no place uses", () => {
    expect(parseWrittenTime('18:00 UTC+15')).toMatchObject({ ok: false, error: 'no-zone' });
  });
});

describe('ranges', () => {
  it.each([
    ['10-11 AM PT', '- 10:00 PT'],
    ['10 – 11 a.m. PT', '- 10:00 PT'],
    ['11-1 PM ET', '- 11:00 ET'],
    ['9-5 pm ET', '- 09:00 ET'],
    ['12-2 PM ET', '- 12:00 ET'],
    ['9:30 to 11 PM CET', '- 21:30 CET'],
    ['11 AM - 1 PM ET', '- 11:00 ET'],
    ['18:00-19:00 UTC', '- 18:00 UTC'],
    ['18:00 - 19:00 UTC', '- 18:00 UTC'],
  ])('%s starts at %s', (text, expected) => {
    expect(summary(text)).toBe(expected);
  });
});

describe('labels', () => {
  it('takes the label next to the time over one further away', () => {
    expect(read('10 AM PT (1 PM ET)').zone.label).toBe('PT');
    expect(read('ET viewers: the stream starts at 10 AM PT').zone.label).toBe('PT');
  });

  it('takes the nearest capital label when none follows the time', () => {
    expect(read('10:00 on Dec 15 (PST)').zone.label).toBe('PST');
    expect(read('PST: 10:00').zone.label).toBe('PST');
  });

  it('reads small letters only after am or pm', () => {
    expect(read('10am pst').zone.label).toBe('PST');
    expect(parseWrittenTime('Der Start um 10:00 ist morgen')).toMatchObject({ ok: false, error: 'no-zone' });
    expect(parseWrittenTime("L'heure de 10:00 est fixée")).toMatchObject({ ok: false, error: 'no-zone' });
  });

  it('tells a name written out in full from a label', () => {
    expect(read('7 PM Eastern Standard Time, January 5').named).toBe(true);
    expect(read('Live at 8 p.m. Eastern on Thursday').named).toBe(true);
    expect(read('3 PM EST').named).toBeUndefined();
    expect(read('18:00 UTC+9').named).toBeUndefined();
  });

  it('knows which labels pin an offset and which follow the season', () => {
    expect(read('10 AM PST').zone).toEqual({ label: 'PST', iana: 'America/Los_Angeles', offset: -480 });
    expect(read('10 AM PT').zone).toEqual({ label: 'PT', iana: 'America/Los_Angeles' });
    expect(read('10:00 GMT').zone).toEqual({ label: 'GMT', offset: 0 });
  });
});

describe('what it cannot read', () => {
  it.each([[''], ['hello'], ['PST'], ['Dec 15 PST'], ['25:00 UTC'], ['10:75 UTC'], ['13 PM ET']])('%j has no time', (text) => {
    expect(parseWrittenTime(text)).toMatchObject({ ok: false, error: 'no-time' });
  });

  it('gives the date and zone it found when the time is missing', () => {
    expect(parseWrittenTime('hello')).toEqual({ ok: false, error: 'no-time' });
    expect(parseWrittenTime('PST')).toEqual({ ok: false, error: 'no-time', zone: zoneByLabel('PST') });
    expect(parseWrittenTime('Dec 15 PST')).toEqual({
      ok: false,
      error: 'no-time',
      date: { year: undefined, month: 12, day: 15 },
      zone: zoneByLabel('PST'),
    });
    expect(parseWrittenTime('All times in UTC+9')).toMatchObject({ zone: { offset: 540 } });
    expect(parseWrittenTime('Times are Central Standard Time')).toMatchObject({ zone: { iana: 'America/Chicago' }, named: true });
    // Small letters are words here: "est" in French, "ist" in German.
    expect(parseWrittenTime("c'est la vie")).toEqual({ ok: false, error: 'no-time' });
  });

  it.each([['10:00'], ['Dec 15, 10:00 AM'], ['3 pm tomorrow'], ['10:00 XYZ']])('%j has no zone', (text) => {
    expect(parseWrittenTime(text)).toMatchObject({ ok: false, error: 'no-zone' });
  });

  it('gives the time and date it found when the zone is missing', () => {
    expect(parseWrittenTime('Dec 15, 10:00 AM')).toEqual({
      ok: false,
      error: 'no-zone',
      time: { hour: 10, minute: 0, second: 0 },
      date: { year: undefined, month: 12, day: 15 },
    });
    expect(parseWrittenTime('The stream starts at 18:30')).toEqual({ ok: false, error: 'no-zone', time: { hour: 18, minute: 30, second: 0 } });
  });

  it('skips a date that does not exist', () => {
    expect(read('Feb 30, 10:00 AM PST').date).toBeUndefined();
    expect(read('2026-02-29 10:00 UTC').date).toBeUndefined();
    expect(read('Feb 29, 10:00 AM PST').date).toEqual({ year: undefined, month: 2, day: 29 });
  });

  it("doesn't read 24/7 as a date", () => {
    expect(read('Our 24/7 stream starts at 10 AM PT').date).toBeUndefined();
  });
});
