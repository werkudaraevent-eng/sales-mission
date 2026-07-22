import Link from "next/link";

export default function AuthCodeErrorPage() {
  return <main className="grid min-h-screen place-items-center bg-[var(--background)] p-5"><section className="panel w-full max-w-md p-8 text-center"><p className="eyebrow">Authentication error</p><h1 className="mt-2 text-2xl font-semibold text-[var(--ink)]">Sign-in could not finish</h1><p className="mt-3 text-sm leading-6 text-[var(--muted)]">OAuth callback code was missing, expired, or already used. Start again.</p><Link className="button-primary mt-6 inline-block" href="/login">Return to sign in</Link></section></main>;
}