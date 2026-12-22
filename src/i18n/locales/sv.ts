import type { Messages } from '../types';

const sv: Messages = {
  inputLabel: 'Tid att räkna om',
  inputPlaceholder: 't.ex. Dec 15, 10:00 AM PST',
  inputHint: 'Klistra in tiden som den står i en artikel eller ett meddelande för att fylla i fälten nedan. Du kan också välja eller ändra dem själv.',
  clearInput: 'Rensa fältet',
  examples: 'Exempel',

  dateLabel: 'Datum',
  timeLabel: 'Tid',
  now: 'Nu',
  zoneLabel: 'Tidszon',
  pickZone: 'Välj tidszon',
  commonZones: 'Vanliga tidszoner',
  allZones: 'Alla tidszoner',

  recent: 'Senaste',
  clearRecent: 'Rensa historik',

  convertedTimes: 'Omräknade tider',
  addZone: 'Lägg till tidszon',
  followSystem: 'Följ systemet',
  moveUp: 'Flytta upp',
  moveDown: 'Flytta ned',
  deleteZone: 'Radera',
  nextDay: 'Nästa dag',
  previousDay: 'Föregående dag',
  daylightSaving: 'Sommartid',

  assumedToday: 'Inget datum hittades i texten, så dagens datum på platsen användes.',
  zoneFromList: 'Texten har ingen tidszon, så tidszonen som valts i listan användes.',
  outOfSeason: '{label} används inte där det här datumet, så den lokala tiden den dagen användes.',
  otherPlaces: '{label} används även på andra platser.',
  asWritten: '{offset} (som det står)',

  noTime: 'Ingen tid hittades i texten. Skriv en som 10:00 AM eller 18:00, eller välj den i tidsfältet.',
  noZone: 'Ingen tidszon hittades i texten. Välj en i listan eller lägg till en som PST, ET eller UTC+9.',
};

export default sv;
