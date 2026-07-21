"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage(null);
    const { error } = await createSupabaseBrowserClient().auth.signInWithPassword({ email, password });
    if (error) setMessage(error.message);
    else window.location.assign("/");
    setPending(false);
  }

  return <form className="mt-7 space-y-4" onSubmit={handleSubmit}><div><label className="text-sm font-medium text-[var(--ink)]" htmlFor="email">Email</label><input autoComplete="email" className="mt-2 w-full rounded-lg border border-[var(--line)] bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--teal)]" id="email" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} /></div><div><label className="text-sm font-medium text-[var(--ink)]" htmlFor="password">Password</label><input autoComplete="current-password" className="mt-2 w-full rounded-lg border border-[var(--line)] bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--teal)]" id="password" minLength={8} onChange={(event) => setPassword(event.target.value)} required type="password" value={password} /></div>{message && <p aria-live="polite" className="text-sm text-[var(--orange)]">{message}</p>}<button className="button-primary w-full disabled:cursor-not-allowed disabled:opacity-60" disabled={pending} type="submit">{pending ? "Signing in…" : "Sign in"}</button><p className="pt-2 text-center text-xs leading-5 text-[var(--muted)]">Identity and membership are shared with LeadEngine. This form currently uses the shared Supabase project until LeadEngine adds redirect-based SSO.</p></form>;
}