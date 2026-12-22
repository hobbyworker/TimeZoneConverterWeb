/** What a time zone label found in a text stands for. */
export interface Zone {
  /** The label, upper case: `PST`, `UTC+9`. */
  readonly label: string;
  /** The IANA zone whose local time the label means. Absent for labels that are only an offset (UTC, GMT, UTC+9). */
  readonly iana?: string;
  /** Minutes east of UTC that the label pins (PST: -480). Absent for labels that follow the season (PT, ET). */
  readonly offset?: number;
}

/** [label, IANA zone or '', minutes east of UTC or null]. */
type Row = readonly [label: string, iana: string, offset: number | null];

/**
 * Labels with more than one meaning get the one most often meant in English-language announcements:
 * CST is US Central (not China or Cuba), IST is India (not Israel or Ireland), BST is British Summer Time (not
 * Bangladesh), AST is Atlantic (not Arabia), EST is US Eastern (not Australia, which writes AEST), PST is US Pacific
 * (not the Philippines). The others are in OTHER_MEANINGS, for the reader to choose.
 */
const ROWS: readonly Row[] = [
  ['UTC', '', 0],
  ['GMT', '', 0],

  // North America
  ['PT', 'America/Los_Angeles', null],
  ['PST', 'America/Los_Angeles', -480],
  ['PDT', 'America/Los_Angeles', -420],
  ['MT', 'America/Denver', null],
  ['MST', 'America/Denver', -420],
  ['MDT', 'America/Denver', -360],
  ['CT', 'America/Chicago', null],
  ['CST', 'America/Chicago', -360],
  ['CDT', 'America/Chicago', -300],
  ['ET', 'America/New_York', null],
  ['EST', 'America/New_York', -300],
  ['EDT', 'America/New_York', -240],
  ['AKT', 'America/Anchorage', null],
  ['AKST', 'America/Anchorage', -540],
  ['AKDT', 'America/Anchorage', -480],
  ['HST', 'Pacific/Honolulu', -600],
  ['AST', 'America/Halifax', -240],
  ['ADT', 'America/Halifax', -180],
  ['NST', 'America/St_Johns', -210],
  ['NDT', 'America/St_Johns', -150],

  // South America
  ['BRT', 'America/Sao_Paulo', -180],
  ['ART', 'America/Argentina/Buenos_Aires', -180],
  ['CLT', 'America/Santiago', -240],
  ['CLST', 'America/Santiago', -180],

  // Europe
  ['WET', 'Europe/Lisbon', 0],
  ['WEST', 'Europe/Lisbon', 60],
  ['BST', 'Europe/London', 60],
  ['CET', 'Europe/Paris', 60],
  ['CEST', 'Europe/Paris', 120],
  ['EET', 'Europe/Athens', 120],
  ['EEST', 'Europe/Athens', 180],
  ['MSK', 'Europe/Moscow', 180],
  ['TRT', 'Europe/Istanbul', 180],

  // Africa
  ['WAT', 'Africa/Lagos', 60],
  ['CAT', 'Africa/Maputo', 120],
  ['SAST', 'Africa/Johannesburg', 120],
  ['EAT', 'Africa/Nairobi', 180],

  // Asia
  ['GST', 'Asia/Dubai', 240],
  ['PKT', 'Asia/Karachi', 300],
  ['IST', 'Asia/Kolkata', 330],
  ['ICT', 'Asia/Bangkok', 420],
  ['WIB', 'Asia/Jakarta', 420],
  ['SGT', 'Asia/Singapore', 480],
  ['HKT', 'Asia/Hong_Kong', 480],
  ['PHT', 'Asia/Manila', 480],
  ['KST', 'Asia/Seoul', 540],
  ['JST', 'Asia/Tokyo', 540],

  // Oceania
  ['AWST', 'Australia/Perth', 480],
  ['ACST', 'Australia/Adelaide', 570],
  ['ACDT', 'Australia/Adelaide', 630],
  ['AET', 'Australia/Sydney', null],
  ['AEST', 'Australia/Sydney', 600],
  ['AEDT', 'Australia/Sydney', 660],
  ['NZT', 'Pacific/Auckland', null],
  ['NZST', 'Pacific/Auckland', 720],
  ['NZDT', 'Pacific/Auckland', 780],
];

/** What else a label in ROWS can stand for, most likely first. Never picked by the tool: offered for the reader to choose. */
const OTHER_MEANINGS: readonly Row[] = [
  ['CST', 'Asia/Shanghai', 480],
  ['CST', 'America/Havana', -300],
  ['IST', 'Asia/Jerusalem', 120],
  ['IST', 'Europe/Dublin', 60],
  ['BST', 'Asia/Dhaka', 360],
  ['AST', 'Asia/Riyadh', 180],
  ['EST', 'Australia/Sydney', 600],
  ['PST', 'Asia/Manila', 480],
];

function zoneOf([label, iana, offset]: Row): Zone {
  return { label, ...(iana ? { iana } : {}), ...(offset === null ? {} : { offset }) };
}

const BY_LABEL = new Map<string, Zone>(ROWS.map((row): [string, Zone] => [row[0], zoneOf(row)]));
/** ISO 8601's Z, as in 18:00Z, is UTC. */
BY_LABEL.set('Z', BY_LABEL.get('UTC')!);

/** Labels of other languages, read but not offered in a list: German, French in Canada, Turkish, and Indonesia's other two. */
const LOCAL_ROWS: readonly Row[] = [
  ['MEZ', 'Europe/Berlin', 60],
  ['MESZ', 'Europe/Berlin', 120],
  ['WEZ', 'Europe/Lisbon', 0],
  ['WESZ', 'Europe/Lisbon', 60],
  ['OEZ', 'Europe/Athens', 120],
  ['OESZ', 'Europe/Athens', 180],
  ['HNE', 'America/New_York', -300],
  ['HAE', 'America/New_York', -240],
  ['HNP', 'America/Los_Angeles', -480],
  ['HAP', 'America/Los_Angeles', -420],
  ['TSI', 'Europe/Istanbul', 180],
  ['WITA', 'Asia/Makassar', 480],
  ['WIT', 'Asia/Jayapura', 540],
];
for (const row of LOCAL_ROWS) BY_LABEL.set(row[0], zoneOf(row));

/** Every label the tool knows, for tests and documentation. */
export const ZONE_LABELS: readonly string[] = ROWS.map(([label]) => label);

/** The zone a label such as `pst` or `ET` stands for, in any letter case. */
export function zoneByLabel(label: string): Zone | undefined {
  return BY_LABEL.get(label.toUpperCase());
}

/** Labels written in a place besides its own: GMT, which the table keeps for UTC itself, in London and Dublin in winter. */
const ALSO_WRITTEN: Readonly<Record<string, readonly string[]>> = { 'Europe/London': ['GMT'], 'Europe/Dublin': ['GMT'] };

export interface LabeledZone {
  readonly iana: string;
  /** The labels written for the place, its standard time first: PST, PDT. */
  readonly labels: readonly string[];
}

/**
 * Every place the tool knows a label for, with those labels, for a list to choose from: America/Los_Angeles with PST
 * and PDT. A season-following label (PT) is left out where the place has the others. Not ordered.
 */
export function labeledZones(): readonly LabeledZone[] {
  const byZone = new Map<string, { pinned: string[]; season: string[] }>();
  for (const [label, iana, offset] of [...ROWS, ...OTHER_MEANINGS]) {
    if (!iana) continue;
    const entry = byZone.get(iana) ?? { pinned: [...(ALSO_WRITTEN[iana] ?? [])], season: [] };
    (offset === null ? entry.season : entry.pinned).push(label);
    byZone.set(iana, entry);
  }
  return [...byZone].map(([iana, { pinned, season }]) => ({ iana, labels: pinned.length ? pinned : season }));
}

/** The other places a label can stand for, after the one zoneByLabel gives: CST is also China and Cuba. */
export function otherMeanings(label: string): readonly Zone[] {
  const upper = label.toUpperCase();
  return OTHER_MEANINGS.filter(([other]) => other === upper).map(zoneOf);
}

/** Names written out in full, matched in any letter case. The longer names come first. */
const LONG_NAMES: readonly (readonly [RegExp, string])[] = [
  [/\bcentral european summer time\b/i, 'CEST'],
  [/\bcentral european (?:standard )?time\b/i, 'CET'],
  [/\beastern european summer time\b/i, 'EEST'],
  [/\beastern european (?:standard )?time\b/i, 'EET'],
  [/\b(?:australian eastern|eastern australian?) standard time\b/i, 'AEST'],
  [/\b(?:australian eastern|eastern australian?) (?:daylight|summer) time\b/i, 'AEDT'],
  [/\b(?:australian eastern|eastern australian?) time\b/i, 'AET'],
  [/\b(?:australian central|central australian?) (?:daylight|summer) time\b/i, 'ACDT'],
  [/\b(?:australian central|central australian?) (?:standard )?time\b/i, 'ACST'],
  [/\b(?:australian western|western australian?) (?:standard )?time\b/i, 'AWST'],
  [/\bcentral africa(?:n)? time\b/i, 'CAT'],
  [/\beast(?:ern)? africa(?:n)? time\b/i, 'EAT'],
  [/\bwest(?:ern)? africa(?:n)? time\b/i, 'WAT'],
  [/\bwest(?:ern)? indonesian? time\b/i, 'WIB'],
  [/\bcentral indonesian? time\b/i, 'WITA'],
  [/\beast(?:ern)? indonesian? time\b/i, 'WIT'],
  [/\bbritish summer time\b/i, 'BST'],
  [/\bgreenwich mean time\b/i, 'GMT'],
  [/\bcoordinated universal time\b/i, 'UTC'],
  [/\bjapan standard time\b/i, 'JST'],
  [/\bkorean? standard time\b/i, 'KST'],
  [/\bindian? standard time\b/i, 'IST'],
  [/\b(?<!mexican )pacific standard time\b/i, 'PST'],
  [/\b(?<!mexican )pacific daylight time\b/i, 'PDT'],
  [/\b(?<!mexican )pacific time\b/i, 'PT'],
  [/\bmountain standard time\b/i, 'MST'],
  [/\bmountain daylight time\b/i, 'MDT'],
  [/\bmountain time\b/i, 'MT'],
  [/\bcentral standard time\b/i, 'CST'],
  [/\bcentral daylight time\b/i, 'CDT'],
  [/\bcentral time\b/i, 'CT'],
  [/\beastern standard time\b/i, 'EST'],
  [/\beastern daylight time\b/i, 'EDT'],
  [/\beastern time\b/i, 'ET'],
];

/** The zone a name written out in full stands for: "Pacific Time", "Central European Summer Time". */
export function zoneByLongName(text: string): Zone | undefined {
  for (const [pattern, label] of LONG_NAMES) {
    if (pattern.test(text)) return BY_LABEL.get(label);
  }
  return undefined;
}

/** US broadcast style, right after a time: "8 p.m. Eastern". */
const REGIONS: Readonly<Record<string, string>> = { pacific: 'PT', mountain: 'MT', central: 'CT', eastern: 'ET' };

export function zoneByRegionWord(word: string): Zone | undefined {
  const label = REGIONS[word.toLowerCase()];
  return label ? BY_LABEL.get(label) : undefined;
}

/** Worked out the same way: by the place's rules when it has a place (PST's own offset aside), else by the offset. */
export function sameZone(a: Zone, b: Zone | undefined): boolean {
  if (!b) return false;
  return a.iana || b.iana ? a.iana === b.iana : (a.offset ?? 0) === (b.offset ?? 0);
}

/** `UTC+9`, `UTC−8`, `UTC+5:30`, and `UTC` for zero. The minus is U+2212. */
export function offsetLabel(minutes: number): string {
  if (!minutes) return 'UTC';
  const abs = Math.abs(minutes);
  const rest = abs % 60;
  return `UTC${minutes < 0 ? '−' : '+'}${Math.floor(abs / 60)}${rest ? `:${String(rest).padStart(2, '0')}` : ''}`;
}

/** A zone that is only an offset from UTC, or undefined when no place on Earth uses such an offset. */
export function offsetZone(sign: '+' | '-', hours: number, minutes: number): Zone | undefined {
  if (hours > 14 || minutes > 59) return undefined;
  const offset = (sign === '-' ? -1 : 1) * (hours * 60 + minutes);
  return { label: offsetLabel(offset), offset };
}
