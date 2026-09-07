'use client';

import { useQuery } from '@tanstack/react-query';
import type { MatchData } from '@/lib/football-api';

export function useLiveMatches(pollInterval = 60000) {
  const { data, isLoading, error, refetch } = useQuery<MatchData>({
    queryKey: ['live-matches'],
    queryFn: async () => {
      const res = await fetch('/api/matches');
      if (!res.ok) throw new Error('API error');
      return res.json();
    },
    refetchInterval: pollInterval,
  });

  return {
    data: data ?? null,
    loading: isLoading,
    error: error ? error.message : null,
    refetch,
  };
}
