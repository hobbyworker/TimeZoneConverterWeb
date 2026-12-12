/** Bundle entry: registers <time-zone-converter> and re-exports the public API. */
import { defineTimeZoneConverter } from './index';

defineTimeZoneConverter();

export * from './index';
