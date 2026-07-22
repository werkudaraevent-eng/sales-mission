"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function LoginForm() {
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleAzureLogin() {
    setPending(true);
    setMessage(null);
    const redirectTo = `${window.location.origin}/auth/callback`;
    const { error } = await createSupabaseBrowserClient().auth.signInWithOAuth({ provider: "azure", options: { redirectTo, scopes: "openid profile email" } });
    if (error) {
      setMessage("Microsoft sign-in is unavailable. Check Supabase Azure provider configuration.");
      setPending(false);
    }
  }

  return <div className="mt-7 space-y-4"><button aria-label="Continue with Microsoft" className="button-primary w-full disabled:cursor-not-allowed disabled:opacity-60" disabled={pending} onClick={handleAzureLogin} type="button">{pending ? "Redirecting…" : "Continue with Microsoft"}</button>{message && <p aria-live="polite" className="text-sm text-[var(--orange)]">{message}</p>}<p className="pt-2 text-center text-xs leading-5 text-[var(--muted)]">Identity starts with Microsoft Entra. Tenant access is verified separately through LeadEngine.</p></div>;
}