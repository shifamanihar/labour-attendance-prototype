import type { Metadata } from "next"
import { AuthLayout } from "@/components/auth/auth-layout"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"

export const metadata: Metadata = {
  title: "Forgot Password — SiteForce Labour Suite",
  description: "Reset access to your SiteForce workforce account.",
}

export default function ForgotPasswordPage() {
  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="No worries — we'll help you get back into your account."
    >
      <ForgotPasswordForm />
    </AuthLayout>
  )
}
