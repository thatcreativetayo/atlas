"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, Location01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import { acceptLocationShare, fetchSharedLocation } from "@/lib/api";

export function ShareViewer({ token }: { token: string }) {
  const [state, setState] = useState<"loading" | "consent" | "active" | "expired" | "error">("loading");
  const [location, setLocation] = useState<{ latitude: number; longitude: number; accuracyMeters: number | null } | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function refresh() {
    try {
      const data = await fetchSharedLocation(token);
      setLocation(data.location); setUpdatedAt(data.lastUpdatedAt); setExpiresAt(data.expiresAt); setState(data.accepted ? "active" : "consent");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "This link isn't available.");
      setState("expired");
    }
  }
  useEffect(() => {
    void Promise.resolve().then(refresh);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);
  useEffect(() => {
    if (state !== "active") return;
    const interval = setInterval(() => void refresh(), 15000);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, token]);

  async function accept() {
    try { await acceptLocationShare(token); await refresh(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Couldn't accept this link."); setState("expired"); }
  }

  return (
    <main className="min-h-dvh bg-canvas px-4 py-8 text-ink sm:px-6">
      <div className="mx-auto max-w-[560px]">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-ink"><HugeiconsIcon icon={ArrowLeft01Icon} size={17} /> Atlas</Link>
        <div className="mt-10 rounded-[28px] bg-surface p-6 ring-1 ring-[var(--border)] sm:p-8">
          <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent"><HugeiconsIcon icon={Location01Icon} size={23} /></span>
          <h1 className="mt-6 text-3xl font-medium tracking-[-.06em]">Shared location</h1>
          <p className="mt-2 text-sm leading-6 text-ink-secondary">Someone has invited you to view their latest shared location.</p>
          {state === "loading" && <p className="mt-8 text-sm text-ink-muted">Checking this link…</p>}
          {state === "consent" && <div className="mt-8"><p className="text-sm">Accept this invitation to view the location. The owner will not send updates until you accept.</p><button type="button" onClick={() => void accept()} className="mt-4 w-full rounded-full bg-accent px-5 py-3 text-sm font-medium text-white">Accept and view location</button></div>}
          {state === "active" && (
            <div className="mt-8 space-y-4">
              <div className="rounded-2xl bg-surface-soft p-4">
                <p className="text-xs text-ink-muted">Latest update</p>
                {location ? <><p className="mt-2 text-sm font-medium">{location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}</p><p className="mt-1 text-xs text-ink-muted">{updatedAt ? new Date(updatedAt).toLocaleString() : "Waiting for the first update"}{location.accuracyMeters ? ` · ±${Math.round(location.accuracyMeters)}m accuracy` : ""}</p><a className="mt-3 inline-flex text-xs text-accent underline" href={`https://www.openstreetmap.org/?mlat=${location.latitude}&mlon=${location.longitude}#map=18/${location.latitude}/${location.longitude}`} target="_blank" rel="noreferrer">Open in map</a></> : <p className="mt-2 text-sm text-ink-secondary">The owner has not shared a location update yet.</p>}
              </div>
              <p className="text-xs text-ink-muted">This link expires {expiresAt ? new Date(expiresAt).toLocaleString() : "automatically"}. Updates are refreshed while this page is open.</p>
            </div>
          )}
          {state === "expired" && <p role="alert" className="mt-8 text-sm text-rose-400">{error || "This link has expired or was revoked."}</p>}
          {error && state !== "expired" && <p role="alert" className="mt-3 text-xs text-rose-400">{error}</p>}
          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-surface-soft p-4 text-xs leading-5 text-ink-muted"><HugeiconsIcon icon={InformationCircleIcon} size={17} className="mt-0.5 shrink-0" /> Only the latest location is shown. The owner can stop sharing at any time, and the link expires automatically.</div>
        </div>
      </div>
    </main>
  );
}
