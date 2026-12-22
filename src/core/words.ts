/**
 * The words the 22 languages of the tool write dates and times with: months, days of the week, parts of the day, and
 * what stands before or after an hour. Written as fold() leaves a text: small letters or capitals don't matter, but
 * Arabic goes without its short vowels, and İ is I.
 */

/** Folds what the same word is written with in more than one way, in a text and in the words below alike. */
export function fold(text: string): string {
  return text
    .normalize('NFKC')
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/İ/g, 'I')
    .replace(/[’‘ʼ`´]/g, "'")
    .replace(/॰/g, '.');
}

const escape = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** A pattern for any of the words, the longer ones first. */
export function anyOf(words: Iterable<string>): string {
  return [...new Set([...words].map(fold))]
    .sort((a, b) => b.length - a.length)
    .map(escape)
    .join('|');
}

const split = (text: string) => text.split(/[;|]/).map((word) => word.trim());

/** A language's months, January first, `;` between them and `|` between the ways to write one. */
const MONTH_LISTS: readonly string[] = [
  // en
  'january|jan; february|feb; march|mar; april|apr; may; june|jun; july|jul; august|aug; september|sept|sep; october|oct; november|nov; december|dec',
  // de
  'januar|jänner|jän; februar|feber; märz|mär|mrz; april; mai; juni; juli; august; september; oktober|okt; november; dezember|dez',
  // es
  'enero|ene; febrero; marzo; abril|abr; mayo; junio; julio; agosto|ago; septiembre|setiembre|set; octubre; noviembre; diciembre|dic',
  // fr
  'janvier|janv; février|fevrier|févr|fév; mars; avril|avr; mai; juin; juillet|juil; août|aout; septembre; octobre; novembre; décembre|decembre|déc',
  // it
  'gennaio|gen; febbraio; marzo; aprile; maggio|mag; giugno|giu; luglio|lug; agosto|ago; settembre|sett|set; ottobre|ott; novembre; dicembre|dic',
  // pt
  'janeiro; fevereiro|fev; março; abril|abr; maio|mai; junho; julho; agosto|ago; setembro|set; outubro|out; novembro; dezembro|dez',
  // nl
  'januari; februari; maart|mrt; april; mei; juni; juli; augustus; september; oktober|okt; november; december',
  // sv
  'januari; februari; mars; april; maj; juni; juli; augusti; september; oktober|okt; november; december',
  // pl
  'stycznia|styczeń|sty; lutego|luty|lut; marca|marzec; kwietnia|kwiecień|kwi; maja|maj; czerwca|czerwiec|cze; lipca|lipiec|lip; sierpnia|sierpień|sie; września|wrzesień|wrz; października|październik|paź; listopada|listopad|lis; grudnia|grudzień|gru',
  // ru
  'января|январь|янв; февраля|февраль|февр|фев; марта|март|мар; апреля|апрель|апр; мая|май; июня|июнь|июн; июля|июль|июл; августа|август|авг; сентября|сентябрь|сент|сен; октября|октябрь|окт; ноября|ноябрь|нояб|ноя; декабря|декабрь|дек',
  // tr
  'ocak|oca; şubat|şub; mart; nisan|nis; mayıs|mayis; haziran|haz; temmuz|tem; ağustos|ağu; eylül|eyl; ekim|eki; kasım|kasim|kas; aralık|aralik|ara',
  // id
  'januari; februari; maret; april; mei; juni; juli; agustus|agu|agt; september; oktober|okt; november; desember|des',
  // hi
  'जनवरी|जन; फ़रवरी|फरवरी|फ़र|फर; मार्च; अप्रैल; मई; जून; जुलाई|जुल; अगस्त|अग; सितंबर|सितम्बर|सित; अक्टूबर|अक्तूबर|अक्टू; नवंबर|नवम्बर|नव; दिसंबर|दिसम्बर|दिस',
  // ar: the Gulf and Egypt, the Levant and Iraq, the Maghreb
  'يناير|كانون الثاني|جانفي; فبراير|شباط|فيفري; مارس|آذار; أبريل|إبريل|نيسان|أفريل; مايو|أيار|ماي; يونيو|يونيه|حزيران|جوان; يوليو|يوليه|تموز|جويلية; أغسطس|آب|أوت; سبتمبر|أيلول; أكتوبر|تشرين الأول; نوفمبر|تشرين الثاني; ديسمبر|كانون الأول',
];

/** Written without spaces around it, so it has a rule of its own. */
const THAI_MONTHS =
  'มกราคม|ม.ค; กุมภาพันธ์|ก.พ; มีนาคม|มี.ค; เมษายน|เม.ย; พฤษภาคม|พ.ค; มิถุนายน|มิ.ย; กรกฎาคม|ก.ค; สิงหาคม|ส.ค; กันยายน|ก.ย; ตุลาคม|ต.ค; พฤศจิกายน|พ.ย; ธันวาคม|ธ.ค';

function monthMap(lists: readonly string[]): ReadonlyMap<string, number> {
  const months = new Map<string, number>();
  for (const list of lists) {
    list.split(';').forEach((names, i) => split(names).forEach((name) => months.set(fold(name).toLowerCase(), i + 1)));
  }
  return months;
}

export const MONTHS = monthMap(MONTH_LISTS);
export const MONTHS_THAI = monthMap([THAI_MONTHS]);
export const MONTHS_ENGLISH = monthMap(MONTH_LISTS.slice(0, 1));

/** Short months that are also words ("10 out of 15", "5 des participants"): read only where a date goes on after them. */
export const MONTHS_ALSO_WORDS: ReadonlySet<string> = new Set(
  split('out|set|ago|des|sie|ara|kas|gen|mag|lip|lis|haz|tem|eki|oca'),
);

/** The days of the week, for what stands beside a date and to tell that a text isn't in English. */
export const WEEKDAYS = split(
  [
    'montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonnabend|sonntag',
    'lunes|martes|miércoles|miercoles|jueves|viernes|sábado|sabado|domingo',
    'lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche',
    'lunedì|martedì|mercoledì|giovedì|venerdì|sabato|domenica',
    'segunda-feira|terça-feira|quarta-feira|quinta-feira|sexta-feira|segunda|terça|quarta|quinta|sexta',
    'maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag',
    'måndag|tisdag|onsdag|torsdag|fredag|lördag|söndag',
    'poniedziałek|wtorek|środa|środę|czwartek|piątek|sobota|sobotę|niedziela|niedzielę',
    'понедельник|вторник|среда|среду|четверг|пятница|пятницу|суббота|субботу|воскресенье',
    'pazartesi|salı|çarşamba|perşembe|cuma|cumartesi|pazar',
    'senin|selasa|rabu|kamis|jumat|sabtu|minggu',
    'thứ hai|thứ ba|thứ tư|thứ năm|thứ sáu|thứ bảy|chủ nhật',
    'सोमवार|मंगलवार|बुधवार|गुरुवार|शुक्रवार|शनिवार|रविवार',
    'الاثنين|الإثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت|الأحد',
  ].join('|'),
);

/**
 * How a part of the day places an hour from 1 to 12. `noon`: 12 is noon and 1–9 follow it. `evening`: 12 is
 * midnight. `night`: 12 is midnight and 1–5 follow it.
 */
export type DayPart = 'am' | 'pm' | 'noon' | 'evening' | 'night';

type DayParts = Readonly<Record<DayPart, string>>;

function partMap(parts: DayParts): ReadonlyMap<string, DayPart> {
  const words = new Map<string, DayPart>();
  for (const part of Object.keys(parts) as DayPart[]) {
    for (const word of split(parts[part])) words.set(fold(word).toLowerCase(), part);
  }
  return words;
}

/** Before the hour, in Korean, Japanese and Chinese: 오후 4시, 午後4時, 下午4点. */
export const PARTS_CJK = partMap({
  am: '오전|새벽|아침|午前|朝|早朝|未明|上午|早上|早晨|清晨|凌晨',
  pm: '오후|午後|下午|午后',
  noon: '낮|昼|中午',
  evening: '저녁|夕方|傍晚',
  night: '밤|夜|夜中|深夜|晚上|晚间|晚間|夜间|夜間|晚',
});

/** Before the hour, in Turkish and Hindi: akşam 8, शाम 4 बजे. */
export const PARTS_BEFORE = partMap({
  am: 'ÖÖ|sabah|öğleden önce|सुबह|तड़के|पूर्वाह्न',
  pm: 'ÖS|öğleden sonra|अपराह्न',
  noon: 'öğlen|öğle|दोपहर',
  evening: 'akşam|शाम',
  night: 'gece|रात',
});

/** After the hour, in the other languages: 4 de la tarde, 4 Uhr nachmittags, 4 giờ chiều, 4:59 مساءً. */
export const PARTS_AFTER = partMap({
  am: "in the morning|de la mañana|de la madrugada|du matin|del mattino|di mattina|matin|da manhã|da madrugada|morgens|am morgen|früh|vormittags|vorm.|am vormittag|'s ochtends|'s morgens|på morgonen|på förmiddagen|fm|rano|nad ranem|утра|pagi|dini hari|sáng|SA|ص|صباحا|في الصباح|فجرا",
  pm: "in the afternoon|de la tarde|de l'après-midi|après-midi|del pomeriggio|di pomeriggio|da tarde|nachmittags|nachm.|am nachmittag|po południu|på eftermiddagen|em|chiều|CH|م|مساء|عصرا|بعد الظهر",
  noon: "del mediodía|mittags|'s middags|дня|siang|trưa|ظهرا|w południe",
  evening: "in the evening|du soir|soir|di sera|della sera|abends|am abend|'s avonds|på kvällen|wieczorem|вечера|sore|tối|في المساء",
  night: "at night|de la noche|de la medianoche|da noite|di notte|nachts|'s nachts|på natten|w nocy|ночи|malam|đêm|ليلا",
});

/** Before an hour, and telling that the number after it is one: "pukul 16", "kl. 16", "a las 16". */
export const HOUR_MARKS = split(
  'a las|a la|desde las|às|alle ore|dalle ore|ore|pukul|pkl.|pkl|jam|kl.|kl|klockan|godz.|godz|godzinie|godziny|godzina|saat|lúc|الساعة|الساعه',
);

/** Before an hour, but before other numbers too: "um 16 Uhr", "à 16 h", "в 16:59". */
export const HOUR_LINKS = split('um|ab|bis|von|om|vanaf|tot|van|från|o|od|do|à|dès|de|vers|alle|dalle|das|as|в|с|до|от|từ|đến');

/** An hour is written before these and its minutes after them: 16h59, 16 heures 59, 16 часов 59 минут, 4 giờ 59. */
export const HOUR_UNITS = split('h|heures|horas|часов|часа|час|ч.|ч|giờ|g|uhr|uur|बजकर');

/** After a whole time: 16:59 Uhr, 16.59 uur, 16:59 hs, 4:59 बजे. */
export const TIME_UNITS = split('uhr|uur|hs|hrs|hr|बजे');

/** Hours in words after الساعة, from one to twelve: how Arabic news gives most times. */
export const ARABIC_HOURS = split(
  'الواحدة|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة|الثامنة|التاسعة|العاشرة|الحادية عشر|الثانية عشر',
).map(fold);

export const NOON = split('정오|正午|mediodía|midi|mezzogiorno|meio-dia|w południe|полдень|gün ortası|เที่ยงวัน|เที่ยงตรง|منتصف النهار');
export const MIDNIGHT = split(
  '자정|午夜|medianoche|minuit|mezzanotte|meia-noite|mitternacht|middernacht|midnatt|o północy|полночь|gece yarısı|tengah malam|nửa đêm|आधी रात|เที่ยงคืน|منتصف الليل',
);

/** Words of a date or time in the languages that write the day before the month, to tell such a text from English. */
export const DAY_FIRST_WORDS = [
  ...WEEKDAYS,
  ...split('uhr|uur|heure|heures|hora|horas|horário|ora|alle|à|giờ|ngày|tháng|tanggal|tgl|waktu|czasu|tijd|saati|zeit|MEZ|MESZ|WIB|WITA|TSI'),
];
