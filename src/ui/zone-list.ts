import { isKnownZone } from '../core/convert';

/**
 * The zones the answer is shown in, first the one shown largest. An entry is an IANA name, or '' for the device's zone
 * whatever it is at the time.
 */
export type ZoneList = readonly string[];

export const ZONE_LIMIT = 5;

/** The device's zone alone: the list before the reader changes it. */
export const DEFAULT_ZONES: ZoneList = [''];

/** A list as stored, without anything unknown or repeated, and no longer than ZONE_LIMIT; never empty. */
export function readZones(value: unknown): ZoneList {
  if (!Array.isArray(value)) return DEFAULT_ZONES;
  const zones = [...new Set(value.filter((zone): zone is string => typeof zone === 'string' && (zone === '' || isKnownZone(zone))))];
  return zones.length ? zones.slice(0, ZONE_LIMIT) : DEFAULT_ZONES;
}

/** The zone at the end, unless it is listed already or the list is full. */
export function addZone(list: ZoneList, zone: string): ZoneList {
  return list.includes(zone) || list.length >= ZONE_LIMIT ? list : [...list, zone];
}

/** The zone at `index` changed to another, unless that one is listed already. */
export function replaceZone(list: ZoneList, index: number, zone: string): ZoneList {
  if (index < 0 || index >= list.length || list.includes(zone)) return list;
  return list.map((other, i) => (i === index ? zone : other));
}

/** The zone at `index` one place up (-1) or down (1), when there is a place to go. */
export function moveZone(list: ZoneList, index: number, by: -1 | 1): ZoneList {
  const to = index + by;
  if (index < 0 || index >= list.length || to < 0 || to >= list.length) return list;
  const zones = [...list];
  [zones[index], zones[to]] = [zones[to]!, zones[index]!];
  return zones;
}

/** The list without the zone at `index`; the last zone stays, since the answer needs one. */
export function removeZone(list: ZoneList, index: number): ZoneList {
  if (list.length <= 1 || index < 0 || index >= list.length) return list;
  return list.filter((_, i) => i !== index);
}

/** Whether the list is the one a new reader starts with, which needn't be stored. */
export function isDefaultZones(list: ZoneList): boolean {
  return list.length === 1 && list[0] === '';
}
