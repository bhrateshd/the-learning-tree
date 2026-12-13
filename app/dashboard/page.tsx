"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DashboardProgress from "@/components/learn/DashboardProgress";
import {
  clearSession,
  getUser,
  isAuthConfigured,
  loadSession,
  signOut,
  type AuthUser,
} from "@/lib/auth";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function check() {
      if (!isAuthConfigured()) {
        setLoading(false);
        return;
      }
      const session = loadSession();
      if (!session) {
        router.replace("/login");
        return;
      }
      const current = await getUser(session.access_token);
      if (!current) {
        clearSession();
        router.replace("/login");
        return;
      }
      setUser(current);
      setLoading(false);
    }
    check();
  }, [router]);

  async function handleSignOut() {
    const session = loadSession();
    if (session) await signOut(session.access_token);
    clearSession();
    router.push("/");
  }

  if (loading) {
    return (
      <>
        <SiteHeader />
        <main className="min-h-screen bg-white px-6 py-24 text-center text-slate-500">
          Loading…
        </main>
        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Your dashboard
              </h1>
              <p className="mt-1 text-slate-600">
                {user?.email
                  ? `Signed in as ${user.email}`
                  : "Your learning hub"}
              </p>
            </div>
            {user && (
              <button
                onClick={handleSignOut}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium transition hover:bg-slate-100"
              >
                Sign out
              </button>
            )}
          </div>

          {!isAuthConfigured() && (
            <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              Authentication isn&apos;t configured. Connect Supabase to
              enable real sign-in and member accounts. See the README.
            </div>
          )}

          <DashboardProgress />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <Link
              href="/learn/linux"
              className="rounded-xl border border-slate-200 bg-white p-7 transition hover:border-blue-300 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold">Continue learning</h2>
              <p className="mt-2 text-sm text-slate-600">
                Pick up your Linux learning path where you left off.
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-blue-600">
                Open →
              </span>
            </Link>

            <Link
              href="/premium"
              className="rounded-xl border border-slate-200 bg-white p-7 transition hover:border-blue-300 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold">Advanced courses</h2>
              <p className="mt-2 text-sm text-slate-600">
                Advanced courses, downloads, projects and interview prep.
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-blue-600">
                Explore →
              </span>
            </Link>

            <Link
              href="/resources"
              className="rounded-xl border border-slate-200 bg-white p-7 transition hover:border-blue-300 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold">Resources</h2>
              <p className="mt-2 text-sm text-slate-600">
                Cheat sheets, checklists and templates to download.
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-blue-600">
                Download →
              </span>
            </Link>

            <Link
              href="/pricing"
              className="rounded-xl border border-slate-200 bg-white p-7 transition hover:border-blue-300 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold">Manage subscription</h2>
              <p className="mt-2 text-sm text-slate-600">
                See which courses are available for free.
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-blue-600">
                See pricing →
              </span>
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
