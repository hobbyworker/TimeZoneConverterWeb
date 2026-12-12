import type { Reading } from '../core/convert';
import type { Zone } from '../core/zones';

/** The DOM event the element sends for what the reader does: bubbling and composed, for a page that counts them. */
export const EVENT_NAME = 'time-zone-converter';

/** How the converted time came about: the text, an example, the fields, the Now button or a recent time. */
export type ConvertMethod = 'paste' | 'example' | 'fields' | 'now' | 'recent';

/** Why a text gave nothing to convert: no time, no zone (and none picked before), or neither. */
export type UnreadResult = 'no_time' | 'no_zone' | 'none';

/** What changed in the list of zones the answer is shown in. */
export type ZonesAction = 'add' | 'change' | 'move' | 'remove';

/**
 * The detail of the element's event. `type` says what happened; the other keys are plain values, ready to be counted.
 * Nothing the reader wrote is in it: not the text, not the date or time.
 */
export type TimeZoneConverterEventDetail =
  /** The element was drawn for the first time. `count`: the zones the answer is shown in. */
  | { readonly type: 'open'; readonly count: number }
  /**
   * A time was converted and the fields stayed as they were for a moment (sent once for the same time on a page).
   * `zone`: the written zone, as the text wrote it (`PST`) or as picked (`Asia/Seoul`, `UTC+9`). `reading`: how the
   * zone of the text was read, when the text gave one.
   */
  | {
      readonly type: 'convert';
      readonly method: ConvertMethod;
      readonly zone: string;
      readonly reading?: Reading['kind'];
      readonly count: number;
    }
  /** A text gave nothing to convert (sent once for the same text on a page). */
  | { readonly type: 'unread'; readonly result: UnreadResult }
  /** The zones the answer is shown in changed. `zone`: the one added or put in, `system` for the device's. */
  | { readonly type: 'zones'; readonly action: ZonesAction; readonly zone?: string; readonly count: number };

/** A zone as a plain value: its label, an offset in ASCII (`UTC-8`), the IANA name of another place the label stands for. */
export function zoneValue(zone: Zone, kind?: Reading['kind']): string {
  if (kind === 'other' && zone.iana) return zone.iana;
  return zone.label.replace(/−/g, '-');
}

/** A zone of the list the answer is shown in, '' for the device's. */
export function listZoneValue(zone: string): string {
  return zone || 'system';
}

/**
 * Why a text gave nothing to convert, from what it gave: a time, a zone, and whether a zone picked before stands in.
 * Undefined when there is something to convert.
 */
export function unreadResult(gave: { readonly time: boolean; readonly zone: boolean }, zoneBefore: boolean): UnreadResult | undefined {
  if (!gave.time) return gave.zone ? 'no_time' : 'none';
  return gave.zone || zoneBefore ? undefined : 'no_zone';
}
