import { createServerOnlyFn } from '@tanstack/react-start';
import { getCookie, getRequestHeader } from '@tanstack/react-start/server';

import type { ServerSession } from './session-server';

// Server-only env: absolute URL to the API. The browser-facing VITE_API_URL
// is a relative path that flows through the Nitro proxy.
const API_BASE_URL = process.env.SERVER_API_URL ?? 'http://localhost:4000/api/v1';
const REFRESH_COOKIE_NAME = import.meta.env.VITE_REFRESH_COOKIE_NAME ?? 'refresh_token';

const EMPTY: ServerSession = { user: null };

export const resolveServerSession = createServerOnlyFn(async (): Promise<ServerSession> => {
  const cookieHeader = getRequestHeader('cookie') ?? '';
  const refreshToken =
    getCookie(REFRESH_COOKIE_NAME) ?? getCookieValue(cookieHeader, REFRESH_COOKIE_NAME);
  if (!refreshToken) {
    return EMPTY;
  }

  // Forward the entire incoming Cookie header so the API receives the
  // refresh_token (HttpOnly) it needs to validate the session.
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/auth/session`, {
      headers: { cookie: cookieHeader },
      method: 'GET',
    });
  } catch {
    return EMPTY;
  }

  if (!response.ok) {
    return EMPTY;
  }

  let user: NonNullable<ServerSession['user']>;
  try {
    user = (await response.json()) as NonNullable<ServerSession['user']>;
  } catch {
    return EMPTY;
  }
  if (!user?.id) {
    return EMPTY;
  }

  return { user };
});

function getCookieValue(cookieHeader: string, name: string) {
  const cookies = cookieHeader.split(';');
  for (const cookie of cookies) {
    const [rawName, ...rawValue] = cookie.trim().split('=');
    if (rawName === name) {
      return decodeURIComponent(rawValue.join('='));
    }
  }
  return undefined;
}
