import type { Messages } from '../types';

const ko: Messages = {
  inputLabel: '변환할 시간',
  inputPlaceholder: '예: Dec 15, 10:00 AM PST',
  inputHint: '기사나 공지에 적힌 시간을 붙여 넣으면 아래 칸이 채워집니다. 칸에서 직접 고르거나 고칠 수도 있습니다.',
  clearInput: '입력 지우기',
  examples: '예시',

  dateLabel: '날짜',
  timeLabel: '시각',
  now: '지금',
  zoneLabel: '시간대',
  pickZone: '시간대를 고르세요',
  commonZones: '자주 쓰는 시간대',
  allZones: '모든 시간대',

  recent: '최근 항목',
  clearRecent: '기록 삭제',

  convertedTimes: '변환 결과',
  addZone: '시간대 추가',
  followSystem: '시스템 따름',
  moveUp: '위로 옮기기',
  moveDown: '아래로 옮기기',
  deleteZone: '삭제',
  nextDay: '다음 날',
  previousDay: '전날',
  daylightSaving: '서머타임',

  assumedToday: '글에서 날짜를 찾지 못해 그곳의 오늘 날짜로 계산했습니다.',
  zoneFromList: '글에 시간대가 없어 목록에서 고른 시간대로 계산했습니다.',
  outOfSeason: '{label} 표기는 이 날짜에 그곳에서 쓰지 않아, 그날의 현지 시간으로 계산했습니다.',
  otherPlaces: '{label} 약어는 다른 곳에서도 씁니다.',
  asWritten: '{offset} (적힌 그대로)',

  noTime: '글에서 시각을 찾지 못했습니다. 10:00 AM 이나 18:00 처럼 적거나 시각 칸에서 고르세요.',
  noZone: '글에서 시간대를 찾지 못했습니다. 시간대 목록에서 고르거나 PST · ET · UTC+9 처럼 함께 적어 주세요.',
};

export default ko;
