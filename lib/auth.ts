import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { authCookieOptions, getAuthConfig } from "@/lib/auth-config";

export async function createAuthClient() {
  const cookieStore = await cookies();
  const config = getAuthConfig();
  if (!config) return null;

  return createServerClient(config.url, config.key, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Proxy persists refreshes before a Server Component renders.
        }
      },
    },
  });
}

export async function getCurrentUser(client: Awaited<ReturnType<typeof createAuthClient>>) {
  if (!client) return null;
  const { data, error } = await client.auth.getUser();
  return error ? null : data.user;
}
