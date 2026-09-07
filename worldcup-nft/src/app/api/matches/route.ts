import { NextResponse } from 'next/server';
import { getWCMatches, formatMatch } from '@/lib/football-api';

export const revalidate = 60;

export async function GET() {
  try {
    const [liveMatches, upcomingMatches, finishedMatches] = await Promise.all([
      getWCMatches('IN_PLAY,LIVE,PAUSED'),
      getWCMatches('SCHEDULED,TIMED'),
      getWCMatches('FINISHED'),
    ]);

    const recentFinished = finishedMatches.slice(-4);

    return NextResponse.json({
      live: liveMatches.map((m) => formatMatch(m, 'live')),
      upcoming: upcomingMatches.slice(0, 8).map((m) => formatMatch(m, 'upcoming')),
      finished: recentFinished.map((m) => formatMatch(m, 'upcoming')),
      lastUpdated: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch match data', live: [], upcoming: [], finished: [] },
      { status: 500 }
    );
  }
}
