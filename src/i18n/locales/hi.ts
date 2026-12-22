import type { Messages } from '../types';

const hi: Messages = {
  inputLabel: 'बदलने के लिए समय',
  inputPlaceholder: 'जैसे Dec 15, 10:00 AM PST',
  inputHint: 'किसी लेख या घोषणा में लिखा समय जैसा है वैसा ही चिपकाएँ, नीचे के खाने भर जाएँगे। आप इन्हें खुद भी चुन या बदल सकते हैं।',
  clearInput: 'इनपुट मिटाएँ',
  examples: 'उदाहरण',

  dateLabel: 'तारीख',
  timeLabel: 'समय',
  now: 'अभी',
  zoneLabel: 'समय क्षेत्र',
  pickZone: 'समय क्षेत्र चुनें',
  commonZones: 'आम समय क्षेत्र',
  allZones: 'सभी समय क्षेत्र',

  recent: 'हाल के',
  clearRecent: 'इतिहास मिटाएँ',

  convertedTimes: 'बदला हुआ समय',
  addZone: 'टाइम ज़ोन जोड़ें',
  followSystem: 'सिस्टम के अनुसार',
  moveUp: 'ऊपर ले जाएँ',
  moveDown: 'नीचे ले जाएँ',
  deleteZone: 'डिलीट करें',
  nextDay: 'अगला दिन',
  previousDay: 'पिछला दिन',
  daylightSaving: 'डेलाइट सेविंग टाइम',

  assumedToday: 'पाठ में कोई तारीख नहीं मिली, इसलिए वहाँ की आज की तारीख ली गई।',
  zoneFromList: 'पाठ में समय क्षेत्र नहीं है, इसलिए सूची में चुना गया समय क्षेत्र लिया गया।',
  outOfSeason: 'इस तारीख को वहाँ {label} लागू नहीं होता, इसलिए उस दिन का स्थानीय समय लिया गया।',
  otherPlaces: '{label} दूसरी जगहों पर भी इस्तेमाल होता है।',
  asWritten: '{offset} (जैसा लिखा है)',

  noTime: 'पाठ में कोई समय नहीं मिला। 10:00 AM या 18:00 जैसा समय लिखें या समय वाले खाने में चुनें।',
  noZone: 'पाठ में कोई समय क्षेत्र नहीं मिला। सूची से चुनें या PST, ET या UTC+9 जैसा समय क्षेत्र भी लिखें।',
};

export default hi;
