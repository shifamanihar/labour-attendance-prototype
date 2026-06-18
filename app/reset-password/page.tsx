import type { Metadata } from "next"
import { AuthLayout } from "@/components/auth/auth-layout"
import { ResetPasswordForm } from "@/components/auth/reset-password-form"

export const metadata: Metadata = {
  title: "Reset Password — SiteForce Labour Suite",
  description: "Set a new password for your SiteForce workforce account.",
}

export default function ResetPasswordPage() {
  return (
    <AuthLayout
      title="Set a New Password"
      subtitle="Choose a strong password to secure your account."
    >
      <ResetPasswordForm />
    </AuthLayout>
  )
}
