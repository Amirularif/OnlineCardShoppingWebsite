import { LoginRequest, LoginResponse, RegisterRequest, User } from '../interfaces/user';
import { apiFetch, authFetch, readJson, refreshAccessToken, setAccessToken } from './apiClient';

function postJson(path: string, body: object) {
  return apiFetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

// POST /api/auth/register
export async function register(request: RegisterRequest): Promise<void> {
  await readJson(await postJson('/auth/register', request));
}

// POST /api/auth/login
export async function login(request: LoginRequest): Promise<User> {
  const data = await readJson<LoginResponse>(await postJson('/auth/login', request));
  setAccessToken(data.accessToken);
  return data.user;
}

// DELETE /api/auth/logout
export async function logout(): Promise<void> {
  await readJson(await apiFetch('/auth/logout', { method: 'DELETE' }));
  setAccessToken(null);
}

// Finds out who is logged in after a page refresh, or null if nobody is
export async function restoreSession(): Promise<User | null> {
  if (!(await refreshAccessToken())) return null;
  const data = await readJson<{ user: User }>(await authFetch('/auth/me'));
  return data.user;
}
