"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowUpDownIcon, Location01Icon, Location01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { campuses } from "@/lib/campuses";
import { getWalkingRoute, searchPlaces, type AtlasPlace, type WalkingRoute } from "@/lib/api";
import { CampusMap } from "@/components/map/campus-map";

export function DirectionsApp() {
  const params = useSearchParams();
  const [campusSlug, setCampusSlug] = useState(campuses[0].slug);
  const [fromQuery, setFromQuery] = useState("");
  const [toQuery, setToQuery] = useState("");
  const [fromPlace, setFromPlace] = useState<AtlasPlace | null>(null);
  const [toPlace, setToPlace] = useState<AtlasPlace | null>(null);
  const [fromResults, setFromResults] = useState<AtlasPlace[]>([]);
  const [toResults, setToResults] = useState<AtlasPlace[]>([]);
  const [route, setRoute] = useState<WalkingRoute | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const campus = params.get("campus");
    const to = params.get("to");
    if (campus && campuses.some((item) => item.slug === campus)) setCampusSlug(campus);
    if (to) setToQuery(to.replaceAll("-", " "));
  }, [params]);

  useEffect(() => {
    const controller = new AbortController();
    if (fromQuery.trim().length < 2) { setFromResults([]); return () => controller.abort(); }
    const timer = setTimeout(() => void searchPlaces(fromQuery, campusSlug, controller.signal).then((result) => setFromResults(result.places)).catch(() => setFromResults([])), 180);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [fromQuery, campusSlug]);
  useEffect(() => {
    const controller = new AbortController();
    if (toQuery.trim().length < 2) { setToResults([]); return () => controller.abort(); }
    const timer = setTimeout(() => void searchPlaces(toQuery, campusSlug, controller.signal).then((result) => setToResults(result.places)).catch(() => setToResults([])), 180);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [toQuery, campusSlug]);

  async function findRoute() {
    if (!fromPlace || !toPlace) { setError("Choose two verified places first."); return; }
    setBusy(true); setError(""); setRoute(null);
    try { setRoute(await getWalkingRoute(campusSlug, fromPlace.slug, toPlace.slug)); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "A verified walking route isn't available."); }
    finally { setBusy(false); }
  }
  function swap() {
    setFromPlace(toPlace); setToPlace(fromPlace);
    setFromQuery(toPlace?.name ?? ""); setToQuery(fromPlace?.name ?? "");
    setRoute(null);
  }

  const places = [fromPlace, toPlace].filter((place): place is AtlasPlace => Boolean(place));

  return (
    <main className="min-h-dvh bg-canvas text-ink">
      <header className="border-b border-[var(--border)] bg-surface"><div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6"><Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-ink"><HugeiconsIcon icon={ArrowLeft01Icon} size={17} /> Atlas</Link><span className="text-xs text-ink-muted">Walking directions</span></div></header>
      <div className="mx-auto grid max-w-[1200px] gap-6 p-4 sm:p-6 lg:grid-cols-[360px_minmax(0,1fr)]">
        <section>
          <p className="text-xs text-ink-muted">Verified paths only</p><h1 className="mt-2 text-3xl font-medium tracking-[-.06em]">Get directions.</h1><p className="mt-2 text-sm leading-6 text-ink-secondary">Choose a verified origin and destination. Atlas will only return a route when both are connected to reviewed pedestrian paths.</p>
          <label htmlFor="directions-campus" className="mt-6 block text-xs text-ink-secondary">Campus</label><select id="directions-campus" value={campusSlug} onChange={(event) => { setCampusSlug(event.target.value); setFromPlace(null); setToPlace(null); setRoute(null); }} className="mt-2 h-11 w-full rounded-xl bg-surface px-3 text-sm ring-1 ring-[var(--border)] outline-none">{campuses.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select>
          <div className="mt-5 space-y-3">
            <div><label htmlFor="directions-from" className="block text-xs text-ink-secondary">From</label><div className="mt-2 flex h-12 items-center gap-2 rounded-xl bg-surface px-3 ring-1 ring-[var(--border)]"><HugeiconsIcon icon={Location01Icon} size={17} className="text-ink-muted" /><input id="directions-from" value={fromQuery} onChange={(event) => { setFromQuery(event.target.value); setFromPlace(null); }} placeholder="Search origin" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-muted" /></div>{fromResults.length > 0 && !fromPlace && <div className="mt-1 rounded-xl bg-surface p-1">{fromResults.map((place) => <button type="button" key={place.slug} onClick={() => { setFromPlace(place); setFromQuery(place.name); setFromResults([]); }} className="block w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-surface-soft">{place.name} <span className="text-ink-muted">· {place.category}</span></button>)}</div>}</div>
            <div className="flex justify-end"><button type="button" onClick={swap} aria-label="Swap origin and destination" className="grid size-9 place-items-center rounded-full bg-surface text-ink-muted hover:text-accent"><HugeiconsIcon icon={ArrowUpDownIcon} size={16} /></button></div>
            <div><label htmlFor="directions-to" className="block text-xs text-ink-secondary">To</label><div className="mt-2 flex h-12 items-center gap-2 rounded-xl bg-surface px-3 ring-1 ring-[var(--border)]"><HugeiconsIcon icon={Search01Icon} size={17} className="text-ink-muted" /><input id="directions-to" value={toQuery} onChange={(event) => { setToQuery(event.target.value); setToPlace(null); }} placeholder="Search destination" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-muted" /></div>{toResults.length > 0 && !toPlace && <div className="mt-1 rounded-xl bg-surface p-1">{toResults.map((place) => <button type="button" key={place.slug} onClick={() => { setToPlace(place); setToQuery(place.name); setToResults([]); }} className="block w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-surface-soft">{place.name} <span className="text-ink-muted">· {place.category}</span></button>)}</div>}</div>
          </div>
          <button type="button" onClick={() => void findRoute()} disabled={busy || !fromPlace || !toPlace} className="mt-5 w-full rounded-full bg-accent px-5 py-3.5 text-sm font-medium text-white disabled:opacity-50">{busy ? "Finding a verified route…" : "Find walking route"}</button>
          {error && <p role="alert" className="mt-4 rounded-xl bg-rose-500/10 p-3 text-xs leading-5 text-rose-400">{error}</p>}
          {route && <div className="mt-5 rounded-2xl bg-surface p-5 ring-1 ring-[var(--border)]"><div className="flex items-center gap-2 text-accent"><HugeiconsIcon icon={Location01Icon} size={18} /><span className="text-xs font-medium">Verified walking route</span></div><div className="mt-4 flex gap-6"><div><p className="text-2xl font-medium tracking-[-.06em]">{route.estimatedWalkingMinutes} min</p><p className="mt-1 text-[11px] text-ink-muted">Estimated walk</p></div><div><p className="text-2xl font-medium tracking-[-.06em]">{route.distanceMeters} m</p><p className="mt-1 text-[11px] text-ink-muted">Path distance</p></div></div><p className="mt-4 text-xs leading-5 text-ink-muted">{route.edgeIds.length} verified path segments. {route.confidence}.</p></div>}
          {!route && <p className="mt-5 text-xs leading-5 text-ink-muted">If a route is unavailable, Atlas will not substitute a guessed path. A verified entrance connection and open pedestrian graph are required.</p>}
        </section>
        <section className="min-h-[440px] overflow-hidden rounded-[24px] bg-surface ring-1 ring-[var(--border)]"><CampusMap places={places} selectedPlace={toPlace} theme="dark" onSelect={(place) => { if (place.slug === fromPlace?.slug) return; setToPlace(place); setToQuery(place.name); }} routeGeometry={route?.geometry ?? null} /></section>
      </div>
    </main>
  );
}
