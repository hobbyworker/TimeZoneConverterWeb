import type { Messages } from '../types';

const ar: Messages = {
  inputLabel: 'الوقت المراد تحويله',
  inputPlaceholder: 'مثال: Dec 15, 10:00 AM PST',
  inputHint: 'الصق الوقت كما هو مكتوب في مقال أو إعلان لتُملأ الخانات أدناه. يمكنك أيضًا اختيارها أو تعديلها بنفسك.',
  clearInput: 'مسح الإدخال',
  examples: 'أمثلة',

  dateLabel: 'التاريخ',
  timeLabel: 'الوقت',
  now: 'الآن',
  zoneLabel: 'المنطقة الزمنية',
  pickZone: 'اختر منطقة زمنية',
  commonZones: 'مناطق زمنية شائعة',
  allZones: 'كل المناطق الزمنية',

  recent: 'الأخيرة',
  clearRecent: 'مسح السجل',

  convertedTimes: 'الأوقات المحوَّلة',
  addZone: 'إضافة منطقة زمنية',
  followSystem: 'حسب النظام',
  moveUp: 'نقل لأعلى',
  moveDown: 'نقل لأسفل',
  deleteZone: 'حذف',
  nextDay: 'اليوم التالي',
  previousDay: 'اليوم السابق',
  daylightSaving: 'التوقيت الصيفي',

  assumedToday: 'لم يُعثر على تاريخ في النص، لذا استُخدم تاريخ اليوم هناك.',
  zoneFromList: 'لا يحتوي النص على منطقة زمنية، لذا استُخدمت المنطقة المختارة في القائمة.',
  outOfSeason: 'لا يُستخدم {label} هناك في هذا التاريخ، لذا استُخدم التوقيت المحلي في ذلك اليوم.',
  otherPlaces: 'يُستخدم الاختصار {label} في أماكن أخرى أيضًا.',
  asWritten: '{offset} (كما هو مكتوب)',

  noTime: 'لم يُعثر على وقت في النص. اكتب وقتًا مثل 10:00 AM أو 18:00، أو اختره في خانة الوقت.',
  noZone: 'لم يُعثر على منطقة زمنية في النص. اختر واحدة من القائمة أو أضف واحدة مثل PST أو ET أو UTC+9.',
};

export default ar;
