import type { Messages } from '../types';

const nl: Messages = {
  inputLabel: 'Tijd om om te rekenen',
  inputPlaceholder: 'bijv. Dec 15, 10:00 AM PST',
  inputHint: 'Plak de tijd zoals die in een artikel of aankondiging staat om de velden hieronder in te vullen. Je kunt ze ook zelf kiezen of aanpassen.',
  clearInput: 'Wis invoer',
  examples: 'Voorbeelden',

  dateLabel: 'Datum',
  timeLabel: 'Tijd',
  now: 'Nu',
  zoneLabel: 'Tijdzone',
  pickZone: 'Kies een tijdzone',
  commonZones: 'Veelgebruikte tijdzones',
  allZones: 'Alle tijdzones',

  recent: 'Recent',
  clearRecent: 'Wis geschiedenis',

  convertedTimes: 'Omgerekende tijden',
  addZone: 'Tijdzone toevoegen',
  followSystem: 'Volg systeem',
  moveUp: 'Omhoog',
  moveDown: 'Omlaag',
  deleteZone: 'Verwijder',
  nextDay: 'Volgende dag',
  previousDay: 'Vorige dag',
  daylightSaving: 'Zomertijd',

  assumedToday: 'Geen datum gevonden in de tekst, dus is de datum van vandaag ter plaatse gebruikt.',
  zoneFromList: 'De tekst bevat geen tijdzone, dus is de tijdzone uit de lijst gebruikt.',
  outOfSeason: '{label} geldt daar niet op deze datum, dus is de lokale tijd van die dag gebruikt.',
  otherPlaces: '{label} wordt ook op andere plaatsen gebruikt.',
  asWritten: '{offset} (zoals geschreven)',

  noTime: 'Geen tijd gevonden in de tekst. Schrijf er een zoals 10:00 AM of 18:00, of kies hem in het tijdveld.',
  noZone: 'Geen tijdzone gevonden in de tekst. Kies er een in de lijst of voeg er een toe zoals PST, ET of UTC+9.',
};

export default nl;
