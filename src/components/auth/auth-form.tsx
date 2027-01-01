"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const authSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

const magicLinkSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

interface AuthFormProps {
  mode: "login" | "signup";
  configured: boolean;
  nextPath?: string;
}

export function AuthForm({ mode, configured, nextPath = "/" }: AuthFormProps) {
  const router = useRouter();
  const [authMethod, setAuthMethod] = React.useState<"password" | "magic">("password");
  const [displayName, setDisplayName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const safeNext = nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and anon key in .env.local.");
      return;
    }

    setLoading(true);
    try {
      if (authMethod === "magic") {
        const parsed = magicLinkSchema.safeParse({ email });
        if (!parsed.success) {
          setError(parsed.error.issues[0]?.message ?? "Invalid email.");
          return;
        }

        const { error: otpError } = await supabase.auth.signInWithOtp({
          email: parsed.data.email,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`,
          },
        });
        if (otpError) {
          setError(otpError.message);
          return;
        }
        setNotice("Check your email for a sign-in link.");
        return;
      }

      const parsed = authSchema.safeParse({ email, password });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message ?? "Invalid credentials.");
        return;
      }

      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: {
            data: {
              display_name: displayName.trim() || undefined,
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata",
            },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`,
          },
        });
        if (signUpError) {
          setError(signUpError.message);
          return;
        }
        if (data.session) {
          router.push(safeNext);
          router.refresh();
          return;
        }
        setNotice("Account created. Check your email to confirm and sign in.");
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });
      if (signInError) {
        setError(signInError.message);
        return;
      }

      router.push(safeNext);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">
          {mode === "login" ? "Sign in to KAIZEN" : "Create your KAIZEN account"}
        </CardTitle>
        <CardDescription>
          {mode === "login"
            ? "Private, row-level encrypted access to your 16-week transformation."
            : "Start your personal 16-week cycle on the $0 Supabase Free tier."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!configured && (
          <div className="flex items-start gap-2.5 rounded-lg border border-warning/30 bg-warning/10 p-3 text-xs leading-relaxed text-warning">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Supabase environment variables aren&apos;t connected yet. Follow{" "}
              <strong className="font-semibold">SUPABASE_SETUP.md</strong> and add keys to{" "}
              <code className="font-mono">.env.local</code> (or Vercel) to enable login.
            </span>
          </div>
        )}

        <div className="grid grid-cols-2 rounded-lg border border-border-subtle bg-canvas p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => {
              setAuthMethod("password");
              setError(null);
              setNotice(null);
            }}
            className={`rounded-md py-1.5 transition-colors ${
              authMethod === "password" ? "bg-elevated text-ink" : "text-ink-muted hover:text-ink-secondary"
            }`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMethod("magic");
              setError(null);
              setNotice(null);
            }}
            className={`rounded-md py-1.5 transition-colors ${
              authMethod === "magic" ? "bg-elevated text-ink" : "text-ink-muted hover:text-ink-secondary"
            }`}
          >
            Magic Link
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          {mode === "signup" && authMethod === "password" && (
            <div className="space-y-1.5">
              <label htmlFor="displayName" className="text-xs font-medium text-ink-secondary">
                Display Name
              </label>
              <input
                id="displayName"
                type="text"
                autoComplete="name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
                className="h-11 w-full rounded-lg border border-border-subtle bg-canvas px-3 text-base text-ink placeholder:text-ink-muted focus:border-border-strong focus:outline-none sm:text-sm"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-medium text-ink-secondary">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11 w-full rounded-lg border border-border-subtle bg-canvas px-3 text-base text-ink placeholder:text-ink-muted focus:border-border-strong focus:outline-none sm:text-sm"
            />
          </div>

          {authMethod === "password" && (
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-xs font-medium text-ink-secondary">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "login" ? "••••••••" : "At least 6 characters"}
                className="h-11 w-full rounded-lg border border-border-subtle bg-canvas px-3 text-base text-ink placeholder:text-ink-muted focus:border-border-strong focus:outline-none sm:text-sm"
              />
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/10 p-2.5 text-xs text-danger">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {notice && (
            <div className="flex items-start gap-2 rounded-lg border border-success/30 bg-success/10 p-2.5 text-xs text-success">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={loading || !configured}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {authMethod === "magic"
              ? "Send Magic Link"
              : mode === "login"
                ? "Sign In"
                : "Create Account"}
          </Button>
        </form>

        <p className="text-center text-xs text-ink-secondary">
          {mode === "login" ? (
            <>
              New here?{" "}
              <Link href="/signup" className="font-medium text-ink underline-offset-4 hover:underline">
                Create an account
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-ink underline-offset-4 hover:underline">
                Sign in
              </Link>
            </>
          )}
        </p>

        {!configured && (
          <div className="border-t border-border-subtle pt-3 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              Continue previewing app shell →
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
