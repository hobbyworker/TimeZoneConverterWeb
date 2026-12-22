import type { Messages } from '../types';

const de: Messages = {
  inputLabel: 'Umzurechnende Uhrzeit',
  inputPlaceholder: 'z. B. Dec 15, 10:00 AM PST',
  inputHint: 'Füge die Uhrzeit so ein, wie sie in einem Artikel oder einer Ankündigung steht, um die Felder unten auszufüllen. Du kannst sie auch selbst wählen oder ändern.',
  clearInput: 'Eingabe löschen',
  examples: 'Beispiele',

  dateLabel: 'Datum',
  timeLabel: 'Uhrzeit',
  now: 'Jetzt',
  zoneLabel: 'Zeitzone',
  pickZone: 'Zeitzone wählen',
  commonZones: 'Häufige Zeitzonen',
  allZones: 'Alle Zeitzonen',

  recent: 'Zuletzt',
  clearRecent: 'Verlauf löschen',

  convertedTimes: 'Umgerechnete Uhrzeiten',
  addZone: 'Zeitzone hinzufügen',
  followSystem: 'Wie System',
  moveUp: 'Nach oben',
  moveDown: 'Nach unten',
  deleteZone: 'Löschen',
  nextDay: 'Folgetag',
  previousDay: 'Vortag',
  daylightSaving: 'Sommerzeit',

  assumedToday: 'Kein Datum im Text gefunden, daher wurde das heutige Datum vor Ort verwendet.',
  zoneFromList: 'Der Text nennt keine Zeitzone, daher wurde die in der Liste gewählte verwendet.',
  outOfSeason: '{label} gilt dort an diesem Datum nicht, daher wurde die Ortszeit an diesem Tag verwendet.',
  otherPlaces: '{label} wird auch an anderen Orten verwendet.',
  asWritten: '{offset} (wie angegeben)',

  noTime: 'Keine Uhrzeit im Text gefunden. Schreib eine wie 10:00 AM oder 18:00 oder wähle sie im Feld Uhrzeit.',
  noZone: 'Keine Zeitzone im Text gefunden. Wähle eine in der Liste oder gib eine wie PST, ET oder UTC+9 an.',
};

export default de;
