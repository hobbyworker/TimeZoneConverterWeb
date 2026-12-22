import { fold } from './words';
import { zoneByLabel, type Zone } from './zones';

/**
 * The names the languages other than English give a time zone: "미 동부시간", "heure de Paris", "по московскому времени",
 * "MEZ" aside, which is a label. A name is a place beside a word for time, and only the places such texts name most
 * are here.
 */
interface ZoneName {
  /** A label of zones.ts, or an IANA name for a place without a label of its own. */
  readonly zone: string;
  /** Korean, Japanese and Chinese: before 시간, 時間 or 时间. */
  readonly cjk?: string;
  /** After a word for time, with small words between: "hora | del Este", "ora | di Roma", "بتوقيت | مكة". */
  readonly after?: string;
  /** Before one: "Ostküsten | zeit", "московскому | времени", "भारतीय | समय". */
  readonly before?: string;
  readonly thai?: string;
}

/** Where one name holds another ("호주 동부" and "동부"), the longer one comes first. */
const NAMES: readonly ZoneName[] = [
  {
    zone: 'Australia/Sydney',
    cjk: '호주\\s?동부|시드니|オーストラリア東部|シドニー|澳大利亚东部|澳洲东部|澳洲東部|悉尼|雪梨',
    after:
      "australia orientale?|este de australia|leste da austrália|est de l'australie|est australien(?:ne)?|timur australia|australia timur|miền đông (?:úc|australia)|sydney|sídney|сиднея|سيدني",
    before: 'australische ostküsten|avustralya doğu|ऑस्ट्रेलियाई पूर्वी|sydney|сиднейск\\p{L}+|सिडनी',
    thai: 'ตะวันออก(?:ของ|ใน)?ออสเตรเลีย|ซิดนีย์',
  },
  { zone: 'ACST', cjk: '호주\\s?중부|オーストラリア中部|澳大利亚中部|澳洲中部', after: 'tengah australia|australia tengah|miền trung australia|australia central' },
  { zone: 'Australia/Eucla', cjk: '호주\\s?중서부|オーストラリア中西部|澳大利亚中西部|澳洲中西部' },
  { zone: 'AWST', cjk: '호주\\s?서부|オーストラリア西部|澳大利亚西部|澳洲西部' },
  { zone: 'WIT', cjk: '인도네시아\\s?동부|동부\\s?인도네시아|インドネシア東部|印度尼西亚东部|印尼东部|印尼東部', after: 'indonesia timur|est indonésien|miền đông indonesia' },
  { zone: 'WITA', cjk: '인도네시아\\s?중부|중부\\s?인도네시아|インドネシア中部|印度尼西亚中部|印尼中部', after: 'indonesia tengah|miền trung indonesia' },
  {
    zone: 'WIB',
    cjk: '인도네시아\\s?서부|서부\\s?인도네시아|インドネシア西部|印度尼西亚西部|印尼西部|자카르타|ジャカルタ|雅加达|雅加達',
    after: 'indonesia barat|indonesia occidentale?|ouest indonésien|miền tây indonesia|jakarta',
    before: 'jakarta',
    thai: 'จาการ์ตา',
  },
  {
    zone: 'EET',
    cjk: '동유럽|東ヨーロッパ|东欧|東歐',
    after: "europa orientale?|europa del este|europe de l'est|wschodnioeuropejski\\p{L}*|eropa timur|đông âu|شرق اوروبا",
    before: 'osteuropäische[rn]?|oost-europese|östeuropeisk|doğu avrupa|восточноевропейск\\p{L}+|पूर्वी यूरोपीय',
    thai: 'ยุโรปตะวันออก',
  },
  {
    zone: 'CEST',
    cjk: '중부\\s?유럽\\s?(?:서머|하계)',
    before: 'mitteleuropäische[rn]?\\ssommer|midden-europese\\szomer|centraleuropeisk\\ssommar',
  },
  {
    zone: 'CET',
    cjk: '중부\\s?유럽|중앙\\s?유럽|中央ヨーロッパ|中欧|中歐',
    after:
      'europa centrale?|europe centrale|central europe[aiu]|centrale europea|centroeurope[aio]|środkowoeuropejski\\p{L}*|trung âu|eropa tengah|центральноевропейск\\p{L}+|وسط اوروبا',
    before: 'mitteleuropäische[rn]?|midden-europese|centraleuropeisk|orta avrupa|центральноевропейск\\p{L}+|मध्य यूरोपीय',
    thai: 'ยุโรปกลาง',
  },
  {
    zone: 'ET',
    cjk: '(?:미국?\\s?|북미\\s?)?동부|뉴욕|워싱턴|(?:米国?|アメリカ|北米)?東部|ニューヨーク|(?:美国?|美國|北美)?(?:东部|東部)|美东|美東|纽约|紐約',
    after:
      "este|costa este|oriental|leste|costa leste|est|costa est|orientale|new york|nueva york|nova york|nova iorque|washington|wschodni(?:ego|m)?|wschodnioamerykański\\p{L}*|nowojorski\\p{L}*|nowego jorku|timur|pantai timur|miền đông|bờ đông|нью-йорка|восточному|(?:ال)?شرقي|الساحل الشرقي|شرق الولايات المتحدة|نيويورك|واشنطن",
    before:
      '(?:nordamerikanische[rn]?\\s|us-|amerikanische[rn]?\\s)?ostküsten|new[- ]yorker|new york|eastern|oostkust|östnordamerikansk|amerikansk östkust|doğu|abd doğu|восточн(?:ое|ого|ому)|нью-йоркск\\p{L}+|पूर्वी|न्यूयॉर्क',
    thai: 'ตะวันออก|นิวยอร์ก',
  },
  {
    zone: 'CT',
    cjk: '(?:미국?|북미)?\\s?중부|시카고|(?:米国?|アメリカ|北米)?中部|シカゴ|(?:美国?|美國|北美)?中部|美中|芝加哥',
    after:
      'central(?! de m[eé]xico| de aus)|centrale usa|centre nord-américain|środkowoamerykański\\p{L}*|chicago|tengah|miền trung(?! tây)|чикаго|(?:ال)?مركزي|شيكاغو',
    before: '(?:nordamerikanische\\s|us-)zentral|chicago(?:er)?|central|centralnordamerikansk|(?:kuzey amerika|abd) merkezi|чикагск\\p{L}+|अमेरिकी केंद्रीय|शिकागो',
    thai: 'ตอนกลางในอเมริกาเหนือ|ชิคาโก',
  },
  {
    zone: 'MT',
    cjk: '(?:미국?|북미)?\\s?(?:산악|산지)|덴버|(?:米国?|アメリカ|北米)?山岳部?|(?:美国?|美國|北美)?山[区區地]',
    after: 'montañas? rocosas?|montaña|montanhas?|rocheuses|montagne rocciose|górski(?:ego|m)?|pegunungan|miền núi|denver|(?:ال)?جبلي|دنفر',
    before: 'rocky-mountains|mountain|denver|(?:kuzey amerika|abd) dağ|денверск\\p{L}+|अमेरिकी माउंटेन|डेनवर',
    thai: 'แถบภูเขาในอเมริกาเหนือ|เดนเวอร์',
  },
  {
    zone: 'America/Mazatlan',
    cjk: '멕시코\\s?태평양|メキシコ太平洋|墨西哥太平洋',
    after: 'pac[ií]fico (?:de m[eé]xico|mexicano|\\(messico\\))|pacifique mexicain|pasifik meksiko|thái bình dương mexico',
    before: 'mexicaanse pacific|meksika pasifik|मेक्सिकन प्रशांत',
    thai: 'แปซิฟิกเม็กซิโก',
  },
  {
    zone: 'PT',
    cjk: '(?:미국?|북미)?\\s?(?:태평양|서부)|로스앤젤레스|샌프란시스코|LA|(?:米国?|アメリカ|北米)?(?:太平洋|西部|西海岸)|ロサンゼルス|(?:美国?|美國|北美)?(?:太平洋|西部)|美西|洛杉矶|洛杉磯|旧金山|舊金山',
    after:
      'pac[ií]fico|costa oeste|pacifique|côte ouest|los [aá]ngeles|pacyficzn\\p{L}+|pasifik|thái bình dương|bờ tây|тихоокеанск\\p{L}+|(?:المحيط )?الهادئ|(?:المحيط )?الهادي(?! (?:الرسمي |الصيفي )?للمكسيك)|لوس انجلوس',
    before:
      '(?:nordamerikanische[rn]?\\s|us-|amerikanische[rn]?\\s)?westküsten|pazifische[rn]?|pacific|westkust|västnordamerikansk|los angeles|pasifik|тихоокеанск\\p{L}+|प्रशांत|पैसिफिक',
    thai: 'แปซิฟิก|ลอสแองเจลิส',
  },
  {
    zone: 'UTC',
    cjk: '협정\\s?세계|세계\\s?협정|協定世界|协调世界|世界協調|世界',
    after: 'universal(?: coordinad[ao])?|coordenad[ao] universal|universel coordonné|coordinato universale|phối hợp quốc tế|universal terkoordinasi|(?:ال)?عالمي(?: المنسق)?',
    before: 'koordinierte welt|welt|koordinerad universell',
  },
  {
    zone: 'GMT',
    cjk: '그리니치|グリニッジ|格林尼治|格林威治',
    after: 'greenwich|meridiano de greenwich|meridiano di greenwich|moyenne? de greenwich|гринвичу|غرينتش|جرينتش|غرينيتش',
    before: 'greenwich',
    thai: 'กรีนิช',
  },
  {
    zone: 'KST',
    cjk: '한국|대한민국|우리나라|서울|韓国|ソウル|韩国|韓國|首尔|首爾|南韓',
    after: 'corea(?: del sur| del sud)?|corée(?: du sud)?|coreia(?: do sul)?|seúl|séoul|seul|seoul|korea(?: selatan)?|hàn quốc|сеула|كوريا(?: الجنوبية)?|سيول',
    before: 'koreanische[rn]?|koreaanse|koreansk|sydkorea|güney kore|kore|сеульск\\p{L}+|корейск\\p{L}+|कोरियाई',
    thai: 'เกาหลี(?:ใต้)?',
  },
  {
    zone: 'JST',
    cjk: '일본|도쿄|日本|東京|东京',
    after: 'jap[oó]n|japon|giappone|giapponese|japão|toki?yo|tokio|tóquio|japonii|jepang|nhật bản|токио|японии|اليابان|طوكيو',
    before: 'japanische[rn]?|japanse|japansk|japan|japonya|токийск\\p{L}+|японск\\p{L}+|जापान(?:ी)?',
    thai: 'ญี่ปุ่น|โตเกียว',
  },
  {
    zone: 'Asia/Shanghai',
    cjk: '중국|베이징|북경|中国|中國|北京|上海',
    after: 'china|chine|cina|pek[ií]n|pékin|pechino|pequim|beijing|chin|pekin|tiongkok|trung quốc|bắc kinh|пекина|китая|الصين|بكين|بيكين',
    before: 'chinesische[rn]?|pekinger|chinese|kinesisk|çin|пекинск\\p{L}+|китайск\\p{L}+|kina|चीनी?|बीजिंग',
    thai: 'จีน|ปักกิ่ง',
  },
  { zone: 'Asia/Taipei', cjk: '대만|타이베이|台湾|台灣|臺灣|台北|臺北' },
  { zone: 'HKT', cjk: '홍콩|香港' },
  {
    zone: 'IST',
    cjk: '인도|インド|印度',
    after: 'india|inde|índia|ấn độ(?! dương)|индии|الهند(?! الصينية)',
    before: 'indische[rn]?|indisk|indien|indiase|hindistan|भारतीय(?: मानक)?|भारत',
    thai: 'อินเดีย(?!แนโพลิส)',
  },
  { zone: 'Asia/Bangkok', cjk: '태국|방콕|タイ|バンコク|泰国|泰國|曼谷', after: 'thái lan|bangkok|thailand', before: 'thailändische[rn]?', thai: '(?:ประเทศ)?ไทย|กรุงเทพ(?:ฯ)?' },
  { zone: 'Asia/Ho_Chi_Minh', cjk: '베트남|하노이|ベトナム|越南|河内|河內', after: 'việt nam|hà nội|vietnam', thai: 'เวียดนาม' },
  {
    zone: 'MSK',
    cjk: '모스크바|モスクワ|莫斯科',
    after: 'moscú|moscou|moscovo|mosca|moskiewski\\p{L}*|moskwy|moskow|moskwa|mát-xcơ-va|matxcơva|москвы|москве|московск\\p{L}+|موسكو',
    before: 'moskauer|moskou(?:se)?|moskva|moskova|московск\\p{L}+|मॉस्को',
    thai: 'มอสโก',
  },
  { zone: 'TRT', cjk: '튀르키예|터키|이스탄불|トルコ|土耳其', after: 'turqu[ií]a|turquie|turchia|turki|turcji|thổ nhĩ kỳ|турции|стамбула|تركيا|اسطنبول', before: 'türkiye|istanbul|türkische[rn]?|turkse|turkisk|turkiet', thai: 'ตุรกี' },
  {
    zone: 'Asia/Riyadh',
    cjk: '사우디(?:아라비아)?|아라비아|サウジ(?:アラビア)?|アラビア|沙特(?:阿拉伯)?|沙烏地阿拉伯|阿拉伯',
    after: 'مكة(?: المكرمة)?|السعودية|المملكة العربية السعودية|الرياض|arabia saud(?:í|ita)|arábia saudita|arabie saoudite|arab saudi',
    before: 'suudi arabistan|saudi-arabische[rn]?|सऊदी अरब',
    thai: 'ซาอุดีอาระเบีย',
  },
  { zone: 'Africa/Cairo', after: 'القاهرة|مصر|el cairo|le caire' },
  { zone: 'GST', cjk: '두바이|ドバイ|迪拜|杜拜', after: 'الامارات|ابوظبي|ابو ظبي|دبي|dubái|dubai|dubaï' },
  {
    zone: 'Europe/London',
    cjk: '영국|런던|イギリス|英国|ロンドン|英國|伦敦|倫敦',
    after: 'londres|londra|londynu|reino unido|royaume-uni|regno unito|inggris|london|luân đôn|лондона|لندن|بريطانيا',
    before: 'britische[rn]?|londoner|britse|brittisk|londra|ingiltere|лондонск\\p{L}+|ब्रिटिश|लंदन',
    thai: 'ลอนดอน|อังกฤษ',
  },
  {
    zone: 'Europe/Berlin',
    cjk: '독일|베를린|ドイツ|ベルリン|德国|德國|柏林',
    after: 'berlín|berlin|berlino|berlim|alemania|allemagne|germania|alemanha|берлина|برلين|المانيا',
    before: 'deutsche[rn]?|berliner|duitse|tysk|almanya|берлинск\\p{L}+',
  },
  {
    zone: 'Europe/Paris',
    cjk: '프랑스|파리|フランス|パリ|法国|法國|巴黎',
    after: 'paris|parís|parigi|française?|francia|frança|france|métropolitaine|prancis|pháp|парижа|باريس|فرنسا',
    before: 'pariser|franse|fransk|fransa|парижск\\p{L}+|फ़्रांस',
    thai: 'ฝรั่งเศส|ปารีส',
  },
  { zone: 'Europe/Madrid', cjk: '스페인|スペイン|西班牙', after: 'peninsular(?: española)?|española|madrid|españa|spagna|espagne|مدريد' },
  { zone: 'Europe/Rome', cjk: '이탈리아|イタリア|意大利|義大利', after: 'italiana|italia|roma|rome|italie|روما', before: 'italienische[rn]?|italiaanse' },
  { zone: 'Europe/Amsterdam', after: 'amsterdam', before: 'nederlandse|amsterdamse' },
  { zone: 'Europe/Stockholm', after: 'stockholm|estocolmo', before: 'svensk|stockholms' },
  { zone: 'Europe/Warsaw', after: 'polski\\p{L}*|warszawski\\p{L}*|varsovia|warszawy', before: 'polnische[rn]?|warschauer' },
  { zone: 'Europe/Lisbon', after: 'lisboa|portuguesa|portugal continental|portugal|lisbonne' },
  {
    zone: 'BRT',
    cjk: '브라질리아|브라질|ブラジリア|ブラジル|巴西利亚|巴西',
    after: 'bras[ií]lia|são paulo|برازيليا',
    before: 'brasília-?|brasilianische[rn]?',
  },
  { zone: 'America/Mexico_City', cjk: '멕시코시티|メキシコシティ', after: '(?:centro|central|ciudad) de m[eé]xico|m[eé]xico|cdmx|mexicana' },
  { zone: 'ART', after: 'argentina|buenos aires' },
  { zone: 'America/Bogota', after: 'colombia|colombiana|bogotá' },
  { zone: 'America/Lima', after: 'perú|peruana|lima' },
  { zone: 'CLT', after: 'chile|chilena|chile continental|santiago' },
];

type Form = 'cjk' | 'after' | 'before' | 'thai';

/** The words for time beside which a place names a zone. They are looked for first, then the places around each. */
const TIME_WORDS: Readonly<Record<Form, RegExp>> = {
  cjk: /(?:現地|현지|当地|當地)?\s?(?:시간|시각|(?:하계\s?)?표준시|서머\s?타임|時間|時刻|標準時間?|夏時間|时间|标准时间?|夏令时间?|夏令時間?|時(?!間)|时(?!间)|시(?!간|각))/gu,
  after: new RegExp(
    fold(
      '(?<![\\p{L}\\p{M}])(?:horario|horário|horas?|heures?|orario|ora|tiempo|tempo|temps|czasu|czas|czasie|waktu|giờ|времени|время|по|ب?(?:ال)?توقيت|tijd in|tid i|klockan i)(?=[\\s\':])',
    ),
    'giu',
  ),
  before: new RegExp(
    fold(
      '[-\\s]?(?:ortszeit|normalzeit|standardzeit|sommerzeit|zeit|standaardtijd|zomertijd|tijd|normaltid|sommartid|tid|(?:standart |yaz )?saati(?:yle|yla| ile)?|' +
        '(?:стандартное |летнее )?врем(?:ени|я)|(?:मानक |डेलाइट |स्टैंडर्ड )?(?:समयानुसार|समय|टाइम))(?![\\p{L}\\p{M}])',
    ),
    'giu',
  ),
  thai: /เวลา(?:ตาม)?(?:มาตรฐาน|ออมแสง|ฤดูร้อน|ท้องถิ่น|ใน|ทาง|ฝั่ง|ภาค|ของ)*\s?/gu,
};

/** The small words between "hora" and a place, one at a time. */
const SMALL = new RegExp(
  fold(
    "^[\\s':]{1,3}(?:de|del|della|dell|di|da|do|dos|das|du|des|d|l|en|la|las|los|local|locale|lokal|setempat|miền|bờ|" +
      'estándar|normale|normal|avancée|padrão|standard|standar|solare|legale|verano|verão|été|estate|musim panas|chuẩn|mùa hè|letniego|по|الرسمي|الصيفي)(?=[\\s\'])',
  ),
  'iu',
);

/** A place right before the word for time, or right after it. */
const PLACED: Readonly<Record<Form, (places: string) => string>> = {
  cjk: (places) => `(?:${places})\\s?$`,
  after: (places) => `^[\\s':]{1,3}(?:${places})(?![\\p{L}\\p{M}])`,
  before: (places) => `(?<![\\p{L}\\p{M}])(?:${places})$`,
  thai: (places) => `^(?:${places})`,
};

/** No place is written longer, with what stands beside it. */
const REACH = 40;

/** Made for a form when a text first needs it: most texts need one form, and many none. */
const made = new Map<Form, readonly (readonly [RegExp, Zone])[]>();

function placesOf(form: Form): readonly (readonly [RegExp, Zone])[] {
  let places = made.get(form);
  if (!places) {
    places = NAMES.flatMap((name) => {
      const written = name[form];
      if (!written) return [];
      return [[new RegExp(fold(PLACED[form](written)), 'iu'), zoneByLabel(name.zone) ?? { label: name.zone, iana: name.zone }] as const];
    });
    made.set(form, places);
  }
  return places;
}

/** What follows a word for time: as it is, then without its small words, one after another. */
function withoutSmallWords(text: string): readonly string[] {
  const rests = [text];
  for (let small = SMALL.exec(text); small && rests.length < 6; small = SMALL.exec(text)) {
    text = text.slice(small[0].length);
    rests.push(text);
  }
  return rests;
}

export interface FoundZone {
  readonly zone: Zone;
  readonly start: number;
  readonly end: number;
}

/** The time zones a text names in a language other than English, in the order of the text. */
export function findZoneNames(text: string): readonly FoundZone[] {
  const found: FoundZone[] = [];
  for (const form of Object.keys(TIME_WORDS) as Form[]) {
    const placeFirst = form === 'cjk' || form === 'before';
    for (const word of text.matchAll(TIME_WORDS[form])) {
      const [start, end] = [word.index, word.index + word[0].length];
      const beside = placeFirst ? [text.slice(Math.max(0, start - REACH), start)] : withoutSmallWords(text.slice(end, end + REACH));
      for (const [place, zone] of placesOf(form)) {
        const at = beside.map((part) => place.exec(part)).find(Boolean);
        if (!at) continue;
        found.push(placeFirst ? { zone, start: start - at[0].length, end } : { zone, start, end: end + at[0].length });
        break;
      }
    }
  }
  return found.sort((a, b) => a.start - b.start);
}
