"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, CheckmarkCircle02Icon, Mail01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import { fetchCurrentUser, requestSignInCode, signOut, verifySignInCode } from "@/lib/api";

type User = { id: string; email: string; createdAt: string };

export function AccountApp() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [stage, setStage] = useState<"email" | "code">("email");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => { fetchCurrentUser().then((result) => setUser(result.user)).catch(() => setUser(null)); }, []);

  async function requestCode(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try { await requestSignInCode(email); setStage("code"); setNotice("Check your inbox for a six-digit code. It expires in 10 minutes."); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Couldn't send a code."); }
    finally { setBusy(false); }
  }
  async function verifyCode(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError("");
    try { const result = await verifySignInCode(email, code); setUser(result.user); setNotice("You're signed in."); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "That code couldn't be verified."); }
    finally { setBusy(false); }
  }
  async function logout() {
    await signOut().catch(() => undefined);
    setUser(null); setStage("email"); setCode(""); setNotice("You've signed out.");
  }

  return (
    <main className="min-h-dvh bg-canvas px-4 py-8 text-ink sm:px-6">
      <div className="mx-auto max-w-[520px]">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-ink"><HugeiconsIcon icon={ArrowLeft01Icon} size={17} /> Back to Atlas</Link>
        <div className="mt-10 rounded-[28px] bg-surface p-6 ring-1 ring-[var(--border)] sm:p-8">
          <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent"><HugeiconsIcon icon={InformationCircleIcon} size={23} /></span>
          <h1 className="mt-6 text-3xl font-medium tracking-[-.06em]">Your Atlas account</h1>
          <p className="mt-2 text-sm leading-6 text-ink-secondary">Sign in with an email code. No password to remember.</p>
          {user ? (
            <div className="mt-8">
              <div className="flex items-center gap-3 rounded-2xl bg-surface-soft p-4"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={20} className="text-emerald-400" /><div><p className="text-sm font-medium">Signed in</p><p className="mt-1 text-xs text-ink-muted">{user.email}</p></div></div>
              <div className="mt-5 grid gap-2">
                <Link href="/sharing" className="rounded-xl bg-accent px-4 py-3 text-center text-sm font-medium text-white">Manage location sharing</Link>
                <button type="button" onClick={() => void logout()} className="rounded-xl bg-surface-soft px-4 py-3 text-sm text-ink-secondary">Sign out</button>
              </div>
            </div>
          ) : (
            <form onSubmit={stage === "email" ? requestCode : verifyCode} className="mt-8 space-y-4">
              {stage === "email" ? (
                <>
                  <label htmlFor="account-email" className="block text-xs font-medium text-ink-secondary">Email address</label>
                  <div className="flex h-12 items-center gap-3 rounded-xl bg-surface-soft px-4"><HugeiconsIcon icon={Mail01Icon} size={17} className="text-ink-muted" /><input id="account-email" required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-muted" /></div>
                </>
              ) : (
                <>
                  <p className="text-xs text-ink-secondary">We sent a code to <strong>{email}</strong>.</p>
                  <label htmlFor="account-code" className="block text-xs font-medium text-ink-secondary">Six-digit code</label>
                  <input id="account-code" required inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="000000" className="h-14 w-full rounded-xl bg-surface-soft px-4 text-center text-2xl tracking-[.35em] outline-none focus:ring-2 focus:ring-accent" />
                  <button type="button" onClick={() => { setStage("email"); setCode(""); }} className="text-xs text-ink-muted underline">Use a different email</button>
                </>
              )}
              <button type="submit" disabled={busy || (stage === "code" && code.length !== 6)} className="w-full rounded-full bg-accent px-5 py-3.5 text-sm font-medium text-white disabled:opacity-50">{busy ? "Please wait…" : stage === "email" ? "Send sign-in code" : "Verify and sign in"}</button>
            </form>
          )}
          {notice && <p role="status" className="mt-4 text-xs text-emerald-400">{notice}</p>}
          {error && <p role="alert" className="mt-4 text-xs text-rose-400">{error}</p>}
          <p className="mt-8 text-[11px] leading-5 text-ink-muted">Your session is stored in an HttpOnly cookie. Sign out on shared devices. Location sharing is always separate, expires automatically and can be revoked.</p>
        </div>
      </div>
    </main>
  );
}
