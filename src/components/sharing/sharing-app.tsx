"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, Copy01Icon, Location01Icon, InformationCircleIcon, StopCircleIcon } from "@hugeicons/core-free-icons";
import { createLocationShare, fetchCurrentUser, fetchMyShares, revokeLocationShare, updateSharedLocation, type ShareSession } from "@/lib/api";

export function SharingApp() {
  const [signedIn, setSignedIn] = useState(false);
  const [shares, setShares] = useState<ShareSession[]>([]);
  const [expiry, setExpiry] = useState<1 | 8 | 24>(1);
  const [created, setCreated] = useState<{ id: string; url: string; expiresAt: string } | null>(null);
  const [sharingId, setSharingId] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  async function load() {
    try { await fetchCurrentUser(); setSignedIn(true); const data = await fetchMyShares(); setShares(data.shares); }
    catch { setSignedIn(false); }
  }
  useEffect(() => { void Promise.resolve().then(load); return () => { if (timer.current) clearInterval(timer.current); }; }, []);

  async function create() {
    setError(""); setStatus("");
    try {
      const result = await createLocationShare(expiry);
      const url = `${window.location.origin}/share/${result.token}`;
      setCreated({ id: result.id, url, expiresAt: result.expiresAt });
      setStatus("Link created. Send it to the person you want to share with. Location updates stay off until they accept and you start sharing.");
      await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Couldn't create a share link."); }
  }
  async function copy() {
    if (!created) return;
    await navigator.clipboard.writeText(created.url);
    setStatus("Share link copied.");
  }
  async function update(id: string): Promise<void> {
    if (!navigator.geolocation) throw new Error("Location isn't supported by this browser.");
    const position = await new Promise<GeolocationPosition>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, () => reject(new Error("Location permission wasn't granted.")), { enableHighAccuracy: false, timeout: 10000, maximumAge: 15000 });
    });
    await updateSharedLocation(id, position.coords.latitude, position.coords.longitude, position.coords.accuracy);
    setStatus(`Location updated at ${new Date().toLocaleTimeString()}.`);
  }
  async function start(id: string) {
    setError("");
    try {
      await update(id);
      setSharingId(id);
      if (timer.current) clearInterval(timer.current);
      timer.current = setInterval(() => void update(id).catch((cause) => setError(cause instanceof Error ? cause.message : "Location update failed.")), 30000);
      setStatus("Sharing is active while this page stays open. Updates stop when you stop sharing, the link expires or the page closes.");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Couldn't start sharing."); }
  }
  async function stop(id: string) {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setSharingId(null);
    try { await revokeLocationShare(id); await load(); setStatus("Location sharing revoked. The latest location was cleared."); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Couldn't revoke this link."); }
  }

  return (
    <main className="min-h-dvh bg-canvas px-4 py-8 text-ink sm:px-6">
      <div className="mx-auto max-w-[760px]">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-ink"><HugeiconsIcon icon={ArrowLeft01Icon} size={17} /> Back to Atlas</Link>
        <section className="mt-10">
          <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent"><HugeiconsIcon icon={Location01Icon} size={23} /></span>
          <h1 className="mt-6 text-3xl font-medium tracking-[-.06em]">Location sharing</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-ink-secondary">Share a temporary link with someone you trust. They must accept before any location update is published.</p>
        </section>
        {!signedIn ? <div className="mt-8 rounded-2xl bg-surface p-6"><p className="text-sm">Sign in to create and manage location links.</p><Link href="/account" className="mt-4 inline-flex rounded-full bg-accent px-5 py-3 text-sm font-medium text-white">Sign in</Link></div> : (
          <>
            <div className="mt-8 rounded-[24px] bg-surface p-5 ring-1 ring-[var(--border)] sm:p-7">
              <div className="flex items-center gap-3"><HugeiconsIcon icon={InformationCircleIcon} size={20} className="text-accent" /><h2 className="text-lg font-medium">Create a private link</h2></div>
              <label htmlFor="share-expiry" className="mt-5 block text-xs text-ink-secondary">Link expires after</label>
              <select id="share-expiry" value={expiry} onChange={(event) => setExpiry(Number(event.target.value) as 1 | 8 | 24)} className="mt-2 h-11 w-full rounded-xl bg-surface-soft px-3 text-sm outline-none sm:max-w-[240px]"><option value={1}>1 hour</option><option value={8}>8 hours</option><option value={24}>24 hours</option></select>
              <button type="button" onClick={() => void create()} className="mt-5 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white">Create share link</button>
              {created && <div className="mt-5 rounded-2xl bg-surface-soft p-4"><p className="text-xs text-ink-muted">Private share link</p><p className="mt-2 break-all text-xs text-ink-secondary">{created.url}</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={() => void copy()} className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-2 text-xs text-accent"><HugeiconsIcon icon={Copy01Icon} size={14} /> Copy link</button><button type="button" onClick={() => navigator.share?.({ title: "My Atlas location", url: created.url })} className="rounded-full bg-surface px-4 py-2 text-xs text-ink-secondary">Share…</button></div></div>}
            </div>
            <div className="mt-8">
              <h2 className="text-lg font-medium">Your links</h2>
              <div className="mt-3 space-y-3">
                {shares.map((share) => (
                  <div key={share.id} className="rounded-2xl bg-surface p-4 ring-1 ring-[var(--border)]">
                    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-medium">{share.acceptedAt ? "Recipient accepted" : "Waiting for recipient"}</p><p className="mt-1 text-xs text-ink-muted">Expires {new Date(share.expiresAt).toLocaleString()}</p></div><span className={`rounded-full px-3 py-1.5 text-[10px] ${share.revokedAt ? "bg-rose-500/10 text-rose-400" : "bg-surface-soft text-ink-muted"}`}>{share.revokedAt ? "Revoked" : new Date(share.expiresAt) < new Date() ? "Expired" : "Active"}</span></div>
                    {!share.revokedAt && new Date(share.expiresAt) > new Date() && <div className="mt-4 flex flex-wrap gap-2">{share.acceptedAt && (sharingId === share.id ? <button type="button" onClick={() => void stop(share.id)} className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-4 py-2 text-xs text-rose-400"><HugeiconsIcon icon={StopCircleIcon} size={14} /> Stop sharing</button> : <button type="button" onClick={() => void start(share.id)} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs text-white"><HugeiconsIcon icon={Location01Icon} size={14} /> Start updates</button>)}<button type="button" onClick={() => void stop(share.id)} className="rounded-full bg-surface-soft px-4 py-2 text-xs text-ink-secondary">Revoke link</button></div>}
                  </div>
                ))}
                {!shares.length && <p className="rounded-2xl bg-surface p-5 text-sm text-ink-muted">No location links yet.</p>}
              </div>
            </div>
          </>
        )}
        {status && <p role="status" className="mt-5 text-xs text-emerald-400">{status}</p>}
        {error && <p role="alert" className="mt-3 text-xs text-rose-400">{error}</p>}
        <div className="mt-8 rounded-2xl bg-surface-soft p-4 text-xs leading-5 text-ink-muted">Location updates are foreground-only. Atlas does not promise background tracking. The latest location is overwritten, not stored as a route history. Revoke a link to clear its latest location.</div>
      </div>
    </main>
  );
}
