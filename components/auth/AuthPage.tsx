import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AuthForm from "@/components/auth/AuthForm";
import { getAuthConfig } from "@/lib/auth-config";

export default function AuthPage({
  title,
  description,
  mode,
  message,
  children,
}: {
  title: string;
  description: string;
  mode: ComponentProps<typeof AuthForm>["mode"];
  message?: string;
  children?: ReactNode;
}) {
  const configured = Boolean(getAuthConfig());

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900 sm:py-20">
        <section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          {!configured && (
            <p className="mt-5 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
              Accounts are currently unavailable. You can still <Link href="/learn" className="font-semibold underline">browse the courses</Link>.
            </p>
          )}
          {message && <p role="alert" className="mt-5 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{message}</p>}
          <AuthForm configured={configured} mode={mode} />
          {children && <div className="mt-6 text-center text-sm text-slate-600">{children}</div>}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
