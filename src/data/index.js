export const CATEGORIAS = [
  { id: 'docentes',      label: 'Docentes',      icon: '📢' },
  { id: 'funcionarios',  label: 'Funcionários',   icon: '🔧' },
  { id: 'alunos',        label: 'Alunos',         icon: '🎓' },
  { id: 'assembleia',    label: 'Assembleia',     icon: '🏛️' },
  { id: 'terceirizados', label: 'Terceirizados',  icon: '⚖️' },
];

export const GREVES = {
  docentes: [
    {
      id: 'd1', category: 'Docentes', icon: '📢',
      time: 'Ativo · Semana 4',
      title: 'Greve dos Docentes FFLCH',
      subtitle: 'São Paulo — Pauta salarial e plano de carreira',
      optA: 'Encerra', optB: 'Continua',
      odds: { a: 2.40, draw: 3.80, b: 1.55 },
      drawLabel: 'Acordo',
    },
    {
      id: 'd2', category: 'Docentes', icon: '📢',
      time: 'Ativo · Semana 2',
      title: 'Paralisação Docentes EESC',
      subtitle: 'São Carlos — Reajuste e condições de trabalho',
      optA: 'Resolve', optB: 'Escala',
      odds: { a: 1.85, draw: 3.20, b: 2.60 },
      drawLabel: 'Pauta',
    },
    {
      id: 'd3', category: 'Docentes', icon: '📢',
      time: 'Previsto · Esta semana',
      title: 'Greve ICB — Biociências',
      subtitle: 'São Paulo — Cortes orçamentários no departamento',
      optA: 'Não ocorre', optB: 'Deflagrada',
      odds: { a: 1.65, draw: 3.50, b: 2.30 },
      drawLabel: 'Parcial',
    },
  ],
  funcionarios: [
    {
      id: 'f1', category: 'Funcionários', icon: '🔧',
      time: 'Ativo · Dia 9',
      title: 'Greve Técnicos Administrativos',
      subtitle: 'USP São Paulo — SINTUSP — Piso salarial',
      optA: 'Acordo', optB: 'Mantém',
      odds: { a: 3.10, draw: 2.50, b: 1.60 },
      drawLabel: 'Negoc.',
    },
    {
      id: 'f2', category: 'Funcionários', icon: '🔧',
      time: 'Ativo · Dia 3',
      title: 'Paralisação Refeitório Central',
      subtitle: 'Butantã — Terceirizados + funcionários CLT',
      optA: 'Retorna', optB: 'Continua',
      odds: { a: 2.20, draw: 3.40, b: 1.80 },
      drawLabel: 'Acordo',
    },
  ],
  alunos: [
    {
      id: 'a1', category: 'Alunos', icon: '🎓',
      time: 'Ativo · Dia 5',
      title: 'Ocupação Prédio de Letras',
      subtitle: 'FFLCH — Contra corte de bolsas pós-graduação',
      optA: 'Desocupa', optB: 'Permanece',
      odds: { a: 1.95, draw: 4.80, b: 2.30 },
      drawLabel: 'Expande',
    },
    {
      id: 'a2', category: 'Alunos', icon: '🎓',
      time: 'Previsto · Quinta-feira',
      title: 'Greve Estudantil IFSC',
      subtitle: 'São Carlos — Solidariedade à greve dos docentes',
      optA: 'Não ocorre', optB: 'Ocorre',
      odds: { a: 2.80, draw: 3.50, b: 1.70 },
      drawLabel: 'Híbrido',
    },
  ],
  assembleia: [
    {
      id: 'as1', category: 'Assembleia', icon: '🏛️',
      time: 'Hoje · 18h — Praça do Relógio',
      title: 'Assembleia Geral USP',
      subtitle: 'Pauta: aprovação da greve geral universitária',
      optA: 'Aprova', optB: 'Rejeita',
      odds: { a: 2.10, draw: 3.80, b: 2.40 },
      drawLabel: 'Adia',
    },
    {
      id: 'as2', category: 'Assembleia', icon: '🏛️',
      time: 'Amanhã · 14h — Auditório FFLCH',
      title: 'Votação SINTUSP — Reajuste',
      subtitle: 'Proposta de 18% vs inflação acumulada de 22,4%',
      optA: 'Aprovação', optB: 'Rejeição',
      odds: { a: 1.75, draw: 2.60, b: 3.20 },
      drawLabel: 'Contra-prop.',
    },
  ],
  terceirizados: [
    {
      id: 't1', category: 'Terceirizados', icon: '⚖️',
      time: 'Ativo · Dia 12',
      title: 'Greve Limpeza e Manutenção',
      subtitle: 'Campus Butantã — COBES — Trabalhadores terceirizados',
      optA: 'Acordo parcial', optB: 'Continua',
      odds: { a: 2.90, draw: 5.20, b: 1.65 },
      drawLabel: 'Rescisão',
    },
  ],
};

// Mantém compatibilidade legada para o Hero preview
export const SPORTS_TABS = CATEGORIAS;
export const EVENTS     = GREVES;

export const LIVE_EVENTS = [
  {
    id: 'l1',
    sport: 'Assembleia · FFLCH — São Paulo',
    clock: '3ª HORA',
    teamA: { name: 'A FAVOR', score: 287, winning: true  },
    teamB: { name: 'CONTRA',  score: 193, winning: false },
    odds: { a: 1.45, draw: 4.80, b: 3.60 },
    drawLabel: 'Impasse',
  },
  {
    id: 'l2',
    sport: 'Negociação · SINTUSP × Reitoria',
    clock: '2ª RODADA',
    teamA: { name: 'PROPOSTA', score: 312, winning: false },
    teamB: { name: 'IMPASSE',  score: 489, winning: true  },
    odds: { a: 2.80, draw: 2.20, b: 3.40 },
    drawLabel: 'Nova rodada',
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
  { medal: '🥇', label: '1º Lugar',       value: 'R$ 1.500' },
  { medal: '🥈', label: '2º Lugar',       value: 'R$ 900'   },
  { medal: '🥉', label: '3º Lugar',       value: 'R$ 600'   },
  { medal: '🎖️', label: '4º – 6º Lugar',  value: 'R$ 500'   },
  { medal: '🏆', label: 'Profeta do Mês', value: 'R$ 5.000', highlight: true },
];
