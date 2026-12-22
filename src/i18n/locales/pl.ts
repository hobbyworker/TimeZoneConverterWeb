import type { Messages } from '../types';

const pl: Messages = {
  inputLabel: 'Godzina do przeliczenia',
  inputPlaceholder: 'np. Dec 15, 10:00 AM PST',
  inputHint: 'Wklej godzinę tak, jak zapisano ją w artykule lub ogłoszeniu, aby wypełnić pola poniżej. Możesz też wybrać lub zmienić je samodzielnie.',
  clearInput: 'Wyczyść pole',
  examples: 'Przykłady',

  dateLabel: 'Data',
  timeLabel: 'Godzina',
  now: 'Teraz',
  zoneLabel: 'Strefa czasowa',
  pickZone: 'Wybierz strefę czasową',
  commonZones: 'Popularne strefy czasowe',
  allZones: 'Wszystkie strefy czasowe',

  recent: 'Ostatnie',
  clearRecent: 'Wyczyść historię',

  convertedTimes: 'Przeliczony czas',
  addZone: 'Dodaj strefę czasową',
  followSystem: 'Zgodnie z systemem',
  moveUp: 'Przenieś w górę',
  moveDown: 'Przenieś w dół',
  deleteZone: 'Usuń',
  nextDay: 'Następny dzień',
  previousDay: 'Poprzedni dzień',
  daylightSaving: 'Czas letni',

  assumedToday: 'Nie znaleziono daty w tekście, więc przyjęto dzisiejszą datę w tamtym miejscu.',
  zoneFromList: 'W tekście nie ma strefy czasowej, więc przyjęto strefę wybraną z listy.',
  outOfSeason: '{label} nie obowiązuje tam w tym dniu, więc przyjęto czas lokalny z tego dnia.',
  otherPlaces: 'Skrót {label} jest używany także w innych miejscach.',
  asWritten: '{offset} (dosłownie)',

  noTime: 'Nie znaleziono godziny w tekście. Wpisz godzinę, np. 10:00 AM lub 18:00, albo wybierz ją w polu godziny.',
  noZone: 'Nie znaleziono strefy czasowej w tekście. Wybierz ją z listy lub dopisz, np. PST, ET lub UTC+9.',
};

export default pl;
