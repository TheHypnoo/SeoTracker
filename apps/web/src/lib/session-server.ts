import { createServerFn } from '@tanstack/react-start';

import { resolveServerSession } from './session-resolver';

export interface ServerSession {
  user: { id: string; email: string; name?: string } | null;
}

/**
 * Resolve the visitor's session on the server WITHOUT rotating the refresh
 * token. Calls the backend's `GET /auth/session` endpoint, which only
 * verifies the refresh JWT and looks up the user — no token rotation, no
 * Set-Cookie noise, no auth-throttle consumption.
 *
 * The access token is NOT returned here. The client receives one from the
 * `/auth/login` response and renews it transparently via the ApiClient's
 * 401 → /auth/refresh fallback when it expires (~ once every 15 minutes).
 *
 * Runs:
 *   - SSR (root route's `beforeLoad`): determines the chrome to render.
 *   - SPA navigation (RPC): re-validates the session before each route change.
 */
export const getServerSession = createServerFn({ method: 'GET' }).handler(resolveServerSession);
