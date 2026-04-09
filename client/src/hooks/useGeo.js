import useSWR from 'swr';
import { fetchWithAuth } from '../lib/api';

export function useGeo(code) {
  return useSWR(
    code ? `/api/analytics/geo/${code}` : null,
    fetchWithAuth,
    { refreshInterval: 10000 }
  );
}