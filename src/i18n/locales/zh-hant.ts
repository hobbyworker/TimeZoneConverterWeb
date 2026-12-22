import type { Messages } from '../types';

const zhHant: Messages = {
  inputLabel: '要轉換的時間',
  inputPlaceholder: '例如：Dec 15, 10:00 AM PST',
  inputHint: '貼上文章或公告中寫的時間，下方各欄就會自動填好。也可以自己選擇或修改。',
  clearInput: '清除輸入',
  examples: '範例',

  dateLabel: '日期',
  timeLabel: '時間',
  now: '現在',
  zoneLabel: '時區',
  pickZone: '選擇時區',
  commonZones: '常用時區',
  allZones: '所有時區',

  recent: '最近',
  clearRecent: '清除記錄',

  convertedTimes: '轉換結果',
  addZone: '新增時區',
  followSystem: '跟隨系統',
  moveUp: '上移',
  moveDown: '下移',
  deleteZone: '刪除',
  nextDay: '隔天',
  previousDay: '前一天',
  daylightSaving: '夏令時間',

  assumedToday: '文中找不到日期，因此以當地今天的日期計算。',
  zoneFromList: '文中沒有時區，因此以清單中選擇的時區計算。',
  outOfSeason: '當地在這個日期不使用 {label}，因此以當天的當地時間計算。',
  otherPlaces: '{label} 這個縮寫在其他地方也有使用。',
  asWritten: '{offset}（照字面）',

  noTime: '文中找不到時間。請寫上 10:00 AM 或 18:00 這樣的時間，或在時間欄中選擇。',
  noZone: '文中找不到時區。請在清單中選擇，或寫上 PST、ET 或 UTC+9 這樣的時區。',
};

export default zhHant;
