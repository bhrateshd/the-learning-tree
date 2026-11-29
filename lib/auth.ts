// Minimal Supabase Auth (GoTrue) client built on fetch — no SDK required.
//
// Set in your environment:
//   NEXT_PUBLIC_SUPABASE_URL       e.g. https://xxxx.supabase.co
//   NEXT_PUBLIC_SUPABASE_ANON_KEY  your project's anon public key
//
// Create a free Supabase project at https://supabase.com, enable Email
// auth, and paste the URL + anon key. Without these, the login/signup
// pages render a "not configured" notice instead of pretending to work.

export interface AuthUser {
  id: string;
  email?: string;
}

export interface AuthSession {
  access_token: string;
  refresh_token: string;
  expires_at?: number;
  user: AuthUser;
}

const SESSION_STORAGE_KEY = "tlt-auth";

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export function isAuthConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

function authHeaders(accessToken?: string): HeadersInit {
  return {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${accessToken ?? supabaseAnonKey}`,
    "Content-Type": "application/json",
  };
}

async function parseError(response: Response, fallback: string): Promise<Error> {
  try {
    const body = (await response.json()) as {
      error_description?: string;
      msg?: string;
      message?: string;
    };
    return new Error(
      body.error_description ?? body.msg ?? body.message ?? fallback,
    );
  } catch {
    return new Error(fallback);
  }
}

/** Create a new account. Supabase may require email confirmation. */
export async function signUp(
  email: string,
  password: string,
): Promise<AuthSession | null> {
  const response = await fetch(`${supabaseUrl}/auth/v1/signup`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw await parseError(response, "Could not create account.");
  }

  const data = (await response.json()) as AuthSession;
  // When email confirmation is required, no session is returned yet.
  return data.access_token ? data : null;
}

/** Sign in with email + password. */
export async function signIn(
  email: string,
  password: string,
): Promise<AuthSession> {
  const response = await fetch(
    `${supabaseUrl}/auth/v1/token?grant_type=password`,
    {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ email, password }),
    },
  );

  if (!response.ok) {
    throw await parseError(response, "Invalid email or password.");
  }

  return (await response.json()) as AuthSession;
}

/** Sign out (invalidate the refresh token server-side). */
export async function signOut(accessToken: string): Promise<void> {
  try {
    await fetch(`${supabaseUrl}/auth/v1/logout`, {
      method: "POST",
      headers: authHeaders(accessToken),
    });
  } catch {
    // Best-effort; local session is cleared regardless.
  }
}

/** Fetch the current user for an access token. Returns null if invalid. */
export async function getUser(
  accessToken: string,
): Promise<AuthUser | null> {
  const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: authHeaders(accessToken),
  });
  if (!response.ok) return null;
  return (await response.json()) as AuthUser;
}

// ---- Local session persistence (client-side only) ----

export function saveSession(session: AuthSession): void {
  window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function loadSession(): AuthSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  window.localStorage.removeItem(SESSION_STORAGE_KEY);
}
