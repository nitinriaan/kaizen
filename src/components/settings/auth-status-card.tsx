import Link from "next/link";
import { LogIn, LogOut, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { isDatabaseConfigured, isSupabaseConfigured } from "@/lib/env";
import { getAuthenticatedUser } from "@/lib/supabase/server";

export async function AuthStatusCard() {
  const supabaseReady = isSupabaseConfigured();
  const dbReady = isDatabaseConfigured();
  const user = supabaseReady ? await getAuthenticatedUser() : null;

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-elevated">
            <ShieldCheck className="h-4 w-4 text-accent" />
          </span>
          <div>
            <CardTitle>Infrastructure &amp; Auth Status</CardTitle>
            <CardDescription>
              Zero-cost Supabase Free + Drizzle ORM + Vercel Hobby connection overview.
            </CardDescription>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant={supabaseReady ? "success" : "warning"}>
            Auth: {supabaseReady ? "Connected" : "Pending Keys"}
          </Badge>
          <Badge variant={dbReady ? "success" : "warning"}>
            DB: {dbReady ? "Configured" : "Pending URL"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-3 border-t border-border-subtle pt-4 sm:flex-row sm:items-center sm:justify-between">
        {user ? (
          <>
            <div className="text-sm">
              <p className="font-medium text-ink">{user.email}</p>
              <p className="text-xs text-ink-muted">Row Level Security active for this account.</p>
            </div>
            <form action="/auth/signout" method="post">
              <Button type="submit" variant="outline" size="sm">
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </Button>
            </form>
          </>
        ) : (
          <>
            <p className="text-xs text-ink-secondary">
              {supabaseReady
                ? "Not signed in. Sign in to access your private transformation logs."
                : "Follow SUPABASE_SETUP.md to connect your free Supabase project and enable private login."}
            </p>
            <Link
              href="/login"
              className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-3.5 text-xs font-medium text-ink transition-colors hover:bg-accent-hover"
            >
              <LogIn className="h-3.5 w-3.5" />
              {supabaseReady ? "Sign In" : "Open Login Page"}
            </Link>
          </>
        )}
      </CardContent>
    </Card>
  );
}
