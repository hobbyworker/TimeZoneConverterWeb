import {
  anyOf,
  ARABIC_HOURS,
  DAY_FIRST_WORDS,
  fold,
  HOUR_LINKS,
  HOUR_MARKS,
  HOUR_UNITS,
  MIDNIGHT,
  MONTHS,
  MONTHS_ALSO_WORDS,
  MONTHS_ENGLISH,
  MONTHS_THAI,
  NOON,
  PARTS_AFTER,
  PARTS_BEFORE,
  PARTS_CJK,
  TIME_UNITS,
  WEEKDAYS,
  type DayPart,
} from './words';
import { zoneByLabel } from './zones';

/**
 * Turns the dates and times of a text into the ones parse.ts reads: "12월 25일 오후 4시 59분" into "Dec 25, 4:59 pm",
 * "15 décembre à 16h59" into "Dec 15, 16:59". The rest of the text stays, and so does a text in English.
 */

const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** \b knows only a–z: the edges of a word in any script. */
const START = '(?<![\\p{L}\\p{M}\\p{N}])';
const END = '(?![\\p{L}\\p{M}])';

/** How far around a number the words that explain it are looked for. */
const NEAR = 60;
const justBefore = (text: string, end: number) => text.slice(Math.max(0, end - NEAR), end);

const pattern = (source: string, flags = 'giu') => new RegExp(fold(source), flags);

// Dates

const CJK = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3]/u;
const KANA = /[\u3040-\u30ff]/u;
const DAY_FIRST_SCRIPT = /[\p{Script=Cyrillic}\p{Script=Arabic}\p{Script=Devanagari}\p{Script=Thai}]/u;
const DAY_FIRST = pattern(`${START}(?:(?:${anyOf(DAY_FIRST_WORDS)})${END}|(?:${anyOf(HOUR_MARKS)})\\s?\\d)`, 'iu');

/** Whether a text is written in Korean, Japanese or Chinese, which put the zone before the time and the month before the day. */
export function isCjk(text: string): boolean {
  return CJK.test(text);
}

const MONTH = anyOf(MONTHS.keys());
/** "15 de diciembre de 2026", "15. Dezember", "1er janvier", "15-16 декабря 2026 г.", "15 ديسمبر/كانون الأول". */
const DAY_MONTH = pattern(
  `(?<![\\p{L}\\p{N}:./-])(\\d{1,2})(?:\\.?\\s?(?:[-/]|y|et|e|und|en|och|i|и|و|và|dan)\\s?\\d{1,2})?(?:er|o|a|e|°|-?го|\\.)?\\s?(de\\s|di\\s)?` +
    `(${MONTH})(?:\\s?/\\s?(?:${MONTH}))?${END}(\\.?)(?:,?\\s?(?:del?\\s)?(\\d{4})(?![\\p{N}:]))?(?:\\s?(?:г\\.|года|r\\.|roku|م)${END})?`,
);
/** "diciembre 15, 2026", as Spanish in the Americas and Hindi write it too: only the names in full. */
const MONTH_DAY = pattern(
  `${START}(${anyOf([...MONTHS.keys()].filter((name) => name.length > 3 && !MONTHS_ENGLISH.has(name)))})\\s(\\d{1,2})(?!\\d|[:.h/]\\d)(?:,?\\s(?:del?\\s)?(\\d{4})(?![\\d:]))?`,
);
/** A day and a month whose name isn't English: the names both share don't tell the language. */
const FOREIGN_MONTH = pattern(`\\d\\.?\\s?(?:de\\s)?(?:${anyOf([...MONTHS.keys()].filter((name) => !MONTHS_ENGLISH.has(name) && !MONTHS_ALSO_WORDS.has(name)))})${END}`, 'iu');
/** What comes after a month that is also a word, when it is a month: "15 Ara saat 16.59", not "10 out of 15". */
const DATE_GOES_ON = pattern(`^\\s?(?:$|[,/(]|(?:\\p{L}{2,9}\\.?,?\\s)?\\d{1,2}[:.h]\\d|(?:${anyOf([...HOUR_MARKS, ...HOUR_LINKS, ...WEEKDAYS])})${END})`, 'iu');

const VIETNAMESE_DATE = pattern(
  `${START}(?:ngày\\s)?(\\d{1,2})(?:\\s?-\\s?\\d{1,2})?\\s?(?:tháng|thg\\.?)\\s?(\\d{1,2})(?!\\d)(?:,?\\s?(?:năm\\s)?(\\d{4})(?![\\d:]))?`,
);
const THAI_DATE = pattern(
  `(?<![\\d:.])(\\d{1,2})(?:\\s?-\\s?\\d{1,2})?\\s?(${anyOf(MONTHS_THAI.keys())})\\.?\\s?(?:(?:พ\\.ศ\\.|ค\\.ศ\\.)\\s?)?(\\d{4}|\\d{2}(?!\\d|\\s?[.:]\\s?\\d|\\s?น))?`,
);

const CJK_NUMBER = '\\d{1,2}|[一二三四五六七八九十]{1,3}';
const CJK_DATE = pattern(
  `(?<!\\d)(?:(?:(令和|民國|民国)\\s?(\\d{1,3}|元)|(\\d{2,4}))\\s?[年년]\\s?)?(${CJK_NUMBER})\\s?[月월]\\s?(${CJK_NUMBER})\\s?(?:[日일号號]|(?=[-~]\\s?\\d{1,2}\\s?[日일号號]))`,
);

/** 2026. 12. 15. */
const DATE_SPACED = /(?<![\d.])(\d{4})\.\s?(\d{1,2})\.\s?(\d{1,2})(?![\d:])\.?/g;
/** 26. 12. 15. and 26/12/15, in Korean, Japanese and Chinese. */
const DATE_SHORT_YEAR_FIRST = /(?<![\d./-])(\d{2})([./-])\s?(\d{1,2})\2\s?(\d{1,2})(?![\d:]|[./-]\d)\.?/g;
/** 15/12/2026, 15-12-2026, 15.12.26, in the languages that write the day first. */
const DATE_DAY_FIRST = /(?<![\d./:-])(\d{1,2})([./-])(\d{1,2})\2(\d{4}|\d{2})(?![\d:]|[./-]\d)/g;
/** The languages that write the day first. */
const DAY_FIRST_LANGUAGE = /^(?:ar|de|es|fr|hi|id|it|nl|pl|pt|ru|sv|th|tr|vi)\b/i;
/** What only an American date has beside it: am or pm, or a zone of the United States. */
const AMERICAN = [
  /(?<![\d:])(?:0?[1-9]|1[0-2])(?::\d{2}){0,2}\s?[ap]m\b/i,
  /\b(?:[PMCE][SD]?T|AK[SD]?T|HST)\b/,
  /(?<!\b(?:Australian|Mexican)\s)\b(?:Pacific|Mountain|Central|Eastern)\s(?:Standard\s|Daylight\s)?Time\b/i,
  /\d\s(?:Pacific|Mountain|Central|Eastern)\b(?!\s(?:Europe|Africa|Indonesia|Australia))/i,
];
/** 15.12.26 and 15.12. with a time after them: dots put the day first in any language. */
const DATE_DOTS_SHORT = /(?<![A-Za-z\d./:-])(\d{1,2})\.(\d{1,2})\.(\d{2})?(?=,?\s\d{1,2}[:.]\d{2})/g;

/** What dateText() writes. */
const DATE_READ = new RegExp(`(?:${EN_MONTHS.join('|')}) \\d{1,2}, `);

function yearOf(text: string, thai = false): number | undefined {
  const year = Number(text);
  // Thailand counts from 543 BC, Taiwan from 1911.
  if (text.length === 2) return thai && year >= 43 ? 1957 + year : 2000 + year;
  if (text.length === 3) return 1911 + year;
  if (year >= 2400 && year <= 2700) return year - 543;
  return year >= 1900 && year <= 2200 ? year : undefined;
}

/** The date as parse.ts reads it, with a comma after it, or undefined when there is no such day in any month. */
function dateText(day: number, month: number, year?: number): string | undefined {
  if (month < 1 || month > 12 || day < 1 || day > 31) return undefined;
  return ` ${EN_MONTHS[month - 1]} ${day}${year ? `, ${year}` : ''}, `;
}

/** A date with the year as written, which stays in the text when it can't be one ("15 December 1600 UTC"). */
function dateWithYear(day: number, month: number, year: string | undefined, thai = false): string | undefined {
  const known = year ? yearOf(year, thai) : undefined;
  const date = dateText(day, month, known);
  return date && year && !known ? `${date}${year} ` : date;
}

const CJK_DIGITS = '一二三四五六七八九';

/** 12, 十二, 两. */
function cjkNumber(text: string): number {
  if (/^\d/.test(text)) return Number(text);
  if (/^[两兩]$/.test(text)) return 2;
  const [tens, ones] = text.includes('十') ? text.split('十') : ['', text];
  const digit = (char: string | undefined) => (char ? CJK_DIGITS.indexOf(char) + 1 : 0);
  return text.includes('十') ? (tens ? digit(tens) : 1) * 10 + digit(ones) : digit(ones);
}

function readCjkDates(text: string): string {
  return text.replace(CJK_DATE, (all, era: string | undefined, eraYear: string | undefined, year: string | undefined, month: string, day: string) => {
    const known = era ? (era === '令和' ? 2018 : 1911) + (eraYear === '元' ? 1 : Number(eraYear)) : year && yearOf(year);
    return dateText(cjkNumber(day), cjkNumber(month), known || undefined) ?? all;
  });
}

function readNamedDates(text: string): string {
  return text
    .replace(DAY_MONTH, (all, day: string, of: string | undefined, name: string, dot: string, year: string | undefined, ...rest) => {
      const [offset, whole] = rest as [number, string];
      const key = name.toLowerCase();
      if (MONTHS_ALSO_WORDS.has(key) && !of && !dot && !year && !DATE_GOES_ON.test(whole.slice(offset + all.length, offset + all.length + NEAR))) return all;
      return dateWithYear(Number(day), MONTHS.get(key) ?? 0, year) ?? all;
    })
    .replace(MONTH_DAY, (all, name: string, day: string, year: string | undefined) => dateWithYear(Number(day), MONTHS.get(name.toLowerCase()) ?? 0, year) ?? all)
    .replace(VIETNAMESE_DATE, (all, day: string, month: string, year: string | undefined) => dateWithYear(Number(day), Number(month), year) ?? all)
    .replace(THAI_DATE, (all, day: string, name: string, year: string | undefined) => dateWithYear(Number(day), MONTHS_THAI.get(name.toLowerCase()) ?? 0, year, true) ?? all);
}

// Times

/** 0–23 from an hour with a part of the day. `end`, the hour a range ends at: "11 - 1 de la tarde" starts before noon. */
function hourOf(hour: number, part: DayPart | undefined, end?: number): number {
  if (!part || hour > 12) return hour;
  const from0 = hour % 12;
  if (part === 'am') return from0;
  if (part === 'night') return from0 >= 6 ? from0 + 12 : from0;
  if (end !== undefined && end <= 12 && from0 > end % 12) return from0;
  if (part === 'noon') return hour >= 10 ? hour : hour + 12;
  return part === 'evening' ? (hour === 12 ? 0 : from0 + 12) : from0 + 12;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** The time as parse.ts reads it: with am or pm when the text told the part of the day. */
function timeText(hour: number, minute: number, second = 0, part = false): string | undefined {
  if (hour > 23 || minute > 59 || second > 59) return undefined;
  const rest = `${pad(minute)}${second ? `:${pad(second)}` : ''}`;
  return part ? ` ${hour % 12 || 12}:${rest} ${hour < 12 ? 'am' : 'pm'} ` : ` ${hour}:${rest} `;
}

const CJK_PART = anyOf(PARTS_CJK.keys());
const CJK_HOUR = '시(?!간|즌)|時(?!間)|时(?!间)|[点點](?!数|數)';
/** 오후 4시 59분, 午後4時半, 下午四点, 16時, 오후 4:59. */
const CJK_TIME = pattern(
  `(?:(${CJK_PART})\\s?)?(?<![\\d:.])(\\d{1,2}|[一二三四五六七八九十两兩]{1,3})\\s?` +
    `(?:(${CJK_HOUR})(?:\\s?(?:(${CJK_NUMBER})\\s?[분分]|(\\d{2})(?!\\d)|([반半])|(一刻)|(三刻)))?|:(\\d{2})(?::(\\d{2}))?(?!\\d))`,
);
/** 오후 4~6시, 下午4点到6点. */
const CJK_RANGE = pattern(`(?:(${CJK_PART})\\s?)?(?<![\\d:.])(\\d{1,2})\\s?(?:[-~]|至|到|から)\\s?\\d{1,2}\\s?(?:${CJK_HOUR})`);
/** PM 4:59, as Korean and Japanese often write it. */
const PART_FIRST = /(?<!\d\s?)\b(am|pm)\s?(\d{1,2})(?::(\d{2}))?(?!\d|\s?[ap]m\b|[/.-]\d)/gi;

function readCjkTimes(text: string): string {
  const points = KANA.test(text);
  return text
    .replace(PART_FIRST, (all, part: string, hour: string, minute: string | undefined) =>
      timeText(hourOf(Number(hour), part.toLowerCase() as DayPart), Number(minute ?? 0), 0, true) ?? all,
    )
    .replace(CJK_RANGE, (all, part: string | undefined, hour: string) => {
      const of = part && PARTS_CJK.get(part);
      return timeText(hourOf(Number(hour), of || undefined), 0, 0, !!part) ?? all;
    })
    .replace(CJK_TIME, (all, part, hour, unit, minute, bare, half, quarter, threeQuarters, colon, second) => {
      // Without a part of the day, "4:59" is read as it is, 点 after kana counts points, and 一点 is "a little".
      if (!part && (!unit || (/[点點]/.test(unit) && (points || !/^\d/.test(hour))))) return all;
      const minutes = minute ? cjkNumber(minute) : half ? 30 : quarter ? 15 : threeQuarters ? 45 : Number(bare ?? colon ?? 0);
      return timeText(hourOf(cjkNumber(hour), part && PARTS_CJK.get(part)), minutes, Number(second ?? 0), !!part) ?? all;
    });
}

const THAI_END = 'น\\.|น(?![\\p{L}\\p{M}])|นาฬิกา';
const THAI_TIMES: readonly (readonly [RegExp, (hour: number) => number])[] = [
  [pattern(`(?<!\\d)(\\d{1,2})[.:](\\d{2})(?:\\s?-\\s?\\d{1,2}[.:]\\d{2})?\\s?(?:${THAI_END})`), (hour) => hour],
  [pattern('เวลา\\s?(\\d{1,2})[.:](\\d{2})(?!\\d)'), (hour) => hour],
  [pattern(`(?<![\\d.:])(\\d{1,2})()\\s?(?:${THAI_END})`), (hour) => hour],
  [pattern('บ่าย\\s?(\\d?)()\\s?(?:โมง)?(ครึ่ง)?'), (hour) => (hour || 1) + 12],
  [pattern('(?<!\\d)(\\d{1,2})()\\s?โมงเย็น(ครึ่ง)?'), (hour) => hour + 12],
  [pattern('(?<!\\d)(\\d{1,2})()\\s?โมง(?:เช้า)?(ครึ่ง)?'), (hour) => hour],
  [pattern('(?<!\\d)(\\d)()\\s?ทุ่ม(ครึ่ง)?'), (hour) => hour + 18],
  [pattern('ตี\\s?(\\d)()(ครึ่ง)?'), (hour) => hour],
];

function readThaiTimes(text: string): string {
  return THAI_TIMES.reduce(
    (before, [times, to24]) =>
      before.replace(times, (all, hour: string, minute: string, half: unknown) =>
        timeText(to24(Number(hour)), typeof half === 'string' ? 30 : Number(minute)) ?? all,
      ),
    text,
  );
}

const ARABIC_TIME = pattern(
  `(الساعة\\s)?(${anyOf(ARABIC_HOURS)})ة?(?:\\s(?:(و)\\s?|(إلا)\\s)(النصف|نصف|الربع|ربع|الثلث|ثلث))?(?:\\s(${anyOf([...PARTS_AFTER.keys()].filter((word) => /\p{Script=Arabic}/u.test(word)))}))?${END}`,
);

function readArabicHours(text: string): string {
  return text.replace(ARABIC_TIME, (all, mark, name: string, and, less, share: string | undefined, word: string | undefined) => {
    // الثانية is also "the second": an hour only after الساعة or before a part of the day.
    if (!mark && !word) return all;
    const minutes = !share ? 0 : share.includes('نصف') ? 30 : share.includes('ربع') ? 15 : 20;
    const hour = hourOf(ARABIC_HOURS.indexOf(name) + 1, word ? PARTS_AFTER.get(word) : undefined);
    const total = (hour * 60 + (and ? minutes : less ? -minutes : 0) + 1440) % 1440;
    return timeText(Math.floor(total / 60), total % 60, 0, !!word) ?? all;
  });
}

const MARKS: ReadonlySet<string> = new Set(HOUR_MARKS.map(fold));
/**
 * An hour and what tells that it is one: [mark] [part of the day] [quarter] hour [minutes] [- end] [unit] [part of the day].
 * "a las 4:59 de la tarde", "16h59", "um 16 Uhr", "kl. 16.59", "akşam saat 8'de", "शाम साढ़े 7 बजे", "4 giờ 30 chiều".
 */
const TIME = pattern(
  `(?<![\\p{L}\\p{M}\\p{N}:./-])(?:(${anyOf([...HOUR_MARKS, ...HOUR_LINKS])})\\s?)?(?:(${anyOf(PARTS_BEFORE.keys())})\\s(?:को\\s|के\\s|saat\\s)?)?(?:(साढ़े|सवा|पौने)\\s)?` +
    `(\\d{1,2})(?:([:.])(\\d{2})(?:\\5(\\d{2}))?|\\s?(?:${anyOf(HOUR_UNITS)})\\s?(\\d{2})(?![\\d/:]|[.-]\\d)(?:\\s?(?:minutes|minutos|minuten|minuti|min\\.?|m|phút|минут[аы]?|мин\\.?|मिनट|'))?)?` +
    `(?:\\s?h?\\s?(?:[-~]|bis|à|às|a|tot|до|إلى|đến|do|hasta las)\\s?(\\d{1,2})(?:[:.h]\\d{2})?(?![\\d/.]))?` +
    `(?:\\s?(${anyOf([...TIME_UNITS, 'h'])}|(?<!(?:[:.]|h\\s?|giờ\\s?)\\d{2}\\s?)(?:${anyOf(HOUR_UNITS.filter((unit) => unit !== 'g'))})|(?<=\\b1\\s?)heure)${END})?('[dt][ea]n?)?` +
    `(?:\\s?(${anyOf(PARTS_AFTER.keys())}))?(?![\\p{L}\\p{M}\\p{N}]|[:./-]\\d)`,
);
/** The start of a part of the text: nothing, a comma or a day of the week before an hour. */
const FRESH = pattern(`(?:^|[,;(]|(?:${anyOf(WEEKDAYS)}))\\s*$`, 'iu');
/** Where a sentence or a part of it can end: after "alle 16", but not after "alle 16 Teams". */
const STOP = /^\s*(?:$|[,;.)(]|[A-Z]{2,5}\b)/;

/** Whether a zone follows, for a number that could be a price or a length: "16.59 WIB", "16h CET", "16h (heure de Paris)". */
function zoneFollows(rest: string): boolean {
  const label = /^\s*\(?([A-Z]{2,5})\b/.exec(rest);
  return !!label && !!zoneByLabel(label[1]);
}

/** "TSI 20.00". */
function zonePrecedes(before: string): boolean {
  const label = /\b([A-Z]{2,5})\s$/.exec(before);
  return !!label && !!zoneByLabel(label[1]);
}

/** After a number with a dot: a price, a share or a count. */
const NOT_TIME = /^\s?(?:[%€$£₽₺₫฿₩]|(?:EUR|USD|GBP|TL|Euros?|zł|kr|mln|mil|Mio|Millionen|millones|milioni|milhões|juta|triệu)(?!\p{L}))/iu;

function readTimes(text: string): string {
  return text.replace(TIME, (all: string, ...groups: unknown[]) => {
    const [mark, before, share, hourText, separator, minuteText, second, unitMinutes, end, unit, suffix, after] = groups as (string | undefined)[];
    const [offset, whole] = groups.slice(-2) as [number, string];
    const rest = whole.slice(offset + all.length, offset + all.length + NEAR);
    const minute = minuteText ?? unitMinutes;

    let word = after;
    // SA and CH are Vietnamese in capitals; fm and em are Swedish only where nothing goes on ("às 4:59 em Lisboa").
    if (word && /^(?:sa|ch)$/i.test(word) && (!minute || word !== word.toUpperCase())) word = undefined;
    if (word && /^(?:fm|em)$/i.test(word) && !STOP.test(rest)) word = undefined;
    const part = before ? PARTS_BEFORE.get(before.toLowerCase()) : word ? PARTS_AFTER.get(word.toLowerCase()) : undefined;

    const known = mark !== undefined && MARKS.has(mark.toLowerCase());
    if (minute === undefined && !share) {
      const fresh = FRESH.test(justBefore(whole, offset));
      const isHour =
        known ||
        !!before ||
        (unit
          ? /^(?:uhr|बजे)$/i.test(unit) || !!part || fresh || end !== undefined || (!!mark && mark.toLowerCase() !== 'de') || zoneFollows(rest) || /^\s?\(/.test(rest)
          : mark
            ? !!part || STOP.test(rest)
            : !!part && (fresh || /\p{Script=Arabic}/u.test(word!)));
      if (!isHour) return all;
    } else if (separator === '.' && NOT_TIME.test(rest)) {
      return all;
    } else if (!unitMinutes && !mark && !unit && !suffix && !part && !share) {
      // "16:59" is read as it is; "16.59" could be anything.
      if (separator !== '.' || !(zoneFollows(rest) || zonePrecedes(justBefore(whole, offset)))) return all;
    }

    let hour = hourOf(Number(hourText), part, end === undefined ? undefined : Number(end));
    let minutes = Number(minute ?? 0);
    if (share) {
      minutes = share === fold('साढ़े') ? 30 : share === fold('सवा') ? 15 : 45;
      if (minutes === 45) hour = (hour + 23) % 24;
    }
    const time = timeText(hour, minutes, Number(second ?? 0), !!part);
    return time ? `${time}${after && !word ? after : ''}` : all;
  });
}

// What is left

const HAS_TIME = /\d:\d{2}(?![\d\p{L}])|\d\s?[ap]m\b/iu;
/** An hour with a part of the day other than am and pm: "4:59 de la tarde", "ÖS 4:59", "4:59 in the afternoon". */
const HAS_PART = pattern(
  `\\d\\s?(?:${anyOf([...PARTS_AFTER.keys()].filter((word) => !/^(?:sa|ch|fm|em)$/.test(word)))})${END}|${START}(?:${anyOf(PARTS_BEFORE.keys())})\\s\\d`,
  'iu',
);
/** Vietnamese for am and pm, which in small letters could be anything. */
const HAS_VIETNAMESE_PART = /\d:\d{2}\s?(?:SA|CH)\b/;
const ALONE = [
  [pattern(`${START}(?:${anyOf(MIDNIGHT)})${END}|자정|午夜|${fold('เที่ยงคืน')}`), ' midnight '],
  [pattern(`${START}(?:${anyOf(NOON)})${END}|정오|正午|${fold('เที่ยง')}(?:วัน|ตรง)?`), ' noon '],
] as const;
/** The last "16.59" of a text that has no other time and isn't in English: "15 Des 2026, 16.59". */
const DOT_TIME = /(?<![\d.,:/-])(\d{1,2})\.(\d{2})(?:\.(\d{2}))?(?![\d:]|[.,]\d|\s?[%€$£₽₫฿₩])(?!.*\d\.\d{2})/;

/** 15/12, 15.12., 15-12: a date only beside a time, a day of the week or a word that comes before dates. */
const DATE_NO_YEAR = /(?<![\d./:-])(\d{1,2})([/.-])\s?(\d{1,2})(?![\d:]|[./-]\d)\.?/g;
const BEFORE_DATE = pattern(
  `(?:${START}(?:${anyOf(WEEKDAYS)}|am|den|le|el|il|em|dia|día|op|på|ngày|tanggal|tgl\\.?|dnia|में|दिनांक|يوم)[.,]{0,2}|${START}\\p{L}{2,4}[.,]{1,2}|วันที่|\\d:\\d{2}(?:\\s[ap]m)?,?)\\s*$`,
  'iu',
);
const BEFORE_TIME = pattern(
  `^\\s*(?:(?:(?:${anyOf([...WEEKDAYS, ...HOUR_MARKS, ...HOUR_LINKS])})${END}[.,]{0,2}|\\([^()]{1,12}\\)|[,-])\\s*){0,3}\\d{1,2}:\\d{2}`,
  'iu',
);

function readDatesWithoutYear(text: string, monthFirst: boolean): string {
  return text.replace(DATE_NO_YEAR, (all, first: string, separator: string, second: string, offset: number, whole: string) => {
    if (all === '24/7' || (monthFirst && separator === '-')) return all;
    if (!BEFORE_DATE.test(justBefore(whole, offset)) && !BEFORE_TIME.test(whole.slice(offset + all.length, offset + all.length + NEAR))) return all;
    const [day, month] = monthFirst ? [Number(second), Number(first)] : [Number(first), Number(second)];
    return dateText(day, month) ?? all;
  });
}

/** What a text writes where English has a label or an offset: "мск", "غرينتش+3". */
const LABELS = [
  [pattern(`${START}мск${END}`), 'MSK'],
  [pattern('(?:غرينتش|جرينتش|غرينيتش)\\s?(?=[+-]\\s?\\d)'), 'GMT'],
] as const;

/** Decimal digits of the scripts whose languages the tool is in, as 0–9: ١٥, १५, ๑๕. */
function latinDigits(text: string): string {
  return text.replace(/[٠-٩۰-۹०-९๐-๙]/g, (digit) => String((digit.codePointAt(0)! - (/[०-९]/.test(digit) ? 6 : 0)) & 15));
}

const tidy = (text: string) => text.replace(/\s+/g, ' ').trim();

/** `language`: the reader's, for a date in numbers only when nothing in the text tells which comes first, the day or the month. */
export function toEnglishForm(input: string, language = ''): string {
  let text = latinDigits(fold(input))
    .replace(/[\u200b-\u200f\u061c\u202a-\u202e\u2060-\u2069]/g, '')
    .replace(/،/g, ',')
    .replace(/〜/g, '~')
    // "10.30am", as British English writes it.
    .replace(/\b(\d{1,2})\.(\d{2})(?=\s?[ap]m\b)/gi, '$1:$2')
    // The German "am" before a date: "um 12:00 am 15. Dezember".
    .replace(pattern(`\\bam\\s(?=(?:(?:${anyOf(WEEKDAYS)}),?\\s)?(?:den\\s)?\\d{1,2}\\.\\s?(?:${MONTH})${END})`), '');
  const monthFirst = CJK.test(text);
  const written = text;

  text = readNamedDates(readCjkDates(text.replace(DATE_SPACED, (all, y, m, d) => dateWithYear(Number(d), Number(m), y) ?? all)));
  const dayFirst =
    !monthFirst && (DAY_FIRST_SCRIPT.test(written) || DAY_FIRST.test(written) || FOREIGN_MONTH.test(written));
  const readerDayFirst = !monthFirst && !dayFirst && DAY_FIRST_LANGUAGE.test(language) && !AMERICAN.some((sign) => sign.test(written));
  const thai = /\p{Script=Thai}/u.test(written) || (readerDayFirst && /^th\b/i.test(language));
  if (monthFirst) {
    text = text.replace(DATE_SHORT_YEAR_FIRST, (all, y, _, m, d) => dateText(Number(d), Number(m), yearOf(y)) ?? all);
  } else if (dayFirst || readerDayFirst) {
    const dated = DATE_READ.test(text);
    text = text.replace(DATE_DAY_FIRST, (all, a, separator, b, y) => {
      // After a date, "09.07.00" is a time; in an English text, "1.2.26" could be a version.
      if (y.length === 2 && (dated || (readerDayFirst && separator !== '/'))) return all;
      return dateWithYear(Number(a), Number(b), y, thai) ?? dateWithYear(Number(b), Number(a), y, thai) ?? all;
    });
  }
  text = text.replace(DATE_DOTS_SHORT, (all, d, m, y) => dateText(...(monthFirst ? ([Number(m), Number(d)] as const) : ([Number(d), Number(m)] as const)), y && yearOf(y, thai)) ?? all);

  // An English text with a time in it is left to parse.ts: "the 2h30 stream starts at 8 PM ET".
  if (!monthFirst && !dayFirst && HAS_TIME.test(text) && !HAS_PART.test(text) && !HAS_VIETNAMESE_PART.test(text)) return tidy(text);
  if (monthFirst) text = readCjkTimes(text);
  text = readTimes(readArabicHours(readThaiTimes(text)));
  if (!HAS_TIME.test(text)) {
    if (dayFirst) text = text.replace(DOT_TIME, (all, hour, minute, second) => timeText(Number(hour), Number(minute), Number(second ?? 0)) ?? all);
    if (!HAS_TIME.test(text)) for (const [words, time] of ALONE) text = text.replace(words, time);
  }
  if (monthFirst || dayFirst) text = readDatesWithoutYear(text, monthFirst);
  for (const [words, label] of LABELS) text = text.replace(words, label);
  return tidy(text);
}
