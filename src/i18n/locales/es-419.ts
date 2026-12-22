import type { Messages } from '../types';

const es419: Messages = {
  inputLabel: 'Hora a convertir',
  inputPlaceholder: 'p. ej., Dec 15, 10:00 AM PST',
  inputHint: 'Pega la hora tal como aparece en un artículo o un anuncio para llenar los campos de abajo. También puedes elegirlos o cambiarlos tú.',
  clearInput: 'Borrar entrada',
  examples: 'Ejemplos',

  dateLabel: 'Fecha',
  timeLabel: 'Hora',
  now: 'Ahora',
  zoneLabel: 'Zona horaria',
  pickZone: 'Elige una zona horaria',
  commonZones: 'Zonas horarias comunes',
  allZones: 'Todas las zonas horarias',

  recent: 'Recientes',
  clearRecent: 'Borrar historial',

  convertedTimes: 'Horas convertidas',
  addZone: 'Agregar zona horaria',
  followSystem: 'Seguir el sistema',
  moveUp: 'Subir',
  moveDown: 'Bajar',
  deleteZone: 'Eliminar',
  nextDay: 'Día siguiente',
  previousDay: 'Día anterior',
  daylightSaving: 'Horario de verano',

  assumedToday: 'No se encontró ninguna fecha en el texto, así que se usó la fecha de hoy allá.',
  zoneFromList: 'El texto no indica zona horaria, así que se usó la elegida en la lista.',
  outOfSeason: '{label} no se usa allá en esta fecha, así que se usó la hora local de ese día.',
  otherPlaces: '{label} también se usa en otros lugares.',
  asWritten: '{offset} (tal como está escrito)',

  noTime: 'No se encontró ninguna hora en el texto. Escribe una como 10:00 AM o 18:00, o elígela en el campo de hora.',
  noZone: 'No se encontró ninguna zona horaria en el texto. Elige una en la lista o agrega una como PST, ET o UTC+9.',
};

export default es419;
