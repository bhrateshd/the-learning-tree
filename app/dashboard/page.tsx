import Link from "next/link";
import { redirect } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DashboardProgress from "@/components/learn/DashboardProgress";
import { logout } from "@/app/auth/actions";
import { createAuthClient, getCurrentUser } from "@/lib/auth";

export const metadata = {
  title: "Learning dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const user = await getCurrentUser(await createAuthClient());
  if (!user) redirect("/login");

  return (
    <>
      <SiteHeader signedIn />
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Your dashboard
              </h1>
              <p className="mt-1 text-slate-600">
                {user.email
                  ? `Signed in as ${user.email}`
                  : "Your learning hub"}
              </p>
            </div>
            <form action={logout}>
              <button
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium transition hover:bg-slate-100"
              >
                Sign out
              </button>
            </form>
          </div>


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
                Work through GitOps, Terraform and release engineering projects.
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
              <h2 className="text-lg font-semibold">Course access</h2>
              <p className="mt-2 text-sm text-slate-600">
                See which courses are available for free.
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-blue-600">
                View course access →
              </span>
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
