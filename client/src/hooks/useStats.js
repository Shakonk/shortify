import useSWR from 'swr';
import { fetchWithAuth } from '../lib/api';

export function useStats(code) {
  return useSWR(
    code ? `/api/analytics/stats/${code}` : null,
    fetchWithAuth,
    { refreshInterval: 10000 }
  );
}