import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { createAuthClient, getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin",
  description: "Admin area for The Learning Tree.",
  robots: { index: false, follow: false },
};

const todo = [
  {
    title: "Content",
    description:
      "Publish and organise courses, lessons and downloadable resources.",
  },
  {
    title: "Customers",
    description:
      "View members, subscriptions and purchases.",
  },
  {
    title: "Payments",
    description:
      "Review revenue, refunds and payouts in your Stripe dashboard.",
  },
];

export default async function AdminPage() {
  const user = await getCurrentUser(await createAuthClient());
  if (!user) redirect("/login");
  if (user.app_metadata.role !== "admin") notFound();

  return (
    <>
      <SiteHeader signedIn />
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <p className="font-semibold text-blue-600">ADMIN</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            Admin dashboard
          </h1>
          <p className="mt-3 text-slate-600">
            Course content is managed in the repository. Review billing activity
            in your{" "}
            <a
              href="https://dashboard.stripe.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              Stripe dashboard
            </a>
            .
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {todo.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <h2 className="font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
