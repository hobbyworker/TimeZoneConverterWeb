import type { Messages } from '../types';

const th: Messages = {
  inputLabel: 'เวลาที่จะแปลง',
  inputPlaceholder: 'เช่น Dec 15, 10:00 AM PST',
  inputHint: 'วางเวลาตามที่เขียนไว้ในบทความหรือประกาศ แล้วช่องด้านล่างจะถูกกรอกให้ เลือกหรือแก้เองก็ได้',
  clearInput: 'ล้างข้อความที่ป้อน',
  examples: 'ตัวอย่าง',

  dateLabel: 'วันที่',
  timeLabel: 'เวลา',
  now: 'ตอนนี้',
  zoneLabel: 'เขตเวลา',
  pickZone: 'เลือกเขตเวลา',
  commonZones: 'เขตเวลาที่ใช้บ่อย',
  allZones: 'เขตเวลาทั้งหมด',

  recent: 'ล่าสุด',
  clearRecent: 'ล้างประวัติ',

  convertedTimes: 'ผลการแปลง',
  addZone: 'เพิ่มเขตเวลา',
  followSystem: 'ตามระบบ',
  moveUp: 'ย้ายขึ้น',
  moveDown: 'ย้ายลง',
  deleteZone: 'ลบ',
  nextDay: 'วันถัดไป',
  previousDay: 'วันก่อนหน้า',
  daylightSaving: 'เวลาออมแสง',

  assumedToday: 'ไม่พบวันที่ในข้อความ จึงใช้วันที่ของวันนี้ที่นั่น',
  zoneFromList: 'ข้อความไม่มีเขตเวลา จึงใช้เขตเวลาที่เลือกในรายการ',
  outOfSeason: 'ที่นั่นไม่ได้ใช้ {label} ในวันที่นี้ จึงใช้เวลาท้องถิ่นของวันนั้น',
  otherPlaces: 'ตัวย่อ {label} ใช้ในที่อื่นด้วย',
  asWritten: '{offset} (ตามที่เขียน)',

  noTime: 'ไม่พบเวลาในข้อความ ใส่เวลาอย่าง 10:00 AM หรือ 18:00 หรือเลือกในช่องเวลา',
  noZone: 'ไม่พบเขตเวลาในข้อความ เลือกจากรายการ หรือใส่เขตเวลาอย่าง PST, ET หรือ UTC+9',
};

export default th;
