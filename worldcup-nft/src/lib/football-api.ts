const FOOTBALL_API_BASE = 'https://api.football-data.org/v4';

export interface MatchTeam {
  code: string;
  name: string;
  crest: string;
}

export interface Match {
  id: number;
  date: string;
  stage: string;
  status: 'live' | 'upcoming';
  homeTeam: MatchTeam;
  awayTeam: MatchTeam;
  score: string | null;
}

export interface MatchData {
  live: Match[];
  upcoming: Match[];
  finished?: Match[];
  lastUpdated: string;
}

interface RawTeam {
  tla: string;
  name: string;
  crest: string;
}

export interface RawMatch {
  id: number;
  utcDate: string;
  stage: string;
  homeTeam: RawTeam;
  awayTeam: RawTeam;
  score: { fullTime: { home: number | null; away: number | null } };
}

async function fetchFromFootballAPI(endpoint: string) {
  const token = process.env.FOOTBALL_API_TOKEN;
  if (!token) throw new Error('FOOTBALL_API_TOKEN is not set');

  const res = await fetch(`${FOOTBALL_API_BASE}${endpoint}`, {
    headers: { 'X-Auth-Token': token },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function getWCMatches(status: string): Promise<RawMatch[]> {
  const data = await fetchFromFootballAPI(`/competitions/WC/matches?status=${status}`);
  return data.matches ?? [];
}

export function formatMatch(match: RawMatch, status: 'live' | 'upcoming'): Match {
  const { home, away } = match.score?.fullTime ?? {};
  return {
    id: match.id,
    date: match.utcDate,
    stage: match.stage,
    status,
    homeTeam: {
      code: match.homeTeam?.tla,
      name: match.homeTeam?.name,
      crest: match.homeTeam?.crest,
    },
    awayTeam: {
      code: match.awayTeam?.tla,
      name: match.awayTeam?.name,
      crest: match.awayTeam?.crest,
    },
    score: home != null ? `${home}-${away}` : null,
  };
}
