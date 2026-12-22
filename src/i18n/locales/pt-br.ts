import type { Messages } from '../types';

const ptBr: Messages = {
  inputLabel: 'Horário a converter',
  inputPlaceholder: 'ex.: Dec 15, 10:00 AM PST',
  inputHint: 'Cole o horário do jeito que está escrito em uma matéria ou um anúncio para preencher os campos abaixo. Você também pode escolher ou alterar esses campos.',
  clearInput: 'Limpar entrada',
  examples: 'Exemplos',

  dateLabel: 'Data',
  timeLabel: 'Horário',
  now: 'Agora',
  zoneLabel: 'Fuso horário',
  pickZone: 'Escolha um fuso horário',
  commonZones: 'Fusos horários comuns',
  allZones: 'Todos os fusos horários',

  recent: 'Recentes',
  clearRecent: 'Limpar histórico',

  convertedTimes: 'Horários convertidos',
  addZone: 'Adicionar fuso horário',
  followSystem: 'Seguir o sistema',
  moveUp: 'Mover para cima',
  moveDown: 'Mover para baixo',
  deleteZone: 'Apagar',
  nextDay: 'Dia seguinte',
  previousDay: 'Dia anterior',
  daylightSaving: 'Horário de verão',

  assumedToday: 'Nenhuma data encontrada no texto, então foi usada a data de hoje no local.',
  zoneFromList: 'O texto não indica fuso horário, então foi usado o escolhido na lista.',
  outOfSeason: '{label} não é usado no local nesta data, então foi usado o horário local daquele dia.',
  otherPlaces: '{label} também é usado em outros lugares.',
  asWritten: '{offset} (como está escrito)',

  noTime: 'Nenhum horário encontrado no texto. Escreva um como 10:00 AM ou 18:00, ou escolha no campo de horário.',
  noZone: 'Nenhum fuso horário encontrado no texto. Escolha um na lista ou adicione um como PST, ET ou UTC+9.',
};

export default ptBr;
