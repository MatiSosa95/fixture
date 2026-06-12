export interface Player {
  id: string;
  name: string;
  number: number;
  position: 'GK' | 'DF' | 'MF' | 'FW';
  club: string;
  age: number;
  height: number;
  weight: number;
  caps: number;
  goals: number;
  assists: number;
  minutes: number;
  yellowCards: number;
  redCards: number;
  worldCupHistory: string;
}

export interface Team {
  id: string;
  name: string;
  flag: string;
  confederation: string;
  coach: string;
  fifaRanking: number;
  worldCupParticipations: number;
  bestResult: string;
  group: string;
  players: Player[];
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  time: string;
  stadium: string;
  city: string;
  group: string;
  homeScore?: number;
  awayScore?: number;
  phase: 'Group Stage' | 'Round of 16' | 'Quarter Finals' | 'Semi Finals' | 'Final';
  status: 'scheduled' | 'live' | 'finished';
}

export interface Stadium {
  id: string;
  name: string;
  city: string;
  country: 'México' | 'Canadá' | 'Estados Unidos';
  capacity: number;
  yearBuilt: number;
  matches: number;
}

export interface GroupStanding {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export const teams: Team[] = [
  {
    id: 'arg',
    name: 'Argentina',
    flag: '🇦🇷',
    confederation: 'CONMEBOL',
    coach: 'Lionel Scaloni',
    fifaRanking: 1,
    worldCupParticipations: 18,
    bestResult: 'Campeón (1978, 1986, 2022)',
    group: 'A',
    players: [
      {
        id: 'messi',
        name: 'Lionel Messi',
        number: 10,
        position: 'FW',
        club: 'Inter Miami',
        age: 38,
        height: 170,
        weight: 72,
        caps: 187,
        goals: 106,
        assists: 58,
        minutes: 15890,
        yellowCards: 8,
        redCards: 0,
        worldCupHistory: 'Qatar 2022: Campeón, 7 goles'
      },
      {
        id: 'dibu',
        name: 'Emiliano Martínez',
        number: 23,
        position: 'GK',
        club: 'Aston Villa',
        age: 33,
        height: 195,
        weight: 88,
        caps: 45,
        goals: 0,
        assists: 0,
        minutes: 4050,
        yellowCards: 3,
        redCards: 0,
        worldCupHistory: 'Qatar 2022: Campeón, Guante de Oro'
      }
    ]
  },
  {
    id: 'mex',
    name: 'México',
    flag: '🇲🇽',
    confederation: 'CONCACAF',
    coach: 'Javier Aguirre',
    fifaRanking: 12,
    worldCupParticipations: 17,
    bestResult: 'Cuartos de Final (1970, 1986)',
    group: 'A',
    players: [
      {
        id: 'ochoa',
        name: 'Guillermo Ochoa',
        number: 13,
        position: 'GK',
        club: 'Salernitana',
        age: 40,
        height: 185,
        weight: 80,
        caps: 142,
        goals: 0,
        assists: 0,
        minutes: 12780,
        yellowCards: 2,
        redCards: 0,
        worldCupHistory: '5 Mundiales, destacadas actuaciones'
      }
    ]
  },
  {
    id: 'usa',
    name: 'Estados Unidos',
    flag: '🇺🇸',
    confederation: 'CONCACAF',
    coach: 'Gregg Berhalter',
    fifaRanking: 11,
    worldCupParticipations: 11,
    bestResult: 'Tercer Lugar (1930)',
    group: 'B',
    players: []
  },
  {
    id: 'can',
    name: 'Canadá',
    flag: '🇨🇦',
    confederation: 'CONCACAF',
    coach: 'Jesse Marsch',
    fifaRanking: 40,
    worldCupParticipations: 3,
    bestResult: 'Fase de Grupos (2022)',
    group: 'B',
    players: []
  },
  {
    id: 'bra',
    name: 'Brasil',
    flag: '🇧🇷',
    confederation: 'CONMEBOL',
    coach: 'Dorival Júnior',
    fifaRanking: 5,
    worldCupParticipations: 22,
    bestResult: 'Campeón (5 veces)',
    group: 'C',
    players: []
  },
  {
    id: 'ger',
    name: 'Alemania',
    flag: '🇩🇪',
    confederation: 'UEFA',
    coach: 'Julian Nagelsmann',
    fifaRanking: 10,
    worldCupParticipations: 20,
    bestResult: 'Campeón (4 veces)',
    group: 'C',
    players: []
  },
  {
    id: 'fra',
    name: 'Francia',
    flag: '🇫🇷',
    confederation: 'UEFA',
    coach: 'Didier Deschamps',
    fifaRanking: 2,
    worldCupParticipations: 16,
    bestResult: 'Campeón (1998, 2018)',
    group: 'D',
    players: []
  },
  {
    id: 'eng',
    name: 'Inglaterra',
    flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    confederation: 'UEFA',
    coach: 'Gareth Southgate',
    fifaRanking: 4,
    worldCupParticipations: 16,
    bestResult: 'Campeón (1966)',
    group: 'D',
    players: []
  },
  {
    id: 'esp',
    name: 'España',
    flag: '🇪🇸',
    confederation: 'UEFA',
    coach: 'Luis de la Fuente',
    fifaRanking: 8,
    worldCupParticipations: 16,
    bestResult: 'Campeón (2010)',
    group: 'E',
    players: []
  },
  {
    id: 'ita',
    name: 'Italia',
    flag: '🇮🇹',
    confederation: 'UEFA',
    coach: 'Luciano Spalletti',
    fifaRanking: 9,
    worldCupParticipations: 18,
    bestResult: 'Campeón (4 veces)',
    group: 'E',
    players: []
  },
  {
    id: 'por',
    name: 'Portugal',
    flag: '🇵🇹',
    confederation: 'UEFA',
    coach: 'Roberto Martínez',
    fifaRanking: 6,
    worldCupParticipations: 9,
    bestResult: 'Tercer Lugar (1966)',
    group: 'F',
    players: []
  },
  {
    id: 'uru',
    name: 'Uruguay',
    flag: '🇺🇾',
    confederation: 'CONMEBOL',
    coach: 'Marcelo Bielsa',
    fifaRanking: 14,
    worldCupParticipations: 14,
    bestResult: 'Campeón (1930, 1950)',
    group: 'F',
    players: []
  }
];

export const stadiums: Stadium[] = [
  {
    id: 'azteca',
    name: 'Estadio Azteca',
    city: 'Ciudad de México',
    country: 'México',
    capacity: 87523,
    yearBuilt: 1966,
    matches: 8
  },
  {
    id: 'metlife',
    name: 'MetLife Stadium',
    city: 'Nueva Jersey',
    country: 'Estados Unidos',
    capacity: 82500,
    yearBuilt: 2010,
    matches: 8
  },
  {
    id: 'sofi',
    name: 'SoFi Stadium',
    city: 'Los Ángeles',
    country: 'Estados Unidos',
    capacity: 70240,
    yearBuilt: 2020,
    matches: 7
  },
  {
    id: 'att',
    name: 'AT&T Stadium',
    city: 'Arlington',
    country: 'Estados Unidos',
    capacity: 80000,
    yearBuilt: 2009,
    matches: 7
  },
  {
    id: 'bmo',
    name: 'BMO Field',
    city: 'Toronto',
    country: 'Canadá',
    capacity: 45500,
    yearBuilt: 2007,
    matches: 6
  },
  {
    id: 'bbva',
    name: 'Estadio BBVA',
    city: 'Monterrey',
    country: 'México',
    capacity: 53500,
    yearBuilt: 2015,
    matches: 6
  },
  {
    id: 'akron',
    name: 'Estadio Akron',
    city: 'Guadalajara',
    country: 'México',
    capacity: 46232,
    yearBuilt: 2010,
    matches: 5
  },
  {
    id: 'bc-place',
    name: 'BC Place',
    city: 'Vancouver',
    country: 'Canadá',
    capacity: 54500,
    yearBuilt: 1983,
    matches: 5
  }
];

export const matches: Match[] = [
  {
    id: 'm1',
    homeTeam: 'México',
    awayTeam: 'Argentina',
    date: '2026-06-11',
    time: '18:00',
    stadium: 'Estadio Azteca',
    city: 'Ciudad de México',
    group: 'A',
    phase: 'Group Stage',
    status: 'scheduled'
  },
  {
    id: 'm2',
    homeTeam: 'Estados Unidos',
    awayTeam: 'Canadá',
    date: '2026-06-12',
    time: '20:00',
    stadium: 'MetLife Stadium',
    city: 'Nueva Jersey',
    group: 'B',
    phase: 'Group Stage',
    status: 'scheduled'
  },
  {
    id: 'm3',
    homeTeam: 'Brasil',
    awayTeam: 'Alemania',
    date: '2026-06-13',
    time: '16:00',
    stadium: 'SoFi Stadium',
    city: 'Los Ángeles',
    group: 'C',
    phase: 'Group Stage',
    status: 'scheduled'
  },
  {
    id: 'm4',
    homeTeam: 'Francia',
    awayTeam: 'Inglaterra',
    date: '2026-06-14',
    time: '19:00',
    stadium: 'AT&T Stadium',
    city: 'Arlington',
    group: 'D',
    homeScore: 2,
    awayScore: 1,
    phase: 'Group Stage',
    status: 'finished'
  },
  {
    id: 'm5',
    homeTeam: 'España',
    awayTeam: 'Italia',
    date: '2026-06-15',
    time: '17:00',
    stadium: 'BMO Field',
    city: 'Toronto',
    group: 'E',
    homeScore: 1,
    awayScore: 1,
    phase: 'Group Stage',
    status: 'finished'
  },
  {
    id: 'm6',
    homeTeam: 'Portugal',
    awayTeam: 'Uruguay',
    date: '2026-06-16',
    time: '15:00',
    stadium: 'Estadio BBVA',
    city: 'Monterrey',
    group: 'F',
    phase: 'Group Stage',
    status: 'scheduled'
  }
];

export const groupStandings: Record<string, GroupStanding[]> = {
  A: [
    { team: 'Argentina', played: 2, won: 2, drawn: 0, lost: 0, goalsFor: 5, goalsAgainst: 1, goalDifference: 4, points: 6 },
    { team: 'México', played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 3, goalsAgainst: 3, goalDifference: 0, points: 3 }
  ],
  B: [
    { team: 'Estados Unidos', played: 2, won: 1, drawn: 1, lost: 0, goalsFor: 4, goalsAgainst: 2, goalDifference: 2, points: 4 },
    { team: 'Canadá', played: 2, won: 0, drawn: 1, lost: 1, goalsFor: 2, goalsAgainst: 4, goalDifference: -2, points: 1 }
  ],
  C: [
    { team: 'Brasil', played: 2, won: 2, drawn: 0, lost: 0, goalsFor: 6, goalsAgainst: 2, goalDifference: 4, points: 6 },
    { team: 'Alemania', played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 4, goalsAgainst: 3, goalDifference: 1, points: 3 }
  ],
  D: [
    { team: 'Francia', played: 2, won: 2, drawn: 0, lost: 0, goalsFor: 5, goalsAgainst: 2, goalDifference: 3, points: 6 },
    { team: 'Inglaterra', played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 4, goalsAgainst: 4, goalDifference: 0, points: 3 }
  ],
  E: [
    { team: 'España', played: 2, won: 1, drawn: 1, lost: 0, goalsFor: 3, goalsAgainst: 2, goalDifference: 1, points: 4 },
    { team: 'Italia', played: 2, won: 0, drawn: 1, lost: 1, goalsFor: 2, goalsAgainst: 3, goalDifference: -1, points: 1 }
  ],
  F: [
    { team: 'Portugal', played: 2, won: 1, drawn: 1, lost: 0, goalsFor: 4, goalsAgainst: 3, goalDifference: 1, points: 4 },
    { team: 'Uruguay', played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 3, goalsAgainst: 3, goalDifference: 0, points: 3 }
  ]
};
