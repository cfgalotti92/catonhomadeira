export type HolidayArtId = 'natal' | 'ano-novo' | 'mensagem';

export interface HolidayArt {
  id: HolidayArtId;
  tabLabel: string;
  cardTitle: string;
  badge: string;
  summary: string;
  webp: string;
  jpg: string;
  width: number;
  height: number;
  alt: string;
  featured?: boolean;
}

export const HOLIDAY_EXPIRES_AT = '2027-01-05T00:00:00-03:00';
export const NEW_YEAR_SWITCH_AT = '2026-12-28T00:00:00-03:00';
export const HOLIDAY_SESSION_KEY = 'catonho_holiday_2026_seen';

export const holidayArts: HolidayArt[] = [
  {
    id: 'mensagem',
    tabLabel: 'Mensagem de Natal',
    cardTitle: 'Um Feliz Natal a Todos',
    badge: 'Mensagem 2026',
    summary: 'Agradecimento de toda a equipe Catonho Madeiras pela parceria em 2026.',
    webp: '/images/festas/feliz-natal.webp',
    jpg: '/images/festas/feliz-natal.jpg',
    width: 1135,
    height: 1600,
    alt: 'Cartão de Feliz Natal da equipe Catonho Madeiras agradecendo aos clientes pelos projetos em 2026 e desejando boas festas.'
  },
  {
    id: 'natal',
    tabLabel: 'Horário de Natal',
    cardTitle: 'Funcionamento no Natal',
    badge: '24/12 a 28/12',
    summary: '24/12 até 12h · Fechado em 25/12 e 26/12 · Retorno em 28/12.',
    webp: '/images/festas/horario-natal.webp',
    jpg: '/images/festas/horario-natal.jpg',
    width: 900,
    height: 1600,
    alt: 'Horário de Fim de Ano da Catonho Madeiras no Natal: 24/12 funcionando até 12h, 25/12 e 26/12 fechados, retorno das atividades em 28/12.',
    featured: true
  },
  {
    id: 'ano-novo',
    tabLabel: 'Horário de Ano Novo',
    cardTitle: 'Funcionamento no Ano Novo',
    badge: '31/12 a 04/01',
    summary: '31/12 até 12h · Fechado em 01/01 e 02/01 · Retorno em 04/01.',
    webp: '/images/festas/horario-ano-novo.webp',
    jpg: '/images/festas/horario-ano-novo.jpg',
    width: 1135,
    height: 1600,
    alt: 'Horário de Fim de Ano da Catonho Madeiras no Ano Novo: 31/12 funcionando até 12h, 01/01 e 02/01 fechados, retorno das atividades em 04/01.'
  }
];

export const holidaySectionOrder: HolidayArtId[] = ['mensagem', 'natal', 'ano-novo'];
