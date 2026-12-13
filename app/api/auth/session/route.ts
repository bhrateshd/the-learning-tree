import { createAuthClient, getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser(await createAuthClient());
  return Response.json(
    { signedIn: Boolean(user) },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
