import type { Messages } from '../types';

const it: Messages = {
  inputLabel: 'Ora da convertire',
  inputPlaceholder: 'es. Dec 15, 10:00 AM PST',
  inputHint: "Incolla l'ora così come è scritta in un articolo o in un annuncio per compilare i campi qui sotto. Puoi anche sceglierli o modificarli tu.",
  clearInput: 'Cancella testo',
  examples: 'Esempi',

  dateLabel: 'Data',
  timeLabel: 'Ora',
  now: 'Adesso',
  zoneLabel: 'Fuso orario',
  pickZone: 'Scegli un fuso orario',
  commonZones: 'Fusi orari comuni',
  allZones: 'Tutti i fusi orari',

  recent: 'Recenti',
  clearRecent: 'Cancella cronologia',

  convertedTimes: 'Orari convertiti',
  addZone: 'Aggiungi fuso orario',
  followSystem: 'Come il sistema',
  moveUp: 'Sposta su',
  moveDown: 'Sposta giù',
  deleteZone: 'Elimina',
  nextDay: 'Giorno dopo',
  previousDay: 'Giorno prima',
  daylightSaving: 'Ora legale',

  assumedToday: 'Nessuna data trovata nel testo, quindi è stata usata la data di oggi sul posto.',
  zoneFromList: "Il testo non indica un fuso orario, quindi è stato usato quello scelto nell'elenco.",
  outOfSeason: "{label} non è in uso sul posto in questa data, quindi è stata usata l'ora locale di quel giorno.",
  otherPlaces: '{label} è usato anche in altri luoghi.',
  asWritten: '{offset} (come scritto)',

  noTime: "Nessun orario trovato nel testo. Scrivine uno come 10:00 AM o 18:00, oppure sceglilo nel campo dell'ora.",
  noZone: "Nessun fuso orario trovato nel testo. Sceglilo nell'elenco o aggiungine uno come PST, ET o UTC+9.",
};

export default it;
