import useSWR from 'swr';
import { fetchWithAuth } from '../lib/api';

export function useDevices(code) {
  return useSWR(
    code ? `/api/analytics/devices/${code}` : null,
    fetchWithAuth,
    { refreshInterval: 10000 }
  );
}