import type { Messages } from '../types';

const ja: Messages = {
  inputLabel: '変換する時刻',
  inputPlaceholder: '例: Dec 15, 10:00 AM PST',
  inputHint: '記事やお知らせに書かれた時刻を貼り付けると、下の欄が入力されます。自分で選んだり直したりすることもできます。',
  clearInput: '入力を消去',
  examples: '入力例',

  dateLabel: '日付',
  timeLabel: '時刻',
  now: '現在',
  zoneLabel: 'タイムゾーン',
  pickZone: 'タイムゾーンを選択',
  commonZones: 'よく使うタイムゾーン',
  allZones: 'すべてのタイムゾーン',

  recent: '最近の項目',
  clearRecent: '履歴を消去',

  convertedTimes: '変換結果',
  addZone: 'タイムゾーンを追加',
  followSystem: 'システムに従う',
  moveUp: '上へ移動',
  moveDown: '下へ移動',
  deleteZone: '削除',
  nextDay: '翌日',
  previousDay: '前日',
  daylightSaving: '夏時間',

  assumedToday: 'テキストに日付が見つからないため、現地の今日の日付で計算しました。',
  zoneFromList: 'テキストにタイムゾーンがないため、リストで選んだタイムゾーンで計算しました。',
  outOfSeason: '{label} はこの日付には現地で使われていないため、その日の現地時刻で計算しました。',
  otherPlaces: '{label} はほかの地域でも使われる略称です。',
  asWritten: '{offset}（表記どおり）',

  noTime: 'テキストに時刻が見つかりません。10:00 AM や 18:00 のように書くか、時刻欄で選んでください。',
  noZone: 'テキストにタイムゾーンが見つかりません。リストから選ぶか、PST・ET・UTC+9 のように書き添えてください。',
};

export default ja;
