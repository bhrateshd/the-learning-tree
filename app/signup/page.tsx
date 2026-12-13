import Link from "next/link";
import AuthPage from "@/components/auth/AuthPage";

export const metadata = { title: "Create an account", robots: { index: false, follow: false } };

export default function SignupPage() {
  return (
    <AuthPage title="Create your account" description="Set up your learning dashboard. All courses are free to browse." mode="signup">
      Already have an account?{" "}
      <Link href="/login" className="font-semibold text-blue-700 hover:underline">Sign in</Link>
    </AuthPage>
  );
}
