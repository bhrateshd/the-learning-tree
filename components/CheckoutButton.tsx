"use client";

import { useState } from "react";

interface CheckoutButtonProps {
  planId: string;
  label: string;
  className?: string;
}

export default function CheckoutButton({
  planId,
  label,
  className,
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);

    try {
      // Attach the signed-in user's email if a session exists (optional).
      let email: string | null = null;
      try {
        const raw = window.localStorage.getItem("tlt-auth");
        if (raw) {
          const session = JSON.parse(raw) as { user?: { email?: string } };
          email = session.user?.email ?? null;
        }
      } catch {
        // ignore malformed local session
      }

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(email ? { "x-user-email": email } : {}),
        },
        body: JSON.stringify({ planId }),
      });

      const data = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !data.url) {
        setError(
          data.error ??
            "Could not start checkout. Please try again in a moment.",
        );
        return;
      }

      window.location.href = data.url;
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className={
          className ??
          "w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        }
      >
        {loading ? "Redirecting to checkout…" : label}
      </button>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
