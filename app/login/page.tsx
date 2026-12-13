import Link from "next/link";
import AuthPage from "@/components/auth/AuthPage";

export const metadata = { title: "Sign in", robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  return (
    <AuthPage
      title="Welcome back"
      description="Sign in to open your learning dashboard."
      mode="login"
      message={error === "link" ? "This link has expired or already been used. Sign in or request a new reset link." : undefined}
    >
      New to The Learning Tree?{" "}
      <Link href="/signup" className="font-semibold text-blue-700 hover:underline">Create an account</Link>
    </AuthPage>
  );
}
