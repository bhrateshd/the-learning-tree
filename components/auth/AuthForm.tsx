"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, requestReset, signup, updatePassword } from "@/app/auth/actions";

type Mode = "login" | "signup" | "forgot" | "reset";

const forms = {
  login: { action: login, label: "Sign in", pending: "Signing in…" },
  signup: { action: signup, label: "Create account", pending: "Creating account…" },
  forgot: { action: requestReset, label: "Send reset link", pending: "Sending reset link…" },
  reset: { action: updatePassword, label: "Update password", pending: "Updating password…" },
} as const;

const inputStyle = "mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600";

export default function AuthForm({ mode, configured }: { mode: Mode; configured: boolean }) {
  const { action, label, pending } = forms[mode];
  const [state, submit, busy] = useActionState(action, {});

  return (
    <form action={submit} className="mt-6 space-y-4">
      {mode === "signup" && (
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700">Name</label>
          <input id="name" name="name" autoComplete="name" required maxLength={100} className={inputStyle} />
        </div>
      )}
      {mode !== "reset" && (
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} className={inputStyle} />
        </div>
      )}
      {mode !== "forgot" && (
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-slate-700">
            {mode === "reset" ? "New password" : "Password"}
          </label>
          <input id="password" name="password" type="password" required
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            minLength={mode === "login" ? undefined : 8}
            maxLength={mode === "login" ? 1024 : 72}
            className={inputStyle}
          />
          {mode === "login" && (
            <Link href="/auth/forgot-password" className="mt-2 inline-block text-sm font-medium text-blue-700 hover:underline">Forgot password?</Link>
          )}
        </div>
      )}
      {state.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      {state.notice && <p role="status" className="rounded-lg bg-blue-50 p-3 text-sm text-blue-900">{state.notice}</p>}
      <button
        type="submit"
        disabled={busy || !configured}
        className="w-full rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? pending : label}
      </button>
    </form>
  );
}
