import { describe, expect, it } from 'vitest';
import { DEFAULT_ZONES, ZONE_LIMIT, addZone, isDefaultZones, moveZone, readZones, removeZone, replaceZone } from '../src/ui/zone-list';

const three = ['', 'Asia/Tokyo', 'Europe/London'];

describe('readZones', () => {
  it('reads back what was stored', () => {
    expect(readZones(three)).toEqual(three);
    expect(readZones(['America/New_York'])).toEqual(['America/New_York']);
  });

  it('starts with the device zone when nothing usable is stored', () => {
    expect(readZones(undefined)).toEqual(DEFAULT_ZONES);
    expect(readZones('Asia/Seoul')).toEqual(DEFAULT_ZONES);
    expect(readZones([])).toEqual(DEFAULT_ZONES);
    expect(readZones(['Mars/Olympus', 3, null])).toEqual(DEFAULT_ZONES);
  });

  it('drops unknown and repeated zones, and keeps no more than the limit', () => {
    expect(readZones(['Asia/Tokyo', 'Mars/Olympus', 'Asia/Tokyo', 7, ''])).toEqual(['Asia/Tokyo', '']);
    const many = ['', 'Asia/Tokyo', 'Europe/London', 'America/New_York', 'Australia/Sydney', 'Asia/Kolkata', 'Europe/Paris'];
    expect(readZones(many)).toEqual(many.slice(0, ZONE_LIMIT));
  });
});

describe('addZone', () => {
  it('adds at the end', () => {
    expect(addZone(three, 'America/New_York')).toEqual([...three, 'America/New_York']);
  });

  it('adds nothing listed already, or past the limit', () => {
    expect(addZone(three, 'Asia/Tokyo')).toBe(three);
    const full = ['', 'Asia/Tokyo', 'Europe/London', 'America/New_York', 'Australia/Sydney'];
    expect(addZone(full, 'Europe/Paris')).toBe(full);
  });
});

describe('replaceZone', () => {
  it('changes any zone, the first too', () => {
    expect(replaceZone(three, 0, 'America/New_York')).toEqual(['America/New_York', 'Asia/Tokyo', 'Europe/London']);
    expect(replaceZone(['Asia/Tokyo'], 0, '')).toEqual(['']);
  });

  it('changes nothing to a zone listed already', () => {
    expect(replaceZone(three, 0, 'Asia/Tokyo')).toBe(three);
    expect(replaceZone(three, 1, 'Asia/Tokyo')).toBe(three);
  });
});

describe('moveZone', () => {
  it('swaps with the zone above or below', () => {
    expect(moveZone(three, 1, -1)).toEqual(['Asia/Tokyo', '', 'Europe/London']);
    expect(moveZone(three, 1, 1)).toEqual(['', 'Europe/London', 'Asia/Tokyo']);
  });

  it('stays at either end', () => {
    expect(moveZone(three, 0, -1)).toBe(three);
    expect(moveZone(three, 2, 1)).toBe(three);
  });
});

describe('removeZone', () => {
  it('removes the zone', () => {
    expect(removeZone(three, 0)).toEqual(['Asia/Tokyo', 'Europe/London']);
  });

  it('keeps the last one', () => {
    expect(removeZone(['Asia/Tokyo'], 0)).toEqual(['Asia/Tokyo']);
  });
});

describe('isDefaultZones', () => {
  it('is only the device zone alone', () => {
    expect(isDefaultZones([''])).toBe(true);
    expect(isDefaultZones(['', 'Asia/Tokyo'])).toBe(false);
    expect(isDefaultZones(['Asia/Tokyo'])).toBe(false);
  });
});
