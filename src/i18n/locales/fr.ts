import type { Messages } from '../types';

const fr: Messages = {
  inputLabel: 'Heure à convertir',
  inputPlaceholder: 'ex. : Dec 15, 10:00 AM PST',
  inputHint: "Collez l'heure telle qu'elle est écrite dans un article ou une annonce pour remplir les champs ci-dessous. Vous pouvez aussi les choisir ou les modifier vous-même.",
  clearInput: 'Effacer la saisie',
  examples: 'Exemples',

  dateLabel: 'Date',
  timeLabel: 'Heure',
  now: 'Maintenant',
  zoneLabel: 'Fuseau horaire',
  pickZone: 'Choisissez un fuseau horaire',
  commonZones: 'Fuseaux horaires courants',
  allZones: 'Tous les fuseaux horaires',

  recent: 'Récents',
  clearRecent: "Effacer l'historique",

  convertedTimes: 'Heures converties',
  addZone: 'Ajouter un fuseau horaire',
  followSystem: 'Suivre le système',
  moveUp: 'Monter',
  moveDown: 'Descendre',
  deleteZone: 'Supprimer',
  nextDay: 'Lendemain',
  previousDay: 'Veille',
  daylightSaving: "Heure d'été",

  assumedToday: 'Aucune date trouvée dans le texte : la date du jour sur place a été utilisée.',
  zoneFromList: "Le texte n'indique pas de fuseau horaire : celui choisi dans la liste a été utilisé.",
  outOfSeason: "{label} n'est pas en vigueur sur place à cette date : l'heure locale de ce jour-là a été utilisée.",
  otherPlaces: '{label} est aussi utilisé ailleurs.',
  asWritten: "{offset} (tel qu'écrit)",

  noTime: "Aucune heure trouvée dans le texte. Écrivez-en une comme 10:00 AM ou 18:00, ou choisissez-la dans le champ de l'heure.",
  noZone: 'Aucun fuseau horaire trouvé dans le texte. Choisissez-en un dans la liste ou ajoutez-en un comme PST, ET ou UTC+9.',
};

export default fr;
