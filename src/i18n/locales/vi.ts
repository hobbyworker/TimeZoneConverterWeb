import type { Messages } from '../types';

const vi: Messages = {
  inputLabel: 'Thời gian cần chuyển đổi',
  inputPlaceholder: 'VD: Dec 15, 10:00 AM PST',
  inputHint: 'Dán thời gian đúng như được viết trong bài báo hoặc thông báo để điền các ô bên dưới. Bạn cũng có thể tự chọn hoặc sửa.',
  clearInput: 'Xóa nội dung nhập',
  examples: 'Ví dụ',

  dateLabel: 'Ngày',
  timeLabel: 'Giờ',
  now: 'Bây giờ',
  zoneLabel: 'Múi giờ',
  pickZone: 'Chọn múi giờ',
  commonZones: 'Múi giờ thường dùng',
  allZones: 'Tất cả múi giờ',

  recent: 'Gần đây',
  clearRecent: 'Xóa lịch sử',

  convertedTimes: 'Kết quả chuyển đổi',
  addZone: 'Thêm múi giờ',
  followSystem: 'Theo hệ thống',
  moveUp: 'Di chuyển lên',
  moveDown: 'Di chuyển xuống',
  deleteZone: 'Xóa',
  nextDay: 'Ngày hôm sau',
  previousDay: 'Ngày hôm trước',
  daylightSaving: 'Giờ mùa hè',

  assumedToday: 'Không tìm thấy ngày trong văn bản nên đã dùng ngày hôm nay tại nơi đó.',
  zoneFromList: 'Văn bản không có múi giờ nên đã dùng múi giờ chọn trong danh sách.',
  outOfSeason: 'Nơi đó không dùng {label} vào ngày này nên đã dùng giờ địa phương của ngày hôm đó.',
  otherPlaces: '{label} cũng được dùng ở nơi khác.',
  asWritten: '{offset} (đúng như ghi)',

  noTime: 'Không tìm thấy thời gian trong văn bản. Hãy ghi thời gian như 10:00 AM hoặc 18:00, hoặc chọn ở ô giờ.',
  noZone: 'Không tìm thấy múi giờ trong văn bản. Hãy chọn trong danh sách hoặc ghi kèm múi giờ như PST, ET hoặc UTC+9.',
};

export default vi;
