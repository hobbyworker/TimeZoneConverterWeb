/** Source catalog. Every other locale must define exactly these keys (checked by the type system and tests). */
const en = {
  inputLabel: 'Time to convert',
  inputPlaceholder: 'e.g. Dec 15, 10:00 AM PST',
  inputHint: 'Paste a time as an article or announcement writes it to fill in the fields below. You can also pick or change them yourself.',
  clearInput: 'Clear input',
  examples: 'Examples',

  dateLabel: 'Date',
  timeLabel: 'Time',
  now: 'Now',
  zoneLabel: 'Time zone',
  pickZone: 'Choose a time zone',
  commonZones: 'Common time zones',
  allZones: 'All time zones',

  recent: 'Recent',
  clearRecent: 'Clear history',

  convertedTimes: 'Converted times',
  addZone: 'Add a time zone',
  followSystem: 'Follow System',
  moveUp: 'Move up',
  moveDown: 'Move down',
  deleteZone: 'Delete',
  nextDay: 'Next day',
  previousDay: 'Previous day',
  daylightSaving: 'Daylight saving',

  assumedToday: "No date found in the text, so today's date there was used.",
  zoneFromList: 'The text has no time zone, so the one chosen in the list was used.',
  outOfSeason: "{label} isn't in use there on this date, so the local time there on that day was used.",
  otherPlaces: '{label} is also used in other places.',
  asWritten: '{offset} (as written)',

  noTime: 'No time found in the text. Write one such as 10:00 AM or 18:00, or pick it in the time field.',
  noZone: 'No time zone found in the text. Choose one in the list, or add one such as PST, ET or UTC+9.',
};

export default en;
