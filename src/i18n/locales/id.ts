import type { Messages } from '../types';

const id: Messages = {
  inputLabel: 'Waktu yang dikonversi',
  inputPlaceholder: 'mis. Dec 15, 10:00 AM PST',
  inputHint: 'Tempel waktu seperti yang tertulis di artikel atau pengumuman untuk mengisi kolom di bawah. Anda juga bisa memilih atau mengubahnya sendiri.',
  clearInput: 'Hapus input',
  examples: 'Contoh',

  dateLabel: 'Tanggal',
  timeLabel: 'Waktu',
  now: 'Sekarang',
  zoneLabel: 'Zona waktu',
  pickZone: 'Pilih zona waktu',
  commonZones: 'Zona waktu umum',
  allZones: 'Semua zona waktu',

  recent: 'Terbaru',
  clearRecent: 'Hapus riwayat',

  convertedTimes: 'Hasil konversi',
  addZone: 'Tambah zona waktu',
  followSystem: 'Ikuti Sistem',
  moveUp: 'Pindah ke atas',
  moveDown: 'Pindah ke bawah',
  deleteZone: 'Hapus',
  nextDay: 'Hari berikutnya',
  previousDay: 'Hari sebelumnya',
  daylightSaving: 'Waktu musim panas',

  assumedToday: 'Tanggal tidak ditemukan di teks, jadi tanggal hari ini di sana yang dipakai.',
  zoneFromList: 'Teks tidak mencantumkan zona waktu, jadi zona yang dipilih di daftar yang dipakai.',
  outOfSeason: '{label} tidak berlaku di sana pada tanggal ini, jadi waktu setempat pada hari itu yang dipakai.',
  otherPlaces: '{label} juga dipakai di tempat lain.',
  asWritten: '{offset} (sesuai tulisan)',

  noTime: 'Waktu tidak ditemukan di teks. Tulis waktu seperti 10:00 AM atau 18:00, atau pilih di kolom waktu.',
  noZone: 'Zona waktu tidak ditemukan di teks. Pilih di daftar, atau tambahkan zona seperti PST, ET, atau UTC+9.',
};

export default id;
