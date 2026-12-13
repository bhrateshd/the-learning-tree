"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";
import { courses } from "@/lib/courses";

const navLinks = [
  { label: "Interview questions", href: "/interview-questions" },
  { label: "Resources", href: "/resources" },
  { label: "Pricing", href: "/pricing" },
  { label: "Advanced courses", href: "/premium" },
];

export default function SiteHeader({ signedIn: verifiedSession }: { signedIn?: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const coursesRef = useRef<HTMLDetailsElement>(null);
  const [session, setSession] = useState<{ pathname: string; signedIn: boolean }>();
  const signedIn = verifiedSession ?? (session?.pathname === pathname ? session.signedIn : undefined);
  const accountLink = signedIn === false
    ? { href: "/login", label: "Sign in" }
    : { href: "/dashboard", label: signedIn ? "Dashboard" : "Account" };
  const learnLabel = signedIn ? "Browse courses" : "Start learning";

  useEffect(() => {
    if (verifiedSession !== undefined) return;
    const controller = new AbortController();

    async function checkSession() {
      try {
        const response = await fetch("/api/auth/session", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;
        const { signedIn } = await response.json() as { signedIn: boolean };
        if (!controller.signal.aborted) setSession({ pathname, signedIn });
      } catch {
        // The neutral Account link still routes visitors to the correct page.
      }
    }

    void checkSession();
    window.addEventListener("focus", checkSession);
    return () => {
      controller.abort();
      window.removeEventListener("focus", checkSession);
    };
  }, [pathname, verifiedSession]);

  // Reset menus when the route changes (adjusting state during render).
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (coursesRef.current) coursesRef.current.open = false;
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        if (coursesRef.current) coursesRef.current.open = false;
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="hidden bg-slate-950 text-slate-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[0.72rem]">
          <p className="flex items-center gap-2">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Kubernetes path: architecture, workloads, networking &amp; operations
          </p>
          <Link
            href="/learn/kubernetes"
            className="group flex items-center gap-1.5 font-semibold text-white"
          >
            Explore Kubernetes
            <Icon
              name="arrow-right"
              size={13}
              className="transition group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="The Learning Tree home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.7)]">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21v-7M12 14 6.5 8.5M12 14l5.5-5.5" />
                <circle cx="6.5" cy="6.5" r="2.2" />
                <circle cx="17.5" cy="6.5" r="2.2" />
                <circle cx="12" cy="21" r="1.4" />
              </svg>
            </span>
            <span className="text-[1.02rem] font-bold tracking-tight text-slate-900">
              The Learning Tree
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <details ref={coursesRef} className="group relative">
              <summary className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-950">
                Learning paths
                <Icon
                  name="chevron-down"
                  size={14}
                  className="text-slate-400 transition group-open:rotate-180"
                />
              </summary>

              <div className="absolute left-1/2 top-full z-50 mt-2 w-[34rem] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.28)]">
                <div className="grid grid-cols-2 gap-1">
                  {courses.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/learn/${course.slug}`}
                      className="group/item flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${course.color.bg} ${course.color.text}`}
                      >
                        <Icon name={course.icon} size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-900 group-hover/item:text-blue-700">
                          {course.shortName}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-slate-500">
                          {course.level} · {course.duration.split("·")[0].trim()}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mt-1 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-3">
                  <span className="text-xs text-slate-500">
                    Structured paths. Real commands. Hands-on labs.
                  </span>
                  <Link
                    href="/learn"
                    className="flex items-center gap-1 text-xs font-semibold text-blue-700"
                  >
                    Browse all
                    <Icon name="arrow-right" size={13} />
                  </Link>
                </div>
              </div>
            </details>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={accountLink.href}
              className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-950 sm:block"
            >
              {accountLink.label}
            </Link>
            <Link
              href="/learn"
              className="hidden items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 sm:flex"
            >
              {learnLabel}
              <Icon name="arrow-right" size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-50 lg:hidden"
            >
              <Icon name={mobileOpen ? "x" : "menu"} size={19} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id="mobile-menu"
            className="border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="mx-auto max-h-[calc(100vh-4rem)] max-w-7xl overflow-y-auto px-4 py-5 sm:px-6">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Learning paths
              </p>
              <div className="mt-2 grid gap-1 sm:grid-cols-2">
                {courses.map((course) => (
                  <Link
                    key={course.slug}
                    href={`/learn/${course.slug}`}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition hover:bg-slate-50"
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${course.color.bg} ${course.color.text}`}
                    >
                      <Icon name={course.icon} size={16} />
                    </span>
                    <span className="text-sm font-medium text-slate-800">
                      {course.shortName}
                    </span>
                    <span className="ml-auto text-[0.65rem] text-slate-400">
                      {course.level}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-5 grid gap-1 border-t border-slate-100 pt-4">
                {[...navLinks, accountLink].map(
                  (link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-lg px-2.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                      {link.label}
                    </Link>
                  ),
                )}
              </div>

              <Link
                href="/learn"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
              >
                {learnLabel}
                <Icon name="arrow-right" size={15} />
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
