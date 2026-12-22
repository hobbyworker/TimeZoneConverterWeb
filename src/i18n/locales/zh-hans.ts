import type { Messages } from '../types';

const zhHans: Messages = {
  inputLabel: '要转换的时间',
  inputPlaceholder: '例如：Dec 15, 10:00 AM PST',
  inputHint: '粘贴文章或公告中写的时间，下方各栏会自动填好。也可以自己选择或修改。',
  clearInput: '清除输入',
  examples: '示例',

  dateLabel: '日期',
  timeLabel: '时间',
  now: '现在',
  zoneLabel: '时区',
  pickZone: '选择时区',
  commonZones: '常用时区',
  allZones: '所有时区',

  recent: '最近',
  clearRecent: '清除历史记录',

  convertedTimes: '转换结果',
  addZone: '添加时区',
  followSystem: '跟随系统',
  moveUp: '上移',
  moveDown: '下移',
  deleteZone: '删除',
  nextDay: '次日',
  previousDay: '前一天',
  daylightSaving: '夏令时',

  assumedToday: '文中未找到日期，因此按当地今天的日期计算。',
  zoneFromList: '文中没有时区，因此按列表中选择的时区计算。',
  outOfSeason: '当地在这个日期不使用 {label}，因此按当天的当地时间计算。',
  otherPlaces: '{label} 这个缩写在其他地方也有使用。',
  asWritten: '{offset}（按字面）',

  noTime: '文中未找到时间。请写上 10:00 AM 或 18:00 这样的时间，或在时间栏中选择。',
  noZone: '文中未找到时区。请在列表中选择，或写上 PST、ET 或 UTC+9 这样的时区。',
};

export default zhHans;
