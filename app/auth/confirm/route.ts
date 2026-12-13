import { redirect } from "next/navigation";
import { createAuthClient } from "@/lib/auth";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const tokenHash = params.get("token_hash");
  const type = params.get("type");
  const client = await createAuthClient();

  if (client && tokenHash && (type === "email" || type === "recovery")) {
    const { error } = await client.auth.verifyOtp({ token_hash: tokenHash, type });
    if (!error) redirect(type === "recovery" ? "/auth/reset-password" : "/dashboard");
  }

  redirect("/login?error=link");
}
