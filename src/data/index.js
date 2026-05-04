export const SPORTS_TABS = [
  { id: 'futebol',   label: 'Futebol',    icon: '⚽' },
  { id: 'basquete',  label: 'Basquete',   icon: '🏀' },
  { id: 'volei',     label: 'Vôlei',      icon: '🏐' },
  { id: 'atletismo', label: 'Atletismo',  icon: '🏃' },
  { id: 'natacao',   label: 'Natação',    icon: '🏊' },
];

export const EVENTS = {
  futebol: [
    {
      id: 'f1', sport: 'Futebol', time: 'Hoje 19:00',
      teamA: { abbr: 'CAA', name: 'CAASO' },
      teamB: { abbr: 'FEA', name: 'FEA' },
      odds: { a: 1.85, draw: 3.20, b: 2.10 },
    },
    {
      id: 'f2', sport: 'Futebol', time: 'Amanhã 15:00',
      teamA: { abbr: 'ICM', name: 'ICMC' },
      teamB: { abbr: 'EES', name: 'EESC' },
      odds: { a: 2.15, draw: 2.90, b: 1.75 },
    },
    {
      id: 'f3', sport: 'Futebol', time: 'Sex 18:30',
      teamA: { abbr: 'FDR', name: 'FDRP' },
      teamB: { abbr: 'IQS', name: 'IQSC' },
      odds: { a: 1.65, draw: 3.50, b: 2.40 },
    },
  ],
  basquete: [
    {
      id: 'b1', sport: 'Basquete', time: 'Hoje 20:00',
      teamA: { abbr: 'USP', name: 'USP' },
      teamB: { abbr: 'UNI', name: 'UNICAMP' },
      odds: { a: 1.90, draw: 1.55, b: 2.05 },
      drawLabel: '1X',
    },
    {
      id: 'b2', sport: 'Basquete', time: 'Quinta 19:30',
      teamA: { abbr: 'POL', name: 'POLI' },
      teamB: { abbr: 'IME', name: 'IME' },
      odds: { a: 1.70, draw: 3.80, b: 2.20 },
    },
  ],
  volei: [
    {
      id: 'v1', sport: 'Vôlei', time: 'Quarta 18:00',
      teamA: { abbr: 'IME', name: 'IME' },
      teamB: { abbr: 'POL', name: 'POLI' },
      odds: { a: 2.30, draw: 3.10, b: 1.80 },
    },
  ],
  atletismo: [
    {
      id: 'a1', sport: 'Atletismo', time: 'Sáb 09:00',
      teamA: { abbr: 'EFE', name: 'EEFE' },
      teamB: { abbr: 'FCF', name: 'FCFRP' },
      odds: { a: 1.45, draw: 4.20, b: 3.00 },
    },
  ],
  natacao: [
    {
      id: 'n1', sport: 'Natação', time: 'Dom 10:00',
      teamA: { abbr: 'EES', name: 'EESC' },
      teamB: { abbr: 'FZE', name: 'FZEA' },
      odds: { a: 1.55, draw: 3.90, b: 2.60 },
    },
  ],
};

export const LIVE_EVENTS = [
  {
    id: 'l1',
    sport: 'Futebol — Liga Interunidades',
    clock: "72'",
    teamA: { name: 'CAASO', score: 2, winning: true },
    teamB: { name: 'FEA',   score: 1, winning: false },
    odds: { a: 1.35, draw: 5.50, b: 7.20 },
  },
  {
    id: 'l2',
    sport: 'Basquete — Interunidades SP',
    clock: '3º QUARTO',
    teamA: { name: 'IME',  score: 48, winning: false },
    teamB: { name: 'POLI', score: 55, winning: true  },
    odds: { a: 3.10, draw: 1.40, b: 1.55 },
    drawLabel: 'X2',
  },
];

export const RANKING = [
  { pos: 1, initials: 'GM', name: 'Gabriel Moretti',    course: 'Eng. Civil · EESC',      wins: 34, total: 40, rate: '85%', profit: '+R$1.240' },
  { pos: 2, initials: 'LF', name: 'Larissa Figueiredo', course: 'Física · IFSC',           wins: 29, total: 35, rate: '83%', profit: '+R$980'   },
  { pos: 3, initials: 'RS', name: 'Rafael Souza',        course: 'Ciência Comp. · ICMC',   wins: 31, total: 38, rate: '82%', profit: '+R$870'   },
  { pos: 4, initials: 'AC', name: 'Ana Clara Oliveira',  course: 'Administração · FEA',    wins: 22, total: 28, rate: '79%', profit: '+R$640'   },
  { pos: 5, initials: 'PT', name: 'Pedro Takahashi',     course: 'Eng. Elétrica · POLI',   wins: 19, total: 25, rate: '76%', profit: '+R$510'   },
  { pos: 6, initials: 'MB', name: 'Mariana Braga',       course: 'Matemática · IME',       wins: 17, total: 23, rate: '74%', profit: '+R$425'   },
];

export const PRIZES = [
  { medal: '🥇', label: '1º Lugar',     value: 'R$ 1.500' },
  { medal: '🥈', label: '2º Lugar',     value: 'R$ 900'   },
  { medal: '🥉', label: '3º Lugar',     value: 'R$ 600'   },
  { medal: '🎖️', label: '4º – 6º Lugar', value: 'R$ 500'  },
  { medal: '🏆', label: 'Campeão do Mês', value: 'R$ 5.000', highlight: true },
];
