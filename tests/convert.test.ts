import { describe, expect, it } from 'vitest';
import { convert, daysBetween, isDaylightSaving, isKnownZone, offsetAt, readings, wallAt, type Conversion } from '../src/core/convert';
import { parseWrittenTime } from '../src/core/parse';
import { ZONE_LABELS, labeledZones, offsetLabel, offsetZone, otherMeanings, zoneByLabel } from '../src/core/zones';

const at = (iso: string) => Date.parse(iso);
const iso = (utc: number) => new Date(utc).toISOString().replace(':00.000Z', 'Z');

function run(text: string, now: string): Conversion {
  const result = parseWrittenTime(text);
  if (!result.ok) throw new Error(`${text}: ${result.error}`);
  return convert(result.value, at(now));
}

describe('convert', () => {
  const now = '2026-12-12T00:00:00Z';

  it.each([
    ['Dec 15, 2026 10:00 AM PST', '2026-12-15T18:00Z', -480],
    ['Dec 15, 2026 1:00 PM EST', '2026-12-15T18:00Z', -300],
    ['Jun 8, 2026 10:00 AM PDT', '2026-06-08T17:00Z', -420],
    ['Jun 8, 2026 10:00 AM PT', '2026-06-08T17:00Z', -420],
    ['Dec 15, 2026 10:00 AM PT', '2026-12-15T18:00Z', -480],
    ['2026-12-15 18:00 UTC', '2026-12-15T18:00Z', 0],
    ['2026-12-16 03:00 KST', '2026-12-15T18:00Z', 540],
    ['2026-12-15 18:00 UTC+9', '2026-12-15T09:00Z', 540],
    ['2026-12-15T10:00:00-08:00', '2026-12-15T18:00Z', -480],
    ['15 Jul 2026 20:00 CEST', '2026-07-15T18:00Z', 120],
    ['15 Jan 2026 19:00 CET', '2026-01-15T18:00Z', 60],
    ['Jul 15, 2026 11:30 PM IST', '2026-07-15T18:00Z', 330],
  ])('%s is %s', (text, expected, offset) => {
    const result = run(text, now);
    expect(iso(result.utc)).toBe(expected);
    expect(result.sourceOffset).toBe(offset);
    expect(result.literalUtc).toBeUndefined();
    expect(result.assumedDate).toBe(false);
  });

  it('uses the local time of the place when the label is out of season, and keeps the literal reading', () => {
    // Pacific Time is PDT (UTC−7) in July: "10 AM PST" is taken as 10 AM in Los Angeles.
    const summer = run('Jul 10, 2026 10:00 AM PST', now);
    expect(iso(summer.utc)).toBe('2026-07-10T17:00Z');
    expect(summer.sourceOffset).toBe(-420);
    expect(iso(summer.literalUtc!)).toBe('2026-07-10T18:00Z');

    const winter = run('Jan 10, 2026 10:00 AM EDT', now);
    expect(iso(winter.utc)).toBe('2026-01-10T15:00Z');
    expect(winter.sourceOffset).toBe(-300);
    expect(iso(winter.literalUtc!)).toBe('2026-01-10T14:00Z');
  });

  it('takes the label at its word in the hour that happens twice', () => {
    // 1 November 2026, Los Angeles: 01:30 comes first as PDT, then again as PST.
    expect(iso(run('Nov 1, 2026 1:30 AM PDT', now).utc)).toBe('2026-11-01T08:30Z');
    expect(iso(run('Nov 1, 2026 1:30 AM PST', now).utc)).toBe('2026-11-01T09:30Z');
    expect(run('Nov 1, 2026 1:30 AM PST', now).literalUtc).toBeUndefined();
  });

  it("uses today's date at the source when the text has none", () => {
    // 00:00 UTC on 12 December is still 11 December in Los Angeles, and already the 12th in Seoul.
    const pacific = run('10:00 AM PT', now);
    expect(iso(pacific.utc)).toBe('2026-12-11T18:00Z');
    expect(pacific.assumedDate).toBe(true);
    expect(iso(run('10:00 KST', now).utc)).toBe('2026-12-12T01:00Z');
    expect(iso(run('10:00 UTC-8', now).utc)).toBe('2026-12-11T18:00Z');
  });

  it('picks the year nearest to now when the text has none', () => {
    expect(iso(run('Dec 15, 10:00 AM PST', '2026-12-12T00:00:00Z').utc)).toBe('2026-12-15T18:00Z');
    expect(iso(run('Dec 15, 10:00 AM PST', '2027-01-05T00:00:00Z').utc)).toBe('2026-12-15T18:00Z');
    expect(iso(run('Dec 15, 10:00 AM PST', '2026-07-01T00:00:00Z').utc)).toBe('2026-12-15T18:00Z');
    expect(iso(run('Jan 5, 10:00 AM PST', '2026-12-12T00:00:00Z').utc)).toBe('2027-01-05T18:00Z');
    expect(iso(run('Feb 29, 12:00 UTC', '2026-12-12T00:00:00Z').utc)).toBe('2028-02-29T12:00Z');
  });
});

describe('clocks', () => {
  it('reads the wall time of a zone and of an offset', () => {
    const utc = at('2026-12-15T18:00:00Z');
    expect(wallAt('Asia/Seoul', utc)).toEqual({ year: 2026, month: 12, day: 16, hour: 3, minute: 0, second: 0 });
    expect(wallAt('America/Los_Angeles', utc)).toEqual({ year: 2026, month: 12, day: 15, hour: 10, minute: 0, second: 0 });
    expect(wallAt(330, utc)).toEqual({ year: 2026, month: 12, day: 15, hour: 23, minute: 30, second: 0 });
    expect(wallAt('Asia/Seoul', at('2026-12-15T15:00:00Z')).hour).toBe(0);
  });

  it('knows the offset in effect', () => {
    expect(offsetAt('America/New_York', at('2026-01-15T12:00:00Z'))).toBe(-300);
    expect(offsetAt('America/New_York', at('2026-07-15T12:00:00Z'))).toBe(-240);
    expect(offsetAt('Asia/Kolkata', at('2026-07-15T12:00:00Z'))).toBe(330);
    expect(offsetAt('Asia/Seoul', at('2026-07-15T12:00:00.500Z'))).toBe(540);
  });

  it('counts calendar days between two wall dates', () => {
    const utc = at('2026-12-15T18:00:00Z');
    expect(daysBetween(wallAt('America/Los_Angeles', utc), wallAt('Asia/Seoul', utc))).toBe(1);
    expect(daysBetween(wallAt('Asia/Seoul', utc), wallAt('America/Los_Angeles', utc))).toBe(-1);
    expect(daysBetween(wallAt('Europe/London', utc), wallAt('Europe/Paris', utc))).toBe(0);
    expect(daysBetween(wallAt(0, at('2026-12-31T23:00:00Z')), wallAt(540, at('2026-12-31T23:00:00Z')))).toBe(1);
  });

  it('knows when a zone is on summer time', () => {
    expect(isDaylightSaving('Europe/London', at('2026-07-15T12:00:00Z'))).toBe(true);
    expect(isDaylightSaving('Europe/London', at('2026-12-15T12:00:00Z'))).toBe(false);
    expect(isDaylightSaving('America/Los_Angeles', at('2026-03-08T09:59:00Z'))).toBe(false);
    expect(isDaylightSaving('America/Los_Angeles', at('2026-03-08T10:00:00Z'))).toBe(true);
    // South of the equator, summer is at the turn of the year.
    expect(isDaylightSaving('Australia/Sydney', at('2026-12-31T23:00:00Z'))).toBe(true);
    expect(isDaylightSaving('Australia/Sydney', at('2026-07-15T12:00:00Z'))).toBe(false);
    expect(isDaylightSaving('Australia/Lord_Howe', at('2026-01-15T12:00:00Z'))).toBe(true);
    // No summer time, or clocks moved for good.
    expect(isDaylightSaving('Asia/Seoul', at('2026-07-15T12:00:00Z'))).toBe(false);
    expect(isDaylightSaving('America/Phoenix', at('2026-07-15T12:00:00Z'))).toBe(false);
    expect(isDaylightSaving('Asia/Almaty', at('2024-01-15T12:00:00Z'))).toBe(false);
    expect(isDaylightSaving(-480, at('2026-07-15T12:00:00Z'))).toBe(false);
  });

  it('tells a zone the browser knows from one it does not', () => {
    expect(isKnownZone('Asia/Seoul')).toBe(true);
    expect(isKnownZone('Mars/Olympus_Mons')).toBe(false);
  });
});

describe('labels', () => {
  const winter = at('2026-01-15T12:00:00Z');
  const summer = at('2026-07-15T12:00:00Z');

  it.each(ZONE_LABELS)('%s names a zone the runtime knows, and an offset that zone really uses', (label) => {
    const zone = zoneByLabel(label)!;
    if (!zone.iana) {
      expect(zone.offset).toBe(0);
      return;
    }
    expect(isKnownZone(zone.iana)).toBe(true);
    if (zone.offset !== undefined) {
      expect([offsetAt(zone.iana, winter), offsetAt(zone.iana, summer)]).toContain(zone.offset);
    }
  });

  it.each(ZONE_LABELS.flatMap((label) => otherMeanings(label).map((zone) => [label, zone.iana] as const)))(
    '%s as %s: a zone the runtime knows, and an offset it really uses',
    (label, iana) => {
      const zone = otherMeanings(label).find((other) => other.iana === iana)!;
      expect(isKnownZone(zone.iana!)).toBe(true);
      expect([offsetAt(zone.iana!, winter), offsetAt(zone.iana!, summer)]).toContain(zone.offset);
      expect(zone.iana).not.toBe(zoneByLabel(label)!.iana);
    },
  );

  it('knows the other meanings of a label in any letter case, and of no other label', () => {
    expect(otherMeanings('cst').map((zone) => zone.iana)).toEqual(['Asia/Shanghai', 'America/Havana']);
    expect(otherMeanings('PT')).toEqual([]);
    expect(otherMeanings('XYZ')).toEqual([]);
  });

  it('lists every place it knows a label for, once, with the labels written there', () => {
    const zones = labeledZones();
    const labels = (iana: string) => zones.find((zone) => zone.iana === iana)?.labels;
    expect(new Set(zones.map((zone) => zone.iana)).size).toBe(zones.length);
    expect(labels('America/Los_Angeles')).toEqual(['PST', 'PDT']);
    expect(labels('Europe/London')).toEqual(['GMT', 'BST']);
    expect(labels('Asia/Manila')).toEqual(['PHT', 'PST']);
    expect(labels('Asia/Shanghai')).toEqual(['CST']);
    for (const zone of zones) {
      expect(isKnownZone(zone.iana), zone.iana).toBe(true);
      expect(zone.labels.length, zone.iana).toBeGreaterThan(0);
    }
  });

  it('finds labels in any letter case', () => {
    expect(zoneByLabel('pst')).toBe(zoneByLabel('PST'));
    expect(zoneByLabel('XYZ')).toBeUndefined();
  });

  it('writes offsets the same way everywhere', () => {
    expect(offsetLabel(0)).toBe('UTC');
    expect(offsetLabel(540)).toBe('UTC+9');
    expect(offsetLabel(-480)).toBe('UTC−8');
    expect(offsetLabel(330)).toBe('UTC+5:30');
    expect(offsetLabel(-210)).toBe('UTC−3:30');
    expect(offsetZone('+', 14, 0)).toEqual({ label: 'UTC+14', offset: 840 });
    expect(offsetZone('+', 15, 0)).toBeUndefined();
    expect(offsetZone('-', 3, 60)).toBeUndefined();
  });
});

describe('readings', () => {
  const now = at('2026-12-12T00:00:00Z');

  /** "kind zone instant" for every reading, the zone as its IANA name or its offset. */
  function list(text: string): string[] {
    const result = parseWrittenTime(text);
    if (!result.ok) throw new Error(`${text}: ${result.error}`);
    return readings(result.value, now).map(({ kind, written }) => {
      const zone = written.zone.iana ?? offsetLabel(written.zone.offset ?? 0);
      return `${kind} ${zone} ${iso(convert(written, now).utc)}`;
    });
  }

  it('has only the usual reading for a label with one meaning', () => {
    expect(list('Dec 15, 2026 10:00 AM PT')).toEqual(['usual America/Los_Angeles 2026-12-15T18:00Z']);
    expect(list('Jul 10, 2026 10:00 AM PDT')).toEqual(['usual America/Los_Angeles 2026-07-10T17:00Z']);
    expect(list('18:00 UTC+9, Dec 15 2026')).toEqual(['usual UTC+9 2026-12-15T09:00Z']);
  });

  it('adds the other places a label stands for', () => {
    expect(list('Dec 15, 2026 10:00 AM CST')).toEqual([
      'usual America/Chicago 2026-12-15T16:00Z',
      'other Asia/Shanghai 2026-12-15T02:00Z',
      'other America/Havana 2026-12-15T15:00Z',
    ]);
    expect(list('Jul 15, 2026 11:30 PM IST')).toEqual([
      'usual Asia/Kolkata 2026-07-15T18:00Z',
      'other Asia/Jerusalem 2026-07-15T20:30Z',
      'other Europe/Dublin 2026-07-15T22:30Z',
    ]);
  });

  it('adds the label taken at its word when it is out of season, before the other places', () => {
    expect(list('Jul 10, 2026 10:00 AM PST')).toEqual([
      'usual America/Los_Angeles 2026-07-10T17:00Z',
      'literal UTC−8 2026-07-10T18:00Z',
      'other Asia/Manila 2026-07-10T02:00Z',
    ]);
    expect(list('Jul 10, 2026 10:00 AM CST')).toEqual([
      'usual America/Chicago 2026-07-10T15:00Z',
      'literal UTC−6 2026-07-10T16:00Z',
      'other Asia/Shanghai 2026-07-10T02:00Z',
      'other America/Havana 2026-07-10T14:00Z',
    ]);
  });

  it('keeps to the usual place when the name is written out in full', () => {
    expect(list('Dec 15, 2026 at 10 AM Central Standard Time')).toEqual(['usual America/Chicago 2026-12-15T16:00Z']);
    expect(list('Jul 10, 2026 at 10 AM Pacific Standard Time')).toEqual([
      'usual America/Los_Angeles 2026-07-10T17:00Z',
      'literal UTC−8 2026-07-10T18:00Z',
    ]);
  });
});
