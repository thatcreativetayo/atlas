"use client";

import Link from "next/link";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, CheckmarkCircle02Icon, FileImportIcon, Message01Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import { adminRequest } from "@/lib/api";

type Tab = "overview" | "reports" | "feedback" | "places" | "import";
type Report = { id: string; targetType: string; campusSlug: string; issueType: string; note?: string; status: string; createdAt: string };
type Feedback = { id: string; type: string; message: string; campusSlug?: string; status: string; createdAt: string };
type Place = { campusSlug: string; slug: string; name: string; category: string; verificationStatus: string; sources?: { name: string; licence: string; permissionStatus: string }[] };

export function AdminApp() {
  const [token, setToken] = useState("");
  const [connected, setConnected] = useState(false);
  const [tab, setTab] = useState<Tab>("overview");
  const [overview, setOverview] = useState<Record<string, number> | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [places, setPlaces] = useState<Place[]>([]);
  const [importType, setImportType] = useState<"places" | "network" | "knowledge">("places");
  const [importJson, setImportJson] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load(nextTab = tab) {
    setBusy(true); setError(""); setNotice("");
    try {
      if (nextTab === "overview") setOverview(await adminRequest<Record<string, number>>("/v1/admin/overview", token));
      if (nextTab === "reports") setReports((await adminRequest<{ reports: Report[] }>("/v1/admin/reports", token)).reports);
      if (nextTab === "feedback") setFeedback((await adminRequest<{ feedback: Feedback[] }>("/v1/admin/feedback", token)).feedback);
      if (nextTab === "places") setPlaces((await adminRequest<{ places: Place[] }>("/v1/admin/places?status=needs_review", token)).places);
      setConnected(true);
    } catch (cause) { setConnected(false); setError(cause instanceof Error ? cause.message : "Admin request failed."); }
    finally { setBusy(false); }
  }
  async function moderateReport(id: string, status: "approved" | "rejected" | "needs_information" | "duplicate") {
    try {
      await adminRequest(`/v1/admin/reports/${id}`, token, { method: "PATCH", body: JSON.stringify({ status }) });
      await load("reports");
      setNotice("Report updated.");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Couldn't update report."); }
  }
  async function moderatePlace(place: Place, verificationStatus: "candidate" | "needs_review" | "verified") {
    try {
      await adminRequest(`/v1/admin/places/${place.campusSlug}/${place.slug}`, token, { method: "PATCH", body: JSON.stringify({ verificationStatus }) });
      await load("places");
      setNotice(`${place.name} updated.`);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Couldn't update place."); }
  }
  async function importData() {
    setBusy(true); setError(""); setNotice("");
    try {
      const payload = JSON.parse(importJson) as unknown;
      const path = importType === "places" ? "/v1/admin/places/import" : importType === "network" ? "/v1/admin/network/import" : "/v1/admin/knowledge/import";
      const result = await adminRequest<Record<string, unknown>>(path, token, { method: "POST", body: JSON.stringify(payload) });
      setNotice(`Import accepted: ${JSON.stringify(result)}`);
      setImportJson("");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Import failed. Check the JSON payload."); }
    finally { setBusy(false); }
  }

  const tabs: { id: Tab; label: string }[] = [{ id: "overview", label: "Overview" }, { id: "reports", label: "Reports" }, { id: "feedback", label: "Feedback" }, { id: "places", label: "Places" }, { id: "import", label: "Import data" }];

  return (
    <main className="min-h-dvh bg-canvas px-4 py-8 text-ink sm:px-6">
      <div className="mx-auto max-w-[1120px]">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-ink"><HugeiconsIcon icon={ArrowLeft01Icon} size={17} /> Back to Atlas</Link>
        <header className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs text-ink-muted">Private operations</p><h1 className="mt-2 text-3xl font-medium tracking-[-.06em]">Atlas moderation</h1><p className="mt-2 text-sm text-ink-secondary">Review submissions, verify source-backed places and import campus datasets.</p></div>
          <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-2 text-xs text-ink-muted"><span className={`size-1.5 rounded-full ${connected ? "bg-emerald-400" : "bg-amber-400"}`} />{connected ? "Admin connected" : "Not connected"}</span>
        </header>

        {!connected && (
          <form onSubmit={(event) => { event.preventDefault(); void load("overview"); }} className="mt-8 flex flex-wrap gap-3 rounded-2xl bg-surface p-4 ring-1 ring-[var(--border)]">
            <label htmlFor="admin-token" className="sr-only">Admin token</label>
            <input id="admin-token" type="password" autoComplete="off" value={token} onChange={(event) => setToken(event.target.value)} placeholder="Admin token (kept in memory only)" className="h-11 min-w-[240px] flex-1 rounded-xl bg-surface-soft px-4 text-sm outline-none focus:ring-2 focus:ring-accent" />
            <button type="submit" disabled={!token || busy} className="rounded-full bg-accent px-5 py-3 text-xs font-medium text-white disabled:opacity-50">{busy ? "Connecting…" : "Connect"}</button>
          </form>
        )}

        {connected && <div className="mt-8 flex flex-wrap gap-2 border-b border-[var(--border)] pb-3">{tabs.map((item) => <button key={item.id} type="button" onClick={() => { setTab(item.id); if (item.id !== "import") void load(item.id); }} className={`rounded-full px-4 py-2.5 text-xs transition ${tab === item.id ? "bg-accent-soft text-accent" : "text-ink-muted hover:bg-surface-soft"}`}>{item.label}</button>)}</div>}

        {error && <p role="alert" className="mt-5 rounded-xl bg-rose-500/10 p-3 text-xs text-rose-400">{error}</p>}
        {notice && <p role="status" className="mt-5 rounded-xl bg-emerald-500/10 p-3 text-xs text-emerald-400">{notice}</p>}
        {busy && <p className="mt-5 text-xs text-ink-muted">Loading…</p>}

        {connected && tab === "overview" && overview && <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{Object.entries(overview).map(([key, value]) => <div key={key} className="rounded-2xl bg-surface p-5 ring-1 ring-[var(--border)]"><p className="text-xs capitalize text-ink-muted">{key.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)}</p><p className="mt-3 text-3xl font-medium tracking-[-.06em]">{value}</p></div>)}</section>}

        {connected && tab === "reports" && <section className="mt-6 space-y-3">{reports.map((report) => <article key={report.id} className="rounded-2xl bg-surface p-5 ring-1 ring-[var(--border)]"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-medium">{report.issueType.replaceAll("_", " ")}</p><span className="text-[10px] text-ink-muted">{report.campusSlug} · {new Date(report.createdAt).toLocaleString()}</span></div><p className="mt-2 text-xs leading-5 text-ink-secondary">{report.note || "No additional note."}</p><div className="mt-4 flex flex-wrap gap-2">{(["approved", "needs_information", "duplicate", "rejected"] as const).map((status) => <button key={status} type="button" onClick={() => void moderateReport(report.id, status)} className="rounded-full bg-surface-soft px-3 py-2 text-[11px] text-ink-secondary hover:text-accent">{status.replaceAll("_", " ")}</button>)}</div></article>)}{!reports.length && <p className="rounded-2xl bg-surface p-6 text-sm text-ink-muted">No reports waiting for review.</p>}</section>}

        {connected && tab === "feedback" && <section className="mt-6 space-y-3">{feedback.map((item) => <article key={item.id} className="rounded-2xl bg-surface p-5 ring-1 ring-[var(--border)]"><div className="flex items-center justify-between gap-2"><p className="text-sm font-medium capitalize">{item.type}</p><span className="text-[10px] text-ink-muted">{item.campusSlug || "All campuses"} · {new Date(item.createdAt).toLocaleString()}</span></div><p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-ink-secondary">{item.message}</p></article>)}{!feedback.length && <p className="rounded-2xl bg-surface p-6 text-sm text-ink-muted">No new feedback.</p>}</section>}

        {connected && tab === "places" && <section className="mt-6 space-y-3">{places.map((place) => <article key={`${place.campusSlug}/${place.slug}`} className="rounded-2xl bg-surface p-5 ring-1 ring-[var(--border)]"><div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-medium">{place.name}</p><p className="mt-1 text-xs text-ink-muted">{place.category} · {place.campusSlug}</p></div><span className="text-[10px] text-amber-400">{place.verificationStatus}</span></div><p className="mt-3 text-xs text-ink-muted">{place.sources?.map((source) => `${source.name} · ${source.licence} · ${source.permissionStatus}`).join(" / ") || "No provenance details"}</p><div className="mt-4 flex gap-2"><button type="button" onClick={() => void moderatePlace(place, "verified")} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs text-white"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} /> Verify</button><button type="button" onClick={() => void moderatePlace(place, "candidate")} className="rounded-full bg-surface-soft px-4 py-2 text-xs text-ink-secondary">Return to candidates</button></div></article>)}{!places.length && <p className="rounded-2xl bg-surface p-6 text-sm text-ink-muted">No places need review.</p>}</section>}

        {connected && tab === "import" && <section className="mt-6 rounded-2xl bg-surface p-5 ring-1 ring-[var(--border)] sm:p-7"><div className="flex items-center gap-2"><HugeiconsIcon icon={FileImportIcon} size={18} className="text-accent" /><h2 className="text-lg font-medium">Import reviewed data</h2></div><p className="mt-2 text-xs leading-5 text-ink-muted">Imports require source attribution and permission details. Verified records must have reviewed source rights. Never import guessed campus coordinates or paths.</p><label htmlFor="import-type" className="mt-5 block text-xs text-ink-secondary">Dataset type</label><select id="import-type" value={importType} onChange={(event) => setImportType(event.target.value as typeof importType)} className="mt-2 h-11 w-full rounded-xl bg-surface-soft px-3 text-sm sm:max-w-[260px]"><option value="places">Places</option><option value="network">Pedestrian network</option><option value="knowledge">Campus knowledge</option></select><label htmlFor="import-json" className="mt-5 block text-xs text-ink-secondary">JSON payload</label><textarea id="import-json" rows={12} value={importJson} onChange={(event) => setImportJson(event.target.value)} placeholder={importType === "places" ? '{"places":[]}' : importType === "network" ? '{"campusSlug":"naraguta","nodes":[],"edges":[]}' : '{"entries":[]}' } className="mt-2 w-full resize-y rounded-xl bg-surface-soft p-4 font-mono text-xs leading-5 outline-none focus:ring-2 focus:ring-accent" /><button type="button" onClick={() => void importData()} disabled={busy || !importJson.trim()} className="mt-4 rounded-full bg-accent px-5 py-3 text-xs font-medium text-white disabled:opacity-50">Validate and import</button></section>}
        <footer className="mt-10 flex items-center gap-2 text-[11px] text-ink-muted"><HugeiconsIcon icon={InformationCircleIcon} size={15} /> Admin token is held in page memory only. Every moderation/import action is logged by the API.</footer>
      </div>
    </main>
  );
}
