import { describe, expect, it } from 'vitest';
import { parseWrittenTime } from '../src/core/parse';

/** "2026-12-15 16:59 UTC+9" style summary of what was read: date (or -), time, zone (or -). */
function summary(text: string, language?: string): string {
  const result = parseWrittenTime(text, language);
  const { date, time, zone } = result.ok ? result.value : { time: undefined, zone: undefined, ...result };
  const pad = (n: number) => String(n).padStart(2, '0');
  const day = date ? `${date.year ?? '????'}-${pad(date.month)}-${pad(date.day)}` : '-';
  return `${day} ${time ? `${pad(time.hour)}:${pad(time.minute)}` : '-'} ${zone?.label ?? '-'}`;
}

type Cases = readonly (readonly [text: string, expected: string])[];

const LANGUAGES: Readonly<Record<string, Cases>> = {
  en: [
    ['Dec 15, 4.59pm GMT', '????-12-15 16:59 GMT'],
    ['15-12-2026 16:59 UTC', '2026-12-15 16:59 UTC'],
    ['4:59 in the afternoon ET', '- 16:59 ET'],
    ['15 December 1600 UTC', '????-12-15 - UTC'],
  ],
  ko: [
    ['12월 25일 오후 4:59 GMT+9', '????-12-25 16:59 UTC+9'],
    ['12월 15일 오전 10:00 PT', '????-12-15 10:00 PT'],
    ['2026년 12월 25일(금) 오후 4시 59분 KST', '2026-12-25 16:59 KST'],
    ['2026. 12. 25. 오후 4:59 KST', '2026-12-25 16:59 KST'],
    ['2026.12.25(금) 16:59 KST', '2026-12-25 16:59 KST'],
    ['26. 12. 25. 오후 4:59 KST', '2026-12-25 16:59 KST'],
    ['12/25(금) PM 4:59 KST', '????-12-25 16:59 KST'],
    ['12.25(금) 16시 KST', '????-12-25 16:00 KST'],
    ['12월 25일 낮 12시 30분 KST', '????-12-25 12:30 KST'],
    ['12월 25일 밤 12시 KST', '????-12-25 00:00 KST'],
    ['12월 25일 새벽 2시 반 KST', '????-12-25 02:30 KST'],
    ['12월 25일 오후 4~6시 KST', '????-12-25 16:00 KST'],
    ['12월 25일 저녁 7시부터 3시간 동안 진행 (KST)', '????-12-25 19:00 KST'],
    ['12월 25일 정오 KST', '????-12-25 12:00 KST'],
    ['한국시간 12월 25일 오후 5시', '????-12-25 17:00 KST'],
    ['PT 12월 25일 오전 10시, KST 12월 26일 오전 3시', '????-12-25 10:00 PT'],
    ['한국시각으로 26일 오전 3시', '- 03:00 KST'],
    ['미 동부시간 12월 25일 오후 1시(한국시간 26일 오전 3시)', '????-12-25 13:00 ET'],
    ['한국시간 26일 오전 3시(미 동부시간 25일 오후 1시)', '- 03:00 KST'],
    ['미국 태평양 표준시 기준 12월 25일 오전 10시', '????-12-25 10:00 PT'],
    ['미 동부시간 25일 오후 1시(KST 26일 오전 3시)', '- 13:00 ET'],
  ],
  ja: [
    ['12月25日 午後4:59 JST', '????-12-25 16:59 JST'],
    ['2026年12月25日(金)16時59分 JST', '2026-12-25 16:59 JST'],
    ['2026年12月25日（金）１６：５９ JST', '2026-12-25 16:59 JST'],
    ['日本時間12月25日午後4時半', '????-12-25 16:30 JST'],
    ['日本時間12月25日午前0時', '????-12-25 00:00 JST'],
    ['12/25(金) 16:59 JST', '????-12-25 16:59 JST'],
    ['12月25日 16時〜18時 JST', '????-12-25 16:00 JST'],
    ['令和8年12月25日 午後5時 JST', '2026-12-25 17:00 JST'],
    ['米国東部時間12月25日午後1時（日本時間26日午前3時）', '????-12-25 13:00 ET'],
    ['太平洋標準時 12月25日 午前10時', '????-12-25 10:00 PT'],
  ],
  'zh-hans': [
    ['12月25日 下午4:59 GMT+8', '????-12-25 16:59 UTC+8'],
    ['北京时间2026年12月25日16:59', '2026-12-25 16:59 Asia/Shanghai'],
    ['北京时间12月25日晚上8点30分', '????-12-25 20:30 Asia/Shanghai'],
    ['北京时间12月26日凌晨2点', '????-12-26 02:00 Asia/Shanghai'],
    ['12月25日（周五）下午四点半 UTC+8', '????-12-25 16:30 UTC+8'],
    ['美东时间12月25日上午10时', '????-12-25 10:00 ET'],
    ['太平洋时间12月25日上午10点', '????-12-25 10:00 PT'],
    ['12月25日中午12点 UTC+8', '????-12-25 12:00 UTC+8'],
    ['12月25日晚上12点 UTC+8', '????-12-25 00:00 UTC+8'],
  ],
  'zh-hant': [
    ['12月25日 下午4:59 GMT+8', '????-12-25 16:59 UTC+8'],
    ['台灣時間12月25日（五）晚上8點', '????-12-25 20:00 Asia/Taipei'],
    ['香港時間12月25日下午4時59分', '????-12-25 16:59 HKT'],
    ['民國115年12月25日 16:59 UTC+8', '2026-12-25 16:59 UTC+8'],
    ['十二月二十五日下午四時 UTC+8', '????-12-25 16:00 UTC+8'],
    ['美東時間12月25日上午10點', '????-12-25 10:00 ET'],
  ],
  de: [
    ['15. Dezember 2026 um 16:59 Uhr MEZ', '2026-12-15 16:59 MEZ'],
    ['Dienstag, 15.12.2026, 16.59 Uhr MEZ', '2026-12-15 16:59 MEZ'],
    ['Di., 15. Dez. um 16 Uhr MEZ', '????-12-15 16:00 MEZ'],
    ['am 15.12. um 16 Uhr MEZ', '????-12-15 16:00 MEZ'],
    ['05.12.26, 16:59 Uhr CET', '2026-12-05 16:59 CET'],
    ['um 12:00 am 15. August CET', '????-08-15 12:00 CET'],
    ['18:00 bis 20:00 Uhr MESZ', '- 18:00 MESZ'],
    ['8 Uhr abends deutscher Zeit', '- 20:00 Europe/Berlin'],
    ['15. Dezember, 10 Uhr Ostküstenzeit', '????-12-15 10:00 ET'],
    ['15. Dezember, 10 Uhr (Pazifische Zeit)', '????-12-15 10:00 PT'],
  ],
  es: [
    ['15 de diciembre de 2026 a las 16:59 CET', '2026-12-15 16:59 CET'],
    ['martes, 15 de diciembre, a las 16.59 h CET', '????-12-15 16:59 CET'],
    ['mar, 15 dic 2026, 16:59 CET', '2026-12-15 16:59 CET'],
    ['1 de enero a las 0:00 CET', '????-01-01 00:00 CET'],
    ['el martes 05/12/2026 a las 16:59 CET', '2026-12-05 16:59 CET'],
    ['el 15/12 a las 16:59 h (hora peninsular española)', '????-12-15 16:59 Europe/Madrid'],
    ['4:59 de la tarde EST', '- 16:59 EST'],
    ['a las 4 de la tarde, hora del Pacífico', '- 16:00 PT'],
  ],
  'es-419': [
    ['15 de diciembre a las 4:59 p. m. EST', '????-12-15 16:59 EST'],
    ['diciembre 15, 2026 a las 4:59 p.m. (hora del Este)', '2026-12-15 16:59 ET'],
    ['15 de diciembre, 16:59 hs, hora de Argentina', '????-12-15 16:59 ART'],
    ['15 de diciembre a las 8 de la noche, hora del centro de México', '????-12-15 20:00 America/Mexico_City'],
    ['15 de diciembre, 19:00 hora de Colombia', '????-12-15 19:00 America/Bogota'],
  ],
  fr: [
    ['15 décembre 2026 à 16h59 CET', '2026-12-15 16:59 CET'],
    ['mar. 15 déc. à 16 h 59 (heure de Paris)', '????-12-15 16:59 Europe/Paris'],
    ['1er janvier à 16 heures, heure de Paris', '????-01-01 16:00 Europe/Paris'],
    ['le 15/12/2026 à 16h CET', '2026-12-15 16:00 CET'],
    ['le 05/12 à 16h30 CET', '????-12-05 16:30 CET'],
    ['mardi 15 décembre, 16h CET', '????-12-15 16:00 CET'],
    ["15 décembre à 10 heures, heure de l'Est", '????-12-15 10:00 ET'],
    ['15 décembre à 4 h du matin HNE', '????-12-15 04:00 HNE'],
    ['le 15 décembre à midi CET', '????-12-15 12:00 CET'],
    ['de 16h à 18h CET', '- 16:00 CET'],
    ['15 décembre, 16:59 heure de Paris', '????-12-15 16:59 Europe/Paris'],
    ['à 1 heure du matin CET', '- 01:00 CET'],
    ['15 août 2026 à 20h45 CEST', '2026-08-15 20:45 CEST'],
  ],
  it: [
    ['15 dicembre 2026 alle ore 16:59 CET', '2026-12-15 16:59 CET'],
    ['martedì 15 dicembre alle 16.59 (ora italiana)', '????-12-15 16:59 Europe/Rome'],
    ['mar 15 dic 2026, ore 16 CET', '2026-12-15 16:00 CET'],
    ['1º gennaio ore 0.30 CET', '????-01-01 00:30 CET'],
    ['il 05/12/2026 alle 16:59 CET', '2026-12-05 16:59 CET'],
    ['alle 4 del pomeriggio CET', '- 16:00 CET'],
  ],
  pt: [
    ['15 de dezembro de 2026 às 16h59 WET', '2026-12-15 16:59 WET'],
    ['terça-feira, 05/12/2026, às 16:59 (hora de Lisboa)', '2026-12-05 16:59 Europe/Lisbon'],
    ['15 de dezembro às 4:59 em Lisboa WET', '????-12-15 04:59 WET'],
  ],
  'pt-br': [
    ['15 de dez. de 2026, 16:59 BRT', '2026-12-15 16:59 BRT'],
    ['15/12 às 16h (horário de Brasília)', '????-12-15 16:00 BRT'],
    ['das 16h às 18h, horário de Brasília', '- 16:00 BRT'],
    ['15 de dezembro às 8 da noite, horário de Brasília', '????-12-15 20:00 BRT'],
    ['1º de março às 16h30min BRT', '????-03-01 16:30 BRT'],
  ],
  nl: [
    ['15 december 2026 om 16.59 uur CET', '2026-12-15 16:59 CET'],
    ['dinsdag 05-12-2026 om 16:59 uur CET', '2026-12-05 16:59 CET'],
    ['15 mrt om 16 uur CET', '????-03-15 16:00 CET'],
    ["8 uur 's avonds Nederlandse tijd", '- 20:00 Europe/Amsterdam'],
  ],
  sv: [
    ['15 december 2026 kl. 16:59 CET', '2026-12-15 16:59 CET'],
    ['tisdag 15 december klockan 16.59 svensk tid', '????-12-15 16:59 Europe/Stockholm'],
    ['tis 15 dec. kl 16 CET', '????-12-15 16:00 CET'],
    ['den 15 maj kl 4:59 em CEST', '????-05-15 16:59 CEST'],
  ],
  pl: [
    ['15 grudnia 2026 o 16:59 CET', '2026-12-15 16:59 CET'],
    ['wtorek, 15 grudnia 2026 r., godz. 16.59 CET', '2026-12-15 16:59 CET'],
    ['15 gru 2026, 16:59 CET', '2026-12-15 16:59 CET'],
    ['5.12.2026 o godz. 16 czasu polskiego', '2026-12-05 16:00 Europe/Warsaw'],
    ['o 8 wieczorem CET', '- 20:00 CET'],
  ],
  ru: [
    ['15 декабря 2026 г. в 16:59 МСК', '2026-12-15 16:59 MSK'],
    ['15 декабря в 16:59 по московскому времени', '????-12-15 16:59 MSK'],
    ['вт, 15 дек. 2026 г., 16:59 мск', '2026-12-15 16:59 MSK'],
    ['15.12 в 16.59 (мск)', '????-12-15 16:59 MSK'],
    ['15 мая в 16 часов 30 минут по Москве', '????-05-15 16:30 MSK'],
    ['в 8 вечера по московскому времени', '- 20:00 MSK'],
    ['15 декабря в 10:00 по тихоокеанскому времени', '????-12-15 10:00 PT'],
  ],
  tr: [
    ["15 Aralık 2026 Salı saat 16.59'da TSİ", '2026-12-15 16:59 TSI'],
    ['15 Aralık 2026 16:59 TRT', '2026-12-15 16:59 TRT'],
    ['15 Ara Sal 16:59 TRT', '????-12-15 16:59 TRT'],
    ['05.12.2026 16:59 TRT', '2026-12-05 16:59 TRT'],
    ["Türkiye saatiyle akşam 8'de", '- 20:00 TRT'],
    ["TSİ 20.00'de (ABD Doğu saatiyle 12.00)", '- 20:00 TSI'],
    ['ÖS 4:59 TRT', '- 16:59 TRT'],
  ],
  ar: [
    ['15 ديسمبر 2026 في 4:59 م GMT+3', '2026-12-15 16:59 UTC+3'],
    ['١٥ ديسمبر ٢٠٢٦ الساعة ٤:٥٩ مساءً بتوقيت غرينتش', '2026-12-15 16:59 GMT'],
    ['الثلاثاء 15 كانون الأول 2026 الساعة 16:59 بتوقيت مكة', '2026-12-15 16:59 Asia/Riyadh'],
    ['15 ديسمبر/كانون الأول الساعة الثامنة مساءً بتوقيت القاهرة', '????-12-15 20:00 Africa/Cairo'],
    ['الساعة 10 صباحًا بتوقيت شرق الولايات المتحدة', '- 10:00 ET'],
    ['05/12/2026، 4:59 م بتوقيت السعودية', '2026-12-05 16:59 Asia/Riyadh'],
    ['الساعة 16:59 (غرينتش+3)', '- 16:59 UTC+3'],
  ],
  hi: [
    ['15 दिसंबर 2026 को शाम 4:59 बजे IST', '2026-12-15 16:59 IST'],
    ['15 दिस॰ 2026, 4:59 pm IST', '2026-12-15 16:59 IST'],
    ['१५ दिसंबर को रात ८ बजे IST', '????-12-15 20:00 IST'],
    ['भारतीय समयानुसार 15 दिसंबर को शाम साढ़े 7 बजे', '????-12-15 19:30 IST'],
    ['मंगलवार 05/12/2026 को सुबह 10 बजे IST', '2026-12-05 10:00 IST'],
    ['15 दिसंबर दोपहर 12 बजे IST', '????-12-15 12:00 IST'],
  ],
  id: [
    ['15 Desember 2026 pukul 16.59 WIB', '2026-12-15 16:59 WIB'],
    ['Selasa, 15 Des 2026, 16.59 WIB', '2026-12-15 16:59 WIB'],
    ['Selasa (05/12/2026) pukul 16.59 WITA', '2026-12-05 16:59 WITA'],
    ['15 Agustus jam 4 sore WIB', '????-08-15 16:00 WIB'],
    ['jam 8 malam waktu Indonesia Barat', '- 20:00 WIB'],
    ['pukul 10.00 waktu Indonesia Timur', '- 10:00 WIT'],
  ],
  th: [
    ['15 ธันวาคม 2569 เวลา 16:59 น. ICT', '2026-12-15 16:59 ICT'],
    ['วันอังคารที่ 15 ธันวาคม พ.ศ. 2569 เวลา 16.59 น. ตามเวลาประเทศไทย', '2026-12-15 16:59 Asia/Bangkok'],
    ['15 ธ.ค. 69 เวลา 16.59 น. ICT', '2026-12-15 16:59 ICT'],
    ['15 ธ.ค. 16.00 น. ICT', '????-12-15 16:00 ICT'],
    ['๑๕ ธันวาคม ๒๕๖๙ เวลา ๑๖.๕๙ น. ICT', '2026-12-15 16:59 ICT'],
    ['05/12/2569 เวลา 16.59 น. ICT', '2026-12-05 16:59 ICT'],
    ['15 ธันวาคม 2 ทุ่มครึ่ง เวลาไทย', '????-12-15 20:30 Asia/Bangkok'],
    ['บ่าย 3 โมง เวลาไทย', '- 15:00 Asia/Bangkok'],
    ['ตี 2 เวลาไทย', '- 02:00 Asia/Bangkok'],
  ],
  vi: [
    ['lúc 16:59 ngày 15 tháng 12 năm 2026 (giờ Việt Nam)', '2026-12-15 16:59 Asia/Ho_Chi_Minh'],
    ['16h59 ngày 05/12/2026 GMT+7', '2026-12-05 16:59 UTC+7'],
    ['16h ngày 15/12 (giờ Việt Nam)', '????-12-15 16:00 Asia/Ho_Chi_Minh'],
    ['16:59hs GMT+7', '- 16:59 UTC+7'],
    ['16:59 15 thg 12, 2026 GMT+7', '2026-12-15 16:59 UTC+7'],
    ['8 giờ tối 15/12, giờ Hà Nội', '????-12-15 20:00 Asia/Ho_Chi_Minh'],
    ['4 giờ 30 chiều GMT+7', '- 16:30 UTC+7'],
    ['lúc 16:59 giờ Việt Nam, 15/12', '????-12-15 16:59 Asia/Ho_Chi_Minh'],
    ['4:59 CH GMT+7', '- 16:59 UTC+7'],
    ['10h sáng giờ miền Đông', '- 10:00 ET'],
  ],
};

describe.each(Object.entries(LANGUAGES))('times as they are written in %s', (_, cases) => {
  it.each(cases)('%s → %s', (text, expected) => {
    expect(summary(text)).toBe(expected);
  });
});

describe('every month, as the browser writes it', () => {
  const tags = ['ko', 'ja', 'zh-Hans', 'zh-Hant', 'de', 'es', 'es-419', 'fr', 'it', 'pt-PT', 'pt-BR', 'nl', 'sv', 'pl', 'ru', 'tr', 'ar', 'hi', 'id', 'th', 'vi'];
  it.each(tags)('%s', (tag) => {
    const styles = [
      new Intl.DateTimeFormat(tag, { timeZone: 'UTC', dateStyle: 'full', timeStyle: 'short' }),
      new Intl.DateTimeFormat(tag, { timeZone: 'UTC', dateStyle: 'long', timeStyle: 'short' }),
      new Intl.DateTimeFormat(tag, { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }),
    ];
    for (const style of styles) {
      for (let month = 0; month < 12; month++) {
        for (const [day, hour, minute] of [[5, 9, 7], [15, 16, 59], [28, 0, 30]] as const) {
          const text = `${style.format(Date.UTC(2026, month, day, hour, minute))} GMT+9`;
          expect(parseWrittenTime(text), text).toMatchObject({
            value: { date: { year: 2026, month: month + 1, day }, time: { hour, minute }, zone: { offset: 540 } },
          });
        }
      }
    }
  });
});

describe('zone names that hold another one', () => {
  it.each([
    ['호주 동부 표준시 10:00', 'Australia/Sydney'],
    ['인도네시아 서부 시간 10:00', 'WIB'],
    ['멕시코 태평양 표준시 10:00', 'America/Mazatlan'],
    ['중부유럽 시간 10:00', 'CET'],
    ['澳洲中西部標準時間 10:00', 'Australia/Eucla'],
    ['10:00 hora central europea', 'CET'],
    ['10:00 hora central', 'CT'],
    ['10:00 hora de Los Ángeles', 'PT'],
    ["10:00 (heure de l'Est de l'Australie)", 'Australia/Sydney'],
    ['10:00 по восточноевропейскому времени', 'EET'],
    ['10:00 по восточному времени', 'ET'],
    ['10:00 بتوقيت الهند الصينية', '-'],
    ['10:00 giờ miền Trung Indonesia', 'WITA'],
    ['10:00 waktu Eropa Tengah', 'CET'],
  ])('%s → %s', (text, zone) => {
    expect(summary(text)).toBe(`- 10:00 ${zone}`);
  });
});

describe('what only looks like a date or a time', () => {
  it.each([
    ['The 24h stream starts at 10 AM PT', '- 10:00 PT'],
    ['Our 24/7 stream, starts in 12h', '- - -'],
    ['Jam session, 12/05/2026 10:00 AM PST in the den', '2026-12-05 10:00 PST'],
    ['10 out of 15 people joined at 10:00 PST', '- 10:00 PST'],
    ['5 des 15 participants, 10:00 CET', '- 10:00 CET'],
    ['iOS 26.2, 10:00 AM PT', '- 10:00 PT'],
    ['Alle 16 Teams spielen um 18:00 Uhr MEZ', '- 18:00 MEZ'],
    ['The 2h30 stream starts at 8 PM ET', '- 20:00 ET'],
    ['Am 5. geht es um 16 Uhr MEZ los', '- 16:00 MEZ'],
    ['4시간 동안 진행, 오후 5시 KST 시작', '- 17:00 KST'],
    ['24小时直播，北京时间20:00开始', '- 20:00 Asia/Shanghai'],
    ['Ab 16.59 EUR, 15. Dezember 10:00 MEZ', '????-12-15 10:00 MEZ'],
    ['31.02.2026 um 10 Uhr MEZ', '- 10:00 MEZ'],
  ])('%s → %s', (text, expected) => {
    expect(summary(text)).toBe(expected);
  });

  it('reads 12/05/2026 month first when nothing tells the language, day first in a text that does', () => {
    expect(summary('12/05/2026 10:00 AM PST')).toBe('2026-12-05 10:00 PST');
    expect(summary('12/05/2026 à 10h CET')).toBe('2026-05-12 10:00 CET');
  });
});

describe('a date in numbers only', () => {
  const DAY_FIRST = ['de', 'es', 'es-419', 'fr', 'it', 'pt', 'pt-br', 'nl', 'sv', 'pl', 'ru', 'tr', 'ar', 'hi', 'id', 'th', 'vi'];
  const MONTH_FIRST = ['en', 'ko', 'ja', 'zh-hans', 'zh-hant', undefined];

  it.each(DAY_FIRST)('is read day first for a reader of %s', (language) => {
    expect(summary('05/12/2026 18:00 CET', language)).toBe('2026-12-05 18:00 CET');
    expect(summary('05-12-2026 18:00 UTC+3', language)).toBe('2026-12-05 18:00 UTC+3');
    expect(summary('18:00 CET, 05/12/26', language)).toBe('2026-12-05 18:00 CET');
  });

  it.each(MONTH_FIRST)('is read month first for a reader of %s', (language) => {
    expect(summary('05/12/2026 18:00 CET', language)).toBe('2026-05-12 18:00 CET');
    expect(summary('05-12-2026 18:00 UTC+3', language)).toBe('2026-05-12 18:00 UTC+3');
  });

  it.each([
    ['05/12/2026 6:00 PM CET', '2026-05-12 18:00 CET'],
    ['05/12/2026 at 10 a.m. PT', '2026-05-12 10:00 PT'],
    ['05/12/2026 18:00 ET', '2026-05-12 18:00 ET'],
    ['05/12/2026 18:00 Central Time', '2026-05-12 18:00 CT'],
    ['05/12/2026 18:00 Pacific', '2026-05-12 18:00 PT'],
    ['05/12/2026 18:00 Central European Time', '2026-12-05 18:00 CET'],
    ['05/12/2026 18:00 Australian Eastern Time', '2026-12-05 18:00 AET'],
  ])('is read month first in an American text, whoever reads it: %s', (text, expected) => {
    for (const language of DAY_FIRST) expect(summary(text, language), language).toBe(expected);
  });

  it.each([
    ['12/15/2026 18:00 CET', 'de', '2026-12-15 18:00 CET'],
    ['15/12/2026 18:00 CET', 'en', '2026-12-15 18:00 CET'],
    ['2026-05-12 18:00 CET', 'de', '2026-05-12 18:00 CET'],
    ['05.12.2026 18:00 CET', 'en', '2026-12-05 18:00 CET'],
    ['05/12/2026 à 18h CET', 'en', '2026-12-05 18:00 CET'],
    ['v1.2.26, 18:00 CET', 'de', '- 18:00 CET'],
    ['05/12/69 16:59 ICT', 'th', '2026-12-05 16:59 ICT'],
    ['05/12/2569 16:59 ICT', 'th', '2026-12-05 16:59 ICT'],
  ])('%s for a reader of %s → %s', (text, language, expected) => {
    expect(summary(text, language)).toBe(expected);
  });
});
