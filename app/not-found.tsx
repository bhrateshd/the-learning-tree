import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-24 text-center text-slate-900">
        <p className="font-semibold text-blue-600">404</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist or has
          moved.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
        >
          Back to Home
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
