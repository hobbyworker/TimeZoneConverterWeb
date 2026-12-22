import type { Messages } from '../types';

const pt: Messages = {
  inputLabel: 'Hora a converter',
  inputPlaceholder: 'p. ex.: Dec 15, 10:00 AM PST',
  inputHint: 'Cole a hora tal como está escrita num artigo ou anúncio para preencher os campos abaixo. Também pode escolhê-los ou alterá-los.',
  clearInput: 'Limpar entrada',
  examples: 'Exemplos',

  dateLabel: 'Data',
  timeLabel: 'Hora',
  now: 'Agora',
  zoneLabel: 'Fuso horário',
  pickZone: 'Escolha um fuso horário',
  commonZones: 'Fusos horários comuns',
  allZones: 'Todos os fusos horários',

  recent: 'Recentes',
  clearRecent: 'Limpar histórico',

  convertedTimes: 'Horas convertidas',
  addZone: 'Adicionar fuso horário',
  followSystem: 'Seguir o sistema',
  moveUp: 'Mover para cima',
  moveDown: 'Mover para baixo',
  deleteZone: 'Apagar',
  nextDay: 'Dia seguinte',
  previousDay: 'Dia anterior',
  daylightSaving: 'Hora de verão',

  assumedToday: 'Não foi encontrada nenhuma data no texto, por isso foi usada a data de hoje no local.',
  zoneFromList: 'O texto não indica fuso horário, por isso foi usado o escolhido na lista.',
  outOfSeason: '{label} não está em uso no local nesta data, por isso foi usada a hora local desse dia.',
  otherPlaces: '{label} também é usado noutros locais.',
  asWritten: '{offset} (tal como escrito)',

  noTime: 'Não foi encontrada nenhuma hora no texto. Escreva uma como 10:00 AM ou 18:00, ou escolha-a no campo da hora.',
  noZone: 'Não foi encontrado nenhum fuso horário no texto. Escolha um na lista ou acrescente um como PST, ET ou UTC+9.',
};

export default pt;
