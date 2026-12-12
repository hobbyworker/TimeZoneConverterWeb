import { describe, expect, it } from 'vitest';
import { readings } from '../src/core/convert';
import { parseWrittenTime } from '../src/core/parse';
import { otherMeanings, zoneByLabel } from '../src/core/zones';
import { EVENT_NAME, listZoneValue, unreadResult, zoneValue } from '../src/ui/events';

const JULY_2026 = Date.UTC(2026, 6, 1);

describe('the event', () => {
  it('is named after the element', () => {
    expect(EVENT_NAME).toBe('time-zone-converter');
  });
});

describe('zoneValue', () => {
  it('gives a label as the text wrote it', () => {
    expect(zoneValue(zoneByLabel('PST')!)).toBe('PST');
    expect(zoneValue(zoneByLabel('PST')!, 'usual')).toBe('PST');
  });

  it('keeps the label of a zone taken at its word', () => {
    const read = parseWrittenTime('July 4, 10 AM PST');
    if (!read.ok) throw new Error('unread');
    const literal = readings(read.value, JULY_2026).find((r) => r.kind === 'literal');
    expect(literal).toBeDefined();
    expect(zoneValue(literal!.written.zone, 'literal')).toBe('PST');
  });

  it('names the other place a label stands for', () => {
    const china = otherMeanings('CST').find((zone) => zone.iana === 'Asia/Shanghai');
    expect(china).toBeDefined();
    expect(zoneValue(china!, 'other')).toBe('Asia/Shanghai');
  });

  it('writes an offset in ASCII', () => {
    expect(zoneValue({ label: 'UTC−8', offset: -480 })).toBe('UTC-8');
    expect(zoneValue({ label: 'UTC+9', offset: 540 })).toBe('UTC+9');
  });

  it('gives a zone picked from the list by its IANA name', () => {
    expect(zoneValue({ label: 'Asia/Seoul', iana: 'Asia/Seoul' })).toBe('Asia/Seoul');
  });
});

describe('listZoneValue', () => {
  it('calls the device zone "system"', () => {
    expect(listZoneValue('')).toBe('system');
    expect(listZoneValue('Europe/London')).toBe('Europe/London');
  });
});

describe('unreadResult', () => {
  it('is nothing when there is a time and a zone', () => {
    expect(unreadResult({ time: true, zone: true }, false)).toBeUndefined();
  });

  it('is nothing when a zone picked before stands in for the one the text lacks', () => {
    expect(unreadResult({ time: true, zone: false }, true)).toBeUndefined();
  });

  it('tells what the text lacked', () => {
    expect(unreadResult({ time: true, zone: false }, false)).toBe('no_zone');
    expect(unreadResult({ time: false, zone: true }, false)).toBe('no_time');
    expect(unreadResult({ time: false, zone: false }, false)).toBe('none');
    expect(unreadResult({ time: false, zone: false }, true)).toBe('none');
  });
});
