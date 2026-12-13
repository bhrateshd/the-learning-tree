"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createAuthClient, getCurrentUser } from "@/lib/auth";
import { authCookieName } from "@/lib/auth-config";

type FormState = { error?: string; notice?: string };

function field(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
}

function credentials(form: FormData) {
  return {
    email: field(form, "email").trim(),
    password: field(form, "password"),
  };
}

function validEmail(email: string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const { email, password } = credentials(form);
  if (!validEmail(email) || !password || password.length > 1024) {
    return { error: "Enter a valid email address and password." };
  }
  const client = await createAuthClient();
  if (!client) return { error: "Sign-in is currently unavailable." };
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error?.code === "email_not_confirmed") {
    return { error: "Confirm your email address before signing in." };
  }
  if (error) return { error: "Could not sign in. Check your credentials and try again." };
  redirect("/dashboard");
}

export async function signup(_: FormState, form: FormData): Promise<FormState> {
  const { email, password } = credentials(form);
  const name = field(form, "name").trim();
  if (!validEmail(email) || !name || name.length > 100) {
    return { error: "Enter your name and a valid email address." };
  }
  if (password.length < 8 || password.length > 72) {
    return { error: "Choose a password between 8 and 72 characters." };
  }
  const client = await createAuthClient();
  if (!client) return { error: "Sign-up is currently unavailable." };
  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: { data: { full_name: name } },
  });
  if (error) {
    return { error: error.code === "weak_password"
      ? "Choose a stronger password and try again."
      : "Could not create an account. Please try again later." };
  }
  if (data.session) redirect("/dashboard");
  return { notice: "Check your inbox for a link to confirm your email address." };
}

export async function requestReset(_: FormState, form: FormData): Promise<FormState> {
  const email = field(form, "email").trim();
  if (!validEmail(email)) return { error: "Enter a valid email address." };
  const client = await createAuthClient();
  if (!client) return { error: "Password recovery is currently unavailable." };
  await client.auth.resetPasswordForEmail(email);
  return { notice: "If an account exists for that email, you’ll receive a password reset link." };
}

export async function updatePassword(_: FormState, form: FormData): Promise<FormState> {
  const client = await createAuthClient();
  const user = await getCurrentUser(client);
  if (!client || !user) return { error: "Open a new password reset link to continue." };
  const password = field(form, "password");
  if (password.length < 8 || password.length > 72) {
    return { error: "Choose a password between 8 and 72 characters." };
  }
  const { error } = await client.auth.updateUser({ password });
  if (error) return { error: "Could not update your password. Choose a different password and try again." };
  redirect("/dashboard");
}

export async function logout() {
  const client = await createAuthClient();
  const result = await client?.auth.signOut({ scope: "local" });
  if (!result || result.error) {
    const cookieStore = await cookies();
    for (const { name } of cookieStore.getAll()) {
      if (name === authCookieName || name.startsWith(`${authCookieName}.`) ||
          name.startsWith(`${authCookieName}-`)) {
        cookieStore.delete(name);
      }
    }
  }
  redirect("/login");
}
