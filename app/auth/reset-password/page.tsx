import { redirect } from "next/navigation";
import AuthPage from "@/components/auth/AuthPage";
import { createAuthClient, getCurrentUser } from "@/lib/auth";

export const metadata = {
  title: "Choose a new password",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage() {
  const user = await getCurrentUser(await createAuthClient());
  if (!user) redirect("/auth/forgot-password");

  return <AuthPage title="Choose a new password" description="Use at least eight characters." mode="reset" />;
}
