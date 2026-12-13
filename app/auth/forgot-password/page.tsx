import Link from "next/link";
import AuthPage from "@/components/auth/AuthPage";

export const metadata = {
  title: "Forgot password",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <AuthPage title="Reset your password" description="Enter your account email to request a reset link." mode="forgot">
      <Link href="/login" className="font-semibold text-blue-700 hover:underline">Back to sign in</Link>
    </AuthPage>
  );
}
