import { SERVER_URL } from '../config';

// Kept in memory only, so other scripts can't read it from localStorage
let accessToken: string | null = null;
let refreshing: Promise<boolean> | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

// Calls the backend. 'include' lets the browser send and save our cookie.
export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  try {
    return await fetch(`${SERVER_URL}/api${path}`, { ...options, credentials: 'include' });
  } catch {
    throw new Error('Could not reach the server. Please try again later.');
  }
}

// Reads the JSON reply, or throws an Error with the backend's message
export async function readJson<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || 'Something went wrong. Please try again later.');
  }
  return data;
}

// Uses the refresh cookie to get a new access token. False means not logged in.
export function refreshAccessToken(): Promise<boolean> {
  if (!refreshing) {
    refreshing = (async () => {
      const response = await apiFetch('/auth/refresh', { method: 'POST' });
      if (response.status === 401) {
        setAccessToken(null);
        return false;
      }
      const data = await readJson<{ accessToken: string }>(response);
      setAccessToken(data.accessToken);
      return true;
    })().finally(() => {
      refreshing = null;
    });
  }
  return refreshing;
}

// For private endpoints: adds the access token, and refreshes it once if it expired
export async function authFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const send = () => {
    const headers = new Headers(options.headers);
    if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`);
    return apiFetch(path, { ...options, headers });
  };

  const response = await send();
  if (response.status !== 401) return response;
  return (await refreshAccessToken()) ? send() : response;
}
