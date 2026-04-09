import useSWR from 'swr';
import { fetchWithAuth } from '../lib/api';

export function useUrls() {
  return useSWR(
    '/api/analytics/urls',
    fetchWithAuth,
    { refreshInterval: 30000 }
  );
}