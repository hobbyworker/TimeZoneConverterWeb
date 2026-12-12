import { describe, expect, it } from 'vitest';
import { offsetAt } from '../src/core/convert';
import { labeledZones, offsetLabel } from '../src/core/zones';
import {
  cityOf,
  formatWhen,
  placeName,
  sourceOptions,
  untilText,
  valueOfZone,
  zoneName,
  zoneOfValue,
  zoneOptions,
  zoneText,
} from '../src/ui/clock';

// Names come from the runtime's time zone data, which changes between versions: these tests check the shape of what
// the screen shows, not the exact words.
const utc = Date.parse('2026-12-15T18:00:00Z');
const ARABIC_DIGITS = /[٠-٩۰-۹]/;

describe('formatWhen', () => {
  it('reads the same clock for a zone and for its offset', () => {
    expect(formatWhen('en', utc, 540, false)).toBe(formatWhen('en', utc, 'Asia/Seoul', false));
    expect(formatWhen('en', utc, -480, false)).toBe(formatWhen('en', utc, 'America/Los_Angeles', false));
  });

  it('adds the year only when asked', () => {
    expect(formatWhen('en', utc, 'Asia/Seoul', false)).not.toContain('2026');
    expect(formatWhen('en', utc, 'Asia/Seoul', true)).toContain('2026');
  });

  it('writes 0–9 and the Gregorian year in every language', () => {
    for (const tag of ['ar', 'th', 'hi', 'fa']) {
      const text = formatWhen(tag, utc, 'Asia/Seoul', true);
      expect(text, tag).not.toMatch(ARABIC_DIGITS);
      expect(text, tag).toContain('2026');
    }
  });
});

describe('zone names', () => {
  it('has no name for UTC itself', () => {
    expect(zoneName('en', 'UTC', utc, 'long')).toBe('');
    expect(placeName('en', 'UTC', utc, ['long', 'longGeneric'])).toBe('');
    expect(zoneText('en', 'UTC', utc)).toBe('UTC');
  });

  it('names a zone in the language', () => {
    expect(placeName('ko', 'Asia/Seoul', utc, ['long'])).toMatch(/[가-힣]/);
    expect(placeName('ja', 'Asia/Tokyo', utc, ['longGeneric'])).toMatch(/[぀-ヿ一-鿿]/);
  });

  it('takes the city from the IANA name', () => {
    expect(cityOf('America/Argentina/Buenos_Aires')).toBe('Buenos Aires');
    expect(cityOf('Asia/Seoul')).toBe('Seoul');
    expect(cityOf('UTC')).toBe('UTC');
  });
});

describe('zoneOptions', () => {
  const options = zoneOptions('en', utc, 'Asia/Seoul');

  it('lists every zone once, UTC included', () => {
    const values = options.map((o) => o.value);
    expect(new Set(values).size).toBe(values.length);
    expect(values).toContain('UTC');
    expect(values).toContain('Asia/Seoul');
    expect(values.length).toBeGreaterThan(300);
  });

  it('keeps a zone the browser names differently from its list', () => {
    expect(zoneOptions('en', utc, 'Asia/Calcutta').map((o) => o.value)).toContain('Asia/Calcutta');
  });

  it('orders the zones by the offset in effect, and shows it', () => {
    const offsets = options.map((o) => (o.value === 'UTC' ? 0 : offsetAt(o.value, utc)));
    expect(offsets).toEqual([...offsets].sort((a, b) => a - b));
    for (const option of options.filter((o) => o.value !== 'UTC')) {
      expect(option.text).toContain(offsetLabel(offsetAt(option.value, utc)));
      expect(option.text).toContain(cityOf(option.value));
    }
  });
});

describe('sourceOptions', () => {
  const { common, all } = sourceOptions('en', utc);
  const values = [...common, ...all].map((o) => o.value);

  it('lists every value once', () => {
    expect(new Set(values).size).toBe(values.length);
  });

  it('puts the places articles name by a label first, with their labels', () => {
    expect(common.map((o) => o.value)).toContain('common:UTC');
    expect(common.length).toBe(labeledZones().length + 1);
    const text = (value: string) => common.find((o) => o.value === value)?.text;
    expect(text('common:America/Los_Angeles')).toBe('Los Angeles (PST/PDT)');
    expect(text('common:Europe/London')).toBe('London (GMT/BST)');
    expect(text('common:Asia/Manila')).toBe('Manila (PHT/PST)');
  });

  it('has every offset alone and every zone the browser knows, UTC aside', () => {
    expect(all.map((o) => o.value)).toContain('offset:-480');
    expect(all.map((o) => o.value)).toContain('offset:345');
    expect(all.map((o) => o.value)).toContain('Asia/Seoul');
    expect(all.map((o) => o.value)).not.toContain('UTC');
    expect(all.length).toBeGreaterThan(300);
  });

  it('orders both lists by the offset in effect', () => {
    for (const list of [common, all]) {
      const offsets = list.map((o) => {
        const zone = zoneOfValue(o.value);
        return zone?.iana ? offsetAt(zone.iana, utc) : (zone?.offset ?? NaN);
      });
      expect(offsets).toEqual([...offsets].sort((a, b) => a - b));
    }
  });

  it('keeps an offset or a zone that is in neither list', () => {
    expect(sourceOptions('en', utc, 'offset:-150').all.map((o) => o.value)).toContain('offset:-150');
    expect(sourceOptions('en', utc, 'Asia/Calcutta').all.map((o) => o.value)).toContain('Asia/Calcutta');
  });

  it('gives back the zone each value stands for, and a value for that zone', () => {
    for (const value of values) {
      const zone = zoneOfValue(value);
      expect(zone, value).toBeDefined();
      expect(zoneOfValue(valueOfZone(zone!)), value).toEqual(zone);
    }
    // A place in both lists is shown in the short one.
    for (const { value } of common) expect(valueOfZone(zoneOfValue(value)!)).toBe(value);
  });
});

describe('zones left out', () => {
  it("leaves Pyongyang out of both lists, unless it is the device's or the picked zone", () => {
    const { common, all } = sourceOptions('en', utc);
    expect([...common, ...all].map((o) => o.value)).not.toContain('Asia/Pyongyang');
    expect(zoneOptions('en', utc, 'Asia/Seoul').map((o) => o.value)).not.toContain('Asia/Pyongyang');
    expect(zoneOptions('en', utc, 'Asia/Pyongyang').map((o) => o.value)).toContain('Asia/Pyongyang');
    expect(sourceOptions('en', utc, 'Asia/Pyongyang').all.map((o) => o.value)).toContain('Asia/Pyongyang');
    expect(zoneOfValue('Asia/Pyongyang')).toEqual({ label: 'Asia/Pyongyang', iana: 'Asia/Pyongyang' });
  });
});

describe('untilText', () => {
  const MIN = 60_000;
  const HOUR = 60 * MIN;
  const DAY = 24 * HOUR;

  it('says now within half a minute', () => {
    expect(untilText('en', utc + 29_000, utc)).toBe('now');
    expect(untilText('ko', utc - 29_000, utc)).toBe('지금');
  });

  it('counts minutes up to two hours, then hours up to two days, ahead and behind', () => {
    expect(untilText('en', utc + 20 * MIN, utc)).toBe('in 20 minutes');
    expect(untilText('en', utc + 119 * MIN, utc)).toBe('in 119 minutes');
    expect(untilText('en', utc + 2 * HOUR, utc)).toBe('in 2 hours');
    expect(untilText('en', utc - 5 * HOUR - 20 * MIN, utc)).toBe('5 hours ago');
    expect(untilText('en', utc + 47 * HOUR, utc)).toBe('in 47 hours');
    expect(untilText('ko', utc + 5 * HOUR, utc)).toBe('5시간 후');
  });

  it('then days, months and years, never "tomorrow"', () => {
    expect(untilText('en', utc + 2 * DAY, utc)).toBe('in 2 days');
    expect(untilText('en', utc + 3 * DAY + 10 * HOUR, utc)).toBe('in 3 days');
    expect(untilText('en', utc - 59 * DAY, utc)).toBe('59 days ago');
    expect(untilText('en', utc + 120 * DAY, utc)).toBe('in 4 months');
    expect(untilText('en', utc + 800 * DAY, utc)).toBe('in 2 years');
    expect(untilText('ko', utc + 3 * DAY, utc)).toBe('3일 후');
  });
});

describe('zoneOfValue and valueOfZone', () => {
  it('reads each kind of value', () => {
    expect(zoneOfValue('common:UTC')).toEqual({ label: 'UTC', offset: 0 });
    expect(zoneOfValue('offset:540')).toEqual({ label: offsetLabel(540), offset: 540 });
    expect(zoneOfValue('common:America/New_York')).toEqual({ label: 'America/New_York', iana: 'America/New_York' });
    expect(zoneOfValue('Asia/Seoul')).toEqual({ label: 'Asia/Seoul', iana: 'Asia/Seoul' });
  });

  it('refuses what is no zone', () => {
    for (const value of ['', 'offset:900', 'offset:abc', 'common:', 'common:Nowhere/Land', 'Nowhere/Land']) {
      expect(zoneOfValue(value), value).toBeUndefined();
    }
  });

  it('shows a written zone in the short list when it is there', () => {
    expect(valueOfZone({ label: 'PST', iana: 'America/Los_Angeles' })).toBe('common:America/Los_Angeles');
    expect(valueOfZone({ label: 'KST', iana: 'Asia/Seoul' })).toBe('common:Asia/Seoul');
    expect(valueOfZone({ label: 'NPT', iana: 'Asia/Kathmandu' })).toBe('Asia/Kathmandu');
    expect(valueOfZone({ label: 'UTC', offset: 0 })).toBe('common:UTC');
    expect(valueOfZone({ label: 'GMT', offset: 0 })).toBe('common:UTC');
    expect(valueOfZone({ label: 'UTC+9', offset: 540 })).toBe('offset:540');
    expect(valueOfZone({ label: 'PST', iana: 'America/Los_Angeles', offset: -480 })).toBe('common:America/Los_Angeles');
  });
});

describe('source files', () => {
  it('write invisible direction marks as escapes, so a reader can see them', async () => {
    const { readdirSync, readFileSync, statSync } = await import('node:fs');
    const { join } = await import('node:path');
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(?:ts|html|css)$/.test(name)) files.push(path);
      }
    };
    walk('src');
    walk('tests');
    files.push('index.html');
    expect(files.length).toBeGreaterThan(8);
    for (const file of files) {
      expect(readFileSync(file, 'utf8'), file).not.toMatch(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/);
    }
  });
});
