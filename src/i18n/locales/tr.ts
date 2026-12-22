import type { Messages } from '../types';

const tr: Messages = {
  inputLabel: 'Dönüştürülecek saat',
  inputPlaceholder: 'örn. Dec 15, 10:00 AM PST',
  inputHint: 'Bir makalede ya da duyuruda yazıldığı gibi saati yapıştırın; aşağıdaki alanlar doldurulur. Bunları kendiniz de seçebilir ya da değiştirebilirsiniz.',
  clearInput: 'Girişi temizle',
  examples: 'Örnekler',

  dateLabel: 'Tarih',
  timeLabel: 'Saat',
  now: 'Şimdi',
  zoneLabel: 'Saat dilimi',
  pickZone: 'Saat dilimi seçin',
  commonZones: 'Sık kullanılan saat dilimleri',
  allZones: 'Tüm saat dilimleri',

  recent: 'Son kullanılanlar',
  clearRecent: 'Geçmişi temizle',

  convertedTimes: 'Dönüştürülen saatler',
  addZone: 'Saat dilimi ekle',
  followSystem: 'Sistemi İzle',
  moveUp: 'Yukarı taşı',
  moveDown: 'Aşağı taşı',
  deleteZone: 'Sil',
  nextDay: 'Ertesi gün',
  previousDay: 'Önceki gün',
  daylightSaving: 'Yaz saati',

  assumedToday: 'Metinde tarih bulunamadığından oradaki bugünün tarihi kullanıldı.',
  zoneFromList: 'Metinde saat dilimi olmadığından listede seçilen saat dilimi kullanıldı.',
  outOfSeason: '{label} bu tarihte orada kullanılmadığından o günün yerel saati kullanıldı.',
  otherPlaces: '{label} kısaltması başka yerlerde de kullanılır.',
  asWritten: '{offset} (yazıldığı gibi)',

  noTime: 'Metinde saat bulunamadı. 10:00 AM ya da 18:00 gibi bir saat yazın veya saat alanından seçin.',
  noZone: 'Metinde saat dilimi bulunamadı. Listeden seçin ya da PST, ET veya UTC+9 gibi bir saat dilimi ekleyin.',
};

export default tr;
