import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { isSupabaseConfigured } from "@/lib/env";

export const metadata: Metadata = { title: "Create Account" };

export default function SignupPage() {
  return <AuthForm mode="signup" configured={isSupabaseConfigured()} />;
}
