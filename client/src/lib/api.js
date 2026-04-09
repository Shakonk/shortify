import { supabase } from './supabase';

const BASE = '/api';

async function getAuthHeaders() {
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error || !session) return { 'Content-Type': 'application/json' };
    return {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${session.access_token}`,
    };
  } catch {
    return { 'Content-Type': 'application/json' };
  }
}

export async function shortenUrl(payload) {
  const headers = await getAuthHeaders();

  let res;
  try {
    res = await fetch(`${BASE}/shorten`, {
      method:  'POST',
      headers,
      body:    JSON.stringify(payload),
    });
  } catch {
    throw new Error('Cannot reach server. Is it running?');
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error(`Server error ${res.status}: empty response`);
  }

  if (!res.ok) throw new Error(data?.error || `Error ${res.status}`);
  return data;
}

export async function fetchWithAuth(url) {
  const headers = await getAuthHeaders();
  const res = await fetch(url, { headers });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data?.error || `Error ${res.status}`);
  }
  return res.json();
}