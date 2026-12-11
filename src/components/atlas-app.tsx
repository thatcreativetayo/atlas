"use client";

import { useCallback, useEffect, useMemo, useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowUpRight01Icon,
  Bookmark01Icon,
  Cancel01Icon,
  Compass01Icon,
  InformationCircleIcon,
  Location01Icon,
  Moon02Icon,
  MoreHorizontalIcon,
  Search01Icon,
  Sun01Icon,
  Tick01Icon,
  UserCircleIcon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import { campuses, type Campus } from "@/lib/campuses";
import SpotlightCard from "@/components/react-bits/spotlight-card";
import GlareHover from "@/components/react-bits/glare-hover";
import { PwaRegister } from "@/components/pwa-register";
import { CampusMap } from "@/components/map/campus-map";
import { CommandPalette } from "@/components/ui/command-palette";
import { apiConfigured, fetchCampusSnapshot, searchPlaces, sendFeedback, sendReport, type AtlasPlace, type CampusSnapshot } from "@/lib/api";
import { readCampusSnapshot, saveCampusSnapshot } from "@/lib/offline";
import { fetchCurrentUser, fetchSavedPlaces, savePlaces } from "@/lib/api";

type Tab = "explore" | "saved" | "more";
type Theme = "dark" | "light";

function Icon({ icon, size = 20 }: { icon: typeof Search01Icon; size?: number }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} />;
}

function Brand() {
  return (
    <Link href="/" aria-label="Atlas home" className="flex items-center gap-2.5 text-ink no-underline">
      <span className="grid size-8 place-items-center rounded-[11px] bg-accent text-white">
        <Icon icon={Compass01Icon} size={19} />
      </span>
      <span className="text-[21px] font-semibold tracking-[-0.07em]">atlas</span>
    </Link>
  );
}

function NavButton({ active, label, icon, onClick }: { active: boolean; label: string; icon: typeof Search01Icon; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={"flex min-h-12 items-center gap-3 rounded-2xl px-4 text-sm transition-colors " + (active ? "bg-accent-soft text-accent" : "text-ink-secondary hover:bg-surface-soft hover:text-ink")}
    >
      <Icon icon={icon} size={19} />
      <span>{label}</span>
    </button>
  );
}

export function AtlasApp() {
  const [tab, setTab] = useState<Tab>("explore");
  const [theme, setTheme] = useState<Theme>("dark");
  const [campus, setCampus] = useState<Campus>(campuses[0]);
  const [query, setQuery] = useState("");
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [savedCampuses, setSavedCampuses] = useState<string[]>([]);
  const [online, setOnline] = useState(true);
  const [locationStatus, setLocationStatus] = useState("Location is off");
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("General feedback");
  const [feedbackSaved, setFeedbackSaved] = useState(false);
  const [feedbackStatus, setFeedbackStatus] = useState<"idle" | "sending" | "sent" | "draft">("idle");
  const [feedbackError, setFeedbackError] = useState("");
  const [placeResults, setPlaceResults] = useState<AtlasPlace[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<AtlasPlace | null>(null);
  const [snapshot, setSnapshot] = useState<CampusSnapshot | null>(null);
  const [snapshotStatus, setSnapshotStatus] = useState<"loading" | "current" | "offline" | "empty">("loading");
  const [savedPlaces, setSavedPlaces] = useState<string[]>([]);
  const [savedPlaceRecords, setSavedPlaceRecords] = useState<AtlasPlace[]>([]);
  const [accountEmail, setAccountEmail] = useState<string | null>(null);
  const [accountLoaded, setAccountLoaded] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("atlas-theme");
    const storedCampus = window.localStorage.getItem("atlas-campus");
    const storedSaved = window.localStorage.getItem("atlas-saved-campuses");
    const storedPlaces = window.localStorage.getItem("atlas-saved-places");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (storedTheme === "light" || storedTheme === "dark") setTheme(storedTheme);
    if (storedCampus) {
      const match = campuses.find((item) => item.slug === storedCampus);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (match) setCampus(match);
    }
    if (storedPlaces) {
      try {
        const parsed: unknown = JSON.parse(storedPlaces);
        if (Array.isArray(parsed)) setSavedPlaces(parsed.filter((value): value is string => typeof value === "string"));
      } catch { window.localStorage.removeItem("atlas-saved-places"); }
    }
    if (storedSaved) {
      try {
        const parsed: unknown = JSON.parse(storedSaved);
        if (Array.isArray(parsed)) setSavedCampuses(parsed.filter((value): value is string => typeof value === "string"));
      } catch {
        window.localStorage.removeItem("atlas-saved-campuses");
      }
    }
    const updateOnline = () => setOnline(navigator.onLine);
    updateOnline();
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);
    return () => {
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function syncAccount() {
      try {
        const { user } = await fetchCurrentUser();
        const remote = await fetchSavedPlaces();
        if (cancelled) return;
        setAccountEmail(user.email);
        setSavedPlaces((current) => [...new Set([...current, ...remote.places.map((place) => `${place.campusSlug}/${place.slug}`)])]);
      } catch { if (!cancelled) setAccountEmail(null); }
      finally { if (!cancelled) setAccountLoaded(true); }
    }
    void syncAccount();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!accountLoaded || !accountEmail) return;
    const places = savedPlaces.map((key) => { const [campusSlug, slug] = key.split("/"); return { campusSlug, slug }; }).filter((place): place is { campusSlug: string; slug: string } => Boolean(place.campusSlug && place.slug));
    void savePlaces(places).catch(() => undefined);
  }, [savedPlaces, accountLoaded, accountEmail]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("atlas-theme", theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("atlas-campus", campus.slug);
  }, [campus]);

  useEffect(() => {
    window.localStorage.setItem("atlas-saved-campuses", JSON.stringify(savedCampuses));
  }, [savedCampuses]);

  useEffect(() => {
    window.localStorage.setItem("atlas-saved-places", JSON.stringify(savedPlaces));
  }, [savedPlaces]);

  useEffect(() => {
    let cancelled = false;
    async function loadSavedPlaceRecords() {
      const slugs = [...new Set(savedPlaces.map((key) => key.split("/")[0]).filter((value): value is string => Boolean(value)))];
      const snapshots = await Promise.all(slugs.map(async (slug) => {
        try { return await readCampusSnapshot(slug); } catch { return null; }
      }));
      if (!cancelled) {
        const records = snapshots.flatMap((item) => item?.places ?? []);
        setSavedPlaceRecords(records.filter((place) => savedPlaces.includes(`${place.campusSlug}/${place.slug}`)));
      }
    }
    void loadSavedPlaceRecords();
    return () => { cancelled = true; };
  }, [savedPlaces]);

  useEffect(() => {
    const controller = new AbortController();
    async function loadSnapshot() {
      try {
        if (apiConfigured() && navigator.onLine) {
          const fresh = await fetchCampusSnapshot(campus.slug, controller.signal);
          await saveCampusSnapshot(fresh);
          if (!controller.signal.aborted) { setSnapshot(fresh); setSnapshotStatus("current"); }
          return;
        }
      } catch { /* keep the last known-good snapshot */ }
      try {
        const cached = await readCampusSnapshot(campus.slug);
        if (!controller.signal.aborted) {
          setSnapshot(cached);
          setSnapshotStatus(cached ? "offline" : "empty");
        }
      } catch { if (!controller.signal.aborted) setSnapshotStatus("empty"); }
    }
    void loadSnapshot();
    return () => controller.abort();
  }, [campus.slug, online]);

  useEffect(() => {
    if (query.trim().length < 2 || !apiConfigured() || !online) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const result = await searchPlaces(query.trim(), campus.slug, controller.signal);
        if (!controller.signal.aborted) setPlaceResults(result.places);
      } catch { if (!controller.signal.aborted) setPlaceResults([]); }
    }, 220);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [query, campus.slug, online]);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setCommandOpen(true); }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const matchingCampuses = normalizedQuery.length < 2 ? [] : campuses.filter((item) => (item.name + " " + item.shortName + " " + item.aliases.join(" ")).toLowerCase().includes(normalizedQuery));
  const campusPlaces = snapshot?.campusSlug === campus.slug ? snapshot.places : [];
  const mapPlaces = useMemo(() => selectedPlace && !campusPlaces.some((place) => place.slug === selectedPlace.slug)
    ? [...campusPlaces, selectedPlace]
    : campusPlaces, [campusPlaces, selectedPlace]);
  const selectedPlaceKey = selectedPlace ? `${selectedPlace.campusSlug}/${selectedPlace.slug}` : "";
  const isSelectedPlaceSaved = selectedPlace ? savedPlaces.includes(selectedPlaceKey) : false;

  const savedCampusRecords = campuses.filter((item) => savedCampuses.includes(item.slug));
  const isCampusSaved = savedCampuses.includes(campus.slug);

  function toggleSavedCampus(item: Campus) {
    setSavedCampuses((current) => current.includes(item.slug) ? current.filter((slug) => slug !== item.slug) : [...current, item.slug]);
  }

  const toggleSavedPlace = useCallback((place: AtlasPlace) => {
    const key = `${place.campusSlug}/${place.slug}`;
    setSavedPlaces((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
  }, []);

  const selectPlace = useCallback((place: AtlasPlace) => {
    setSelectedPlace(place);
    setQuery("");
  }, []);

  function requestLocation() {
    if (!("geolocation" in navigator)) {
      setLocationStatus("Location is not supported by this browser");
      return;
    }
    setLocationStatus("Waiting for permission…");
    navigator.geolocation.getCurrentPosition(
      () => setLocationStatus("Location access is on"),
      (error) => {
        if (error.code === error.PERMISSION_DENIED) setLocationStatus("Location permission was denied");
        else if (error.code === error.TIMEOUT) setLocationStatus("Location request timed out");
        else setLocationStatus("Could not determine your location");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  }

  async function saveFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!feedback.trim() || feedbackStatus === "sending") return;
    setFeedbackStatus("sending");
    setFeedbackError("");
    try {
      if (!apiConfigured() || !navigator.onLine) throw new Error("offline");
      if (feedbackType === "Report map information") {
        await sendReport({ targetType: "campus", campusSlug: campus.slug, issueType: "other", note: feedback.trim() });
      } else {
        const type = feedbackType === "Something is not working" ? "bug" : feedbackType === "Suggest a feature" ? "feature" : "general";
        await sendFeedback({ type, message: feedback.trim(), campusSlug: campus.slug });
      }
      setFeedback("");
      setFeedbackSaved(true);
      setFeedbackStatus("sent");
    } catch (error) {
      const draft = { type: feedbackType, message: feedback.trim(), campusSlug: campus.slug, createdAt: new Date().toISOString(), status: "local-draft" };
      window.localStorage.setItem("atlas-feedback-draft", JSON.stringify(draft));
      setFeedbackSaved(true);
      setFeedbackStatus("draft");
      if (error instanceof Error && error.message !== "offline") setFeedbackError(error.message);
    }
  }

  return (
    <main className="min-h-dvh bg-canvas text-ink">
      <PwaRegister />
      {commandOpen ? <CommandPalette open={true} onClose={() => setCommandOpen(false)} onExplore={() => setTab("explore")} onSaved={() => setTab("saved")} onSettings={() => setTab("more")} /> : null}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-surface/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Brand />
          <div className="flex items-center gap-3 sm:gap-5">
            <button type="button" onClick={() => setCommandOpen(true)} className="hidden h-9 items-center gap-2 rounded-xl bg-surface-soft px-3 text-xs text-ink-muted transition hover:text-ink sm:inline-flex" aria-label="Open command menu"><Icon icon={Search01Icon} size={15} /><span>Search Atlas</span><kbd className="rounded-md bg-surface px-1.5 py-1 text-[10px]">⌘ K</kbd></button>
            <span className="hidden items-center gap-2 text-xs text-ink-muted sm:inline-flex">
              <span className={"size-1.5 rounded-full " + (online ? "bg-emerald-400" : "bg-amber-400")} />
              {online ? "Online" : "Offline"}
            </span>
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="grid size-10 place-items-center rounded-full text-ink-secondary transition hover:bg-surface-soft hover:text-ink"
            >
              <Icon icon={theme === "dark" ? Sun01Icon : Moon02Icon} size={19} />
            </button>
            <Link href="/account" aria-label="Account options" className="grid size-9 place-items-center rounded-full bg-accent-soft text-accent">
              <Icon icon={UserCircleIcon} size={20} />
            </Link>
            <Link href="/assistant" className="hidden h-9 items-center gap-2 rounded-full bg-accent px-4 text-xs font-medium text-white transition hover:opacity-90 sm:inline-flex"><Icon icon={SparklesIcon} size={15} /> Ask Atlas</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid min-h-[calc(100dvh-68px)] max-w-[1600px] grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden border-r border-[var(--border)] bg-surface px-4 py-7 lg:flex lg:flex-col">
          <p className="mb-3 px-4 text-xs text-ink-muted">Workspace</p>
          <nav className="flex flex-col gap-1" aria-label="Primary navigation">
            <NavButton active={tab === "explore"} label="Explore" icon={Compass01Icon} onClick={() => setTab("explore")} />
            <NavButton active={tab === "saved"} label="Saved" icon={Bookmark01Icon} onClick={() => setTab("saved")} />
            <NavButton active={tab === "more"} label="More" icon={MoreHorizontalIcon} onClick={() => setTab("more")} />
            <Link href="/directions" className="flex min-h-12 items-center gap-3 rounded-2xl px-4 text-sm text-ink-secondary transition-colors hover:bg-surface-soft hover:text-ink"><Icon icon={Location01Icon} size={19} /><span>Directions</span></Link>
            <Link href="/assistant" className="flex min-h-12 items-center gap-3 rounded-2xl px-4 text-sm text-ink-secondary transition-colors hover:bg-surface-soft hover:text-ink"><Icon icon={SparklesIcon} size={19} /><span>Assistant</span></Link>
          </nav>
          <div className="mt-auto rounded-2xl bg-surface-soft p-4">
            <p className="text-sm font-medium">Atlas for UniJos</p>
            <p className="mt-1 text-xs leading-5 text-ink-muted">Four campuses. One place to find your way.</p>
          </div>
        </aside>

        <div className="min-w-0 pb-24 lg:pb-8">
          {tab === "explore" && (
            <div className="mx-auto grid max-w-[1380px] gap-6 p-4 sm:p-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(330px,0.8fr)] lg:gap-8 lg:p-8">
              <section className="min-w-0">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 text-sm text-ink-muted">University of Jos</p>
                    <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.04] tracking-[-0.065em]">Find your way.</h1>
                    <p className="mt-2 max-w-lg text-sm leading-6 text-ink-secondary">Explore campus spaces and get to know your surroundings.</p>
                  </div>
                  <GlareHover
                    width="auto"
                    height="auto"
                    borderRadius="999px"
                    borderColor="transparent"
                    glareColor={theme === "dark" ? "#FB7185" : "#E11D48"}
                    glareOpacity={0.18}
                    glareSize={55}
                    mode="hover"
                    className="!rounded-full"
                  >
                    <button
                      type="button"
                      onClick={() => toggleSavedCampus(campus)}
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-surface-soft px-4 text-xs font-medium text-ink-secondary transition hover:text-ink"
                    >
                      <Icon icon={isCampusSaved ? Tick01Icon : Bookmark01Icon} size={16} />
                      {isCampusSaved ? "Campus saved" : "Save campus"}
                    </button>
                  </GlareHover>
                </div>

                <SpotlightCard
                  theme={theme}
                  spotlightColor={theme === "dark" ? "#FB7185" : "#E11D48"}
                  intensity={0.13}
                  borderGlow={0.16}
                  spotlightSize={360}
                  className="!rounded-[26px] !p-0"
                  style={{
                    "--spotlight-card-surface": "var(--surface)",
                    "--spotlight-card-border": "var(--border)",
                    "--spotlight-card-shadow": "none"
                  } as CSSProperties}
                >
                  <div className="relative min-h-[470px] overflow-hidden rounded-[26px] bg-[var(--map-ground)] sm:min-h-[560px]">
                    <div className="absolute inset-0 z-0"><CampusMap places={mapPlaces} selectedPlace={selectedPlace} theme={theme} onSelect={selectPlace} /></div>
                    <div className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(var(--map-line) 1px, transparent 1px), linear-gradient(90deg, var(--map-line) 1px, transparent 1px)", backgroundSize: "64px 64px", maskImage: "radial-gradient(ellipse at center, black 10%, transparent 76%)" }} />
                    <div className="pointer-events-none absolute left-1/2 top-1/2 size-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10" />
                    <div className="pointer-events-none absolute left-1/2 top-1/2 size-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10" />
                    <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-3 sm:inset-x-5 sm:top-5">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setCampusMenuOpen((value) => !value)}
                          aria-expanded={campusMenuOpen}
                          className="flex min-h-12 items-center gap-3 rounded-2xl bg-surface px-3.5 py-2 text-left shadow-[0_8px_28px_rgba(0,0,0,0.12)]"
                        >
                          <span className="grid size-8 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={Location01Icon} size={17} /></span>
                          <span className="min-w-0"><span className="block text-[10px] text-ink-muted">Selected campus</span><span className="block text-sm font-medium">{campus.shortName}</span></span>
                          <Icon icon={ArrowDown01Icon} size={15} />
                        </button>
                        {campusMenuOpen && (
                          <div className="absolute left-0 top-[calc(100%+8px)] z-30 w-[260px] rounded-2xl bg-surface p-2 shadow-[0_18px_55px_rgba(0,0,0,0.28)]">
                            {campuses.map((item) => (
                              <button
                                type="button"
                                key={item.slug}
                                onClick={() => { setCampus(item); setCampusMenuOpen(false); setQuery(""); setSelectedPlace(null); }}
                                className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition hover:bg-surface-soft"
                              >
                                <span><span className="block text-sm font-medium">{item.shortName}</span><span className="mt-0.5 block text-xs text-ink-muted">{item.name}</span></span>
                                {item.slug === campus.slug && <Icon icon={Tick01Icon} size={17} />}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      <button type="button" onClick={requestLocation} aria-label="Use my location" className="grid size-11 place-items-center rounded-2xl bg-surface text-ink-secondary shadow-[0_8px_28px_rgba(0,0,0,0.12)] transition hover:text-accent">
                        <Icon icon={Location01Icon} size={19} />
                      </button>
                    </div>
                    {!mapPlaces.length ? (
                      <div className="absolute inset-0 z-[1] grid place-items-center px-6 pt-16 text-center">
                        <div className="max-w-[390px]">
                          <div className="mx-auto mb-5 grid size-14 place-items-center rounded-[19px] bg-surface text-accent shadow-[0_8px_28px_rgba(0,0,0,0.12)]">
                            <Icon icon={Location01Icon} size={25} />
                          </div>
                          <p className="text-xs text-ink-muted">Campus map</p>
                          <h2 className="mt-3 text-3xl font-medium tracking-[-0.06em] sm:text-4xl">A clearer way around <span className="text-accent">{campus.shortName}.</span></h2>
                          <p className="mx-auto mt-3 max-w-[340px] text-sm leading-6 text-ink-secondary">We&apos;re validating building locations, entrances and walkable paths before publishing directions.</p>
                          <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-xs text-ink-secondary">
                            <span className="size-1.5 rounded-full bg-amber-400" />
                            Map data being verified
                          </span>
                        </div>
                      </div>
                    ) : null}
                    {selectedPlace ? (
                      <div className="absolute bottom-4 right-4 z-20 max-w-[min(320px,calc(100%-2rem))] rounded-2xl bg-surface p-4 shadow-xl">
                        <p className="text-xs text-ink-muted">{selectedPlace.category}</p>
                        <p className="mt-1 text-sm font-medium">{selectedPlace.name}</p>
                        <p className="mt-1 text-xs text-ink-muted">{selectedPlace.department ?? campus.shortName}</p>
                        <div className="mt-3 flex gap-2">
                          <button type="button" onClick={() => toggleSavedPlace(selectedPlace)} className="rounded-full bg-accent-soft px-3 py-2 text-xs text-accent">
                            {isSelectedPlaceSaved ? "Saved" : "Save place"}
                          </button>
                          <button type="button" onClick={() => setSelectedPlace(null)} className="rounded-full bg-surface-soft px-3 py-2 text-xs text-ink-secondary">Close</button>
                        </div>
                      </div>
                    ) : null}
                    <div className="absolute bottom-4 left-4 z-10 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full bg-surface/90 px-3 py-2 text-[11px] text-ink-muted backdrop-blur sm:bottom-5 sm:left-5">
                      <Icon icon={InformationCircleIcon} size={14} />
                      <span>{snapshot?.campusSlug !== campus.slug ? "Checking campus data…" : snapshotStatus === "current" ? "Campus data is current" : snapshotStatus === "offline" ? "Showing saved campus data" : locationStatus}</span>
                    </div>
                  </div>
                </SpotlightCard>
              </section>

              <aside className="flex min-w-0 flex-col gap-5">
                <div>
                  <label htmlFor="atlas-search" className="mb-2 block text-sm font-medium">Search Atlas</label>
                  <div className="flex h-13 items-center gap-3 rounded-2xl bg-surface px-4 ring-1 ring-[var(--border)] transition focus-within:ring-2 focus-within:ring-accent/60">
                    <Icon icon={Search01Icon} size={19} />
                    <input id="atlas-search" value={query} onChange={(event) => { setQuery(event.target.value); setPlaceResults([]); }} placeholder="Search a place, faculty or department…" className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted" />
                    {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); setPlaceResults([]); }} className="text-ink-muted hover:text-ink"><Icon icon={Cancel01Icon} size={16} /></button>}
                  </div>
                  {query && (
                    <div className="mt-3 rounded-2xl bg-surface p-2">
                      {placeResults.map((place) => (
                        <button type="button" key={place.slug} onClick={() => selectPlace(place)} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-surface-soft">
                          <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={Location01Icon} size={17} /></span>
                          <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{place.name}</span><span className="block text-xs text-ink-muted">{place.category} · verified</span></span>
                          <Icon icon={ArrowUpRight01Icon} size={16} />
                        </button>
                      ))}
                      {matchingCampuses.length ? matchingCampuses.map((item) => (
                        <button type="button" key={item.slug} onClick={() => { setCampus(item); setQuery(""); setSelectedPlace(null); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-surface-soft">
                          <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={Location01Icon} size={17} /></span>
                          <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{item.name}</span><span className="block text-xs text-ink-muted">Campus · Map data being verified</span></span>
                          <Icon icon={ArrowUpRight01Icon} size={16} />
                        </button>
                      )) : null}
                      {!placeResults.length && !matchingCampuses.length && <p className="px-3 py-4 text-xs leading-5 text-ink-muted">{apiConfigured() ? "No verified places or campus names matched." : "Connect atlas-api to search verified campus places."}</p>}
                      {placeResults.length > 0 && <p className="px-3 pb-2 pt-1 text-[10px] text-ink-muted">Verified place records · {placeResults.length} results</p>}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div><h2 className="text-lg font-medium tracking-[-0.04em]">Your campuses</h2><p className="mt-1 text-xs text-ink-muted">Explore all four UniJos campuses.</p></div>
                  <span className="text-xs text-ink-muted">04</span>
                </div>

                <SpotlightCard
                  theme={theme}
                  spotlightColor={theme === "dark" ? "#FB7185" : "#E11D48"}
                  intensity={0.1}
                  borderGlow={0.12}
                  spotlightSize={260}
                  className="!rounded-[24px] !p-2"
                  style={{
                    "--spotlight-card-surface": "var(--surface)",
                    "--spotlight-card-border": "var(--border)",
                    "--spotlight-card-shadow": "none"
                  } as CSSProperties}
                >
                  <div className="relative z-[2]">
                    {campuses.map((item) => (
                      <div key={item.slug} className="flex items-center gap-3 rounded-2xl px-3 py-3 transition hover:bg-surface-soft">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={Location01Icon} size={18} /></span>
                        <button type="button" onClick={() => setCampus(item)} className="min-w-0 flex-1 text-left">
                          <span className="block truncate text-sm font-medium">{item.shortName}</span>
                          <span className="mt-0.5 block truncate text-xs text-ink-muted">{item.name}</span>
                        </button>
                        <button type="button" onClick={() => toggleSavedCampus(item)} aria-label={savedCampuses.includes(item.slug) ? "Remove saved campus" : "Save campus"} className="grid size-9 shrink-0 place-items-center rounded-full text-ink-muted transition hover:bg-accent-soft hover:text-accent">
                          <Icon icon={savedCampuses.includes(item.slug) ? Tick01Icon : Bookmark01Icon} size={17} />
                        </button>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>

                <div className="rounded-2xl bg-surface-soft p-4">
                  <div className="flex items-center gap-2 text-sm font-medium"><Icon icon={InformationCircleIcon} size={17} /> Campus coverage</div>
                  <p className="mt-2 text-xs leading-5 text-ink-secondary">{campusPlaces.length ? `${campusPlaces.length} verified places are available in this campus snapshot.` : "The campus is listed, but verified building records have not been published yet. Directions unlock when verified entrances and pedestrian paths are imported."}</p>
                </div>
              </aside>
            </div>
          )}

          {tab === "saved" && (
            <section className="mx-auto max-w-[980px] px-4 py-10 sm:px-8 sm:py-14">
              <p className="text-sm text-ink-muted">Your library</p>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
                <div><h1 className="text-3xl font-medium tracking-[-0.06em] sm:text-4xl">Saved</h1><p className="mt-2 text-sm text-ink-secondary">Keep your favourite campuses close.</p></div>
                <span className="rounded-full bg-surface-soft px-3 py-1.5 text-xs text-ink-muted">{savedCampusRecords.length} saved</span>
              </div>
              {savedCampusRecords.length || savedPlaces.length ? (
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {savedPlaces.map((key) => {
                    const place = savedPlaceRecords.find((item) => `${item.campusSlug}/${item.slug}` === key);
                    if (!place) return null;
                    return <SpotlightCard key={key} theme={theme} intensity={0.1} spotlightColor={theme === "dark" ? "#FB7185" : "#E11D48"} className="!rounded-2xl !p-4" style={{ "--spotlight-card-surface": "var(--surface)", "--spotlight-card-border": "var(--border)", "--spotlight-card-shadow": "none" } as CSSProperties}><div className="relative z-[2] flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={Location01Icon} /></span><div className="min-w-0 flex-1"><p className="text-sm font-medium">{place.name}</p><p className="mt-1 text-xs text-ink-muted">{place.category}</p></div><button type="button" onClick={() => toggleSavedPlace(place)} aria-label="Remove saved place" className="grid size-9 place-items-center rounded-full text-ink-muted hover:bg-surface-soft"><Icon icon={Cancel01Icon} size={16} /></button></div></SpotlightCard>;
                  })}
                  {savedCampusRecords.map((item) => (
                    <SpotlightCard key={item.slug} theme={theme} intensity={0.1} spotlightColor={theme === "dark" ? "#FB7185" : "#E11D48"} className="!rounded-2xl !p-4" style={{ "--spotlight-card-surface": "var(--surface)", "--spotlight-card-border": "var(--border)", "--spotlight-card-shadow": "none" } as CSSProperties}>
                      <div className="relative z-[2] flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={Location01Icon} /></span>
                        <div className="min-w-0 flex-1"><p className="text-sm font-medium">{item.shortName}</p><p className="mt-1 text-xs text-ink-muted">{item.name}</p></div>
                        <button type="button" onClick={() => toggleSavedCampus(item)} aria-label="Remove saved campus" className="grid size-9 place-items-center rounded-full text-ink-muted hover:bg-surface-soft"><Icon icon={Cancel01Icon} size={16} /></button>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              ) : (
                <div className="mt-10 rounded-[28px] bg-surface px-6 py-14 text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent"><Icon icon={Bookmark01Icon} size={23} /></span>
                  <h2 className="mt-5 text-lg font-medium">Nothing saved yet</h2>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-ink-secondary">Save a campus from Explore and it will show up here. Saved places will be added when verified place data is available.</p>
                  <button type="button" onClick={() => setTab("explore")} className="mt-6 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition hover:opacity-90">Explore campuses</button>
                </div>
              )}
            </section>
          )}

          {tab === "more" && (
            <section className="mx-auto max-w-[900px] px-4 py-10 sm:px-8 sm:py-14">
              <p className="text-sm text-ink-muted">Preferences and support</p>
              <h1 className="mt-2 text-3xl font-medium tracking-[-0.06em] sm:text-4xl">More</h1>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Link href="/assistant" className="flex items-center gap-3 rounded-2xl bg-surface p-4 ring-1 ring-[var(--border)] transition hover:bg-surface-soft"><span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={SparklesIcon} /></span><span><span className="block text-sm font-medium">Ask Atlas</span><span className="mt-1 block text-xs text-ink-muted">Find verified places and campus guidance.</span></span></Link>
                <Link href="/directions" className="flex items-center gap-3 rounded-2xl bg-surface p-4 ring-1 ring-[var(--border)] transition hover:bg-surface-soft"><span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={Location01Icon} /></span><span><span className="block text-sm font-medium">Walking directions</span><span className="mt-1 block text-xs text-ink-muted">Route between verified campus entrances.</span></span></Link>
                <Link href="/account" className="flex items-center gap-3 rounded-2xl bg-surface p-4 ring-1 ring-[var(--border)] transition hover:bg-surface-soft"><span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={UserCircleIcon} /></span><span><span className="block text-sm font-medium">{accountEmail ?? "Your account"}</span><span className="mt-1 block text-xs text-ink-muted">Sign in and sync saved places.</span></span></Link>
                <Link href="/sharing" className="flex items-center gap-3 rounded-2xl bg-surface p-4 ring-1 ring-[var(--border)] transition hover:bg-surface-soft"><span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={Location01Icon} /></span><span><span className="block text-sm font-medium">Location sharing</span><span className="mt-1 block text-xs text-ink-muted">Temporary links with recipient consent.</span></span></Link>
                <Link href="/admin" className="flex items-center gap-3 rounded-2xl bg-surface p-4 ring-1 ring-[var(--border)] transition hover:bg-surface-soft"><span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={InformationCircleIcon} /></span><span><span className="block text-sm font-medium">Moderation dashboard</span><span className="mt-1 block text-xs text-ink-muted">Private data review and imports.</span></span></Link>
              </div>
              <p className="mt-2 text-sm text-ink-secondary">Make Atlas feel right for you.</p>

              <div className="mt-8 divide-y divide-[var(--border)] rounded-[24px] bg-surface px-5 sm:px-7">
                <div className="flex items-center justify-between gap-5 py-5">
                  <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={theme === "dark" ? Moon02Icon : Sun01Icon} /></span><span><span className="block text-sm font-medium">Appearance</span><span className="mt-1 block text-xs text-ink-muted">Choose your preferred theme.</span></span></div>
                  <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="rounded-full bg-surface-soft px-4 py-2.5 text-xs font-medium text-ink-secondary">{theme === "dark" ? "Dark mode" : "Light mode"}</button>
                </div>
                <div className="flex items-center justify-between gap-5 py-5">
                  <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={Location01Icon} /></span><span><span className="block text-sm font-medium">Location</span><span className="mt-1 block text-xs text-ink-muted">{locationStatus}</span></span></div>
                  <button type="button" onClick={requestLocation} className="rounded-full bg-surface-soft px-4 py-2.5 text-xs font-medium text-ink-secondary">Enable</button>
                </div>
                <div className="flex items-center justify-between gap-5 py-5">
                  <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent"><Icon icon={InformationCircleIcon} /></span><span><span className="block text-sm font-medium">Campus data</span><span className="mt-1 block text-xs text-ink-muted">No verified campus snapshot is available yet.</span></span></div>
                  <span className="rounded-full bg-surface-soft px-3 py-2 text-[11px] text-ink-muted">Not ready</span>
                </div>
              </div>

              <div className="mt-8">
                <div className="mb-4 flex items-center gap-2"><Icon icon={InformationCircleIcon} size={18} /><h2 className="text-lg font-medium tracking-[-0.04em]">Send feedback</h2></div>
                <form onSubmit={saveFeedback} className="rounded-[24px] bg-surface p-5 sm:p-7">
                  <label className="block text-sm font-medium" htmlFor="feedback-type">What is this about?</label>
                  <select id="feedback-type" value={feedbackType} onChange={(event) => setFeedbackType(event.target.value)} className="mt-2 h-12 w-full rounded-xl bg-surface-soft px-4 text-sm text-ink outline-none focus:ring-2 focus:ring-accent/50">
                    <option>General feedback</option>
                    <option>Report map information</option>
                    <option>Something is not working</option>
                    <option>Suggest a feature</option>
                  </select>
                  <label className="mt-5 block text-sm font-medium" htmlFor="feedback-message">Your message</label>
                  <textarea id="feedback-message" required value={feedback} onChange={(event) => { setFeedback(event.target.value); setFeedbackSaved(false); }} rows={4} placeholder="Tell us what could be better…" className="mt-2 w-full resize-y rounded-xl bg-surface-soft px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-muted focus:ring-2 focus:ring-accent/50" />
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="max-w-sm text-xs leading-5 text-ink-muted">{apiConfigured() ? "Submissions go to the Atlas API for review. If offline, Atlas keeps a local draft." : "Connect atlas-api to submit feedback. Until then, drafts stay on this device."}</p>
                    <button type="submit" disabled={feedbackStatus === "sending"} className="rounded-full bg-accent px-5 py-3 text-xs font-medium text-white transition hover:opacity-90 disabled:opacity-60">{feedbackStatus === "sending" ? "Sending…" : "Send feedback"}</button>
                  </div>
                  {feedbackSaved && <p role="status" className="mt-4 text-xs text-emerald-400">{feedbackStatus === "sent" ? "Thanks — your submission was received." : "Saved locally as a draft. It has not been sent."}</p>}
                  {feedbackError && <p role="alert" className="mt-2 text-xs text-rose-400">{feedbackError}</p>}
                </form>
              </div>
            </section>
          )}
        </div>
      </div>

      <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-40 flex h-[calc(68px+env(safe-area-inset-bottom))] items-center justify-around border-t border-[var(--border)] bg-surface/95 px-5 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
        <button type="button" onClick={() => setTab("explore")} className={"flex min-w-16 flex-col items-center gap-1 text-[10px] " + (tab === "explore" ? "text-accent" : "text-ink-muted")}><Icon icon={Compass01Icon} size={20} /><span>Explore</span></button>
        <button type="button" onClick={() => setTab("saved")} className={"flex min-w-16 flex-col items-center gap-1 text-[10px] " + (tab === "saved" ? "text-accent" : "text-ink-muted")}><Icon icon={Bookmark01Icon} size={20} /><span>Saved</span></button>
        <button type="button" onClick={() => setTab("more")} className={"flex min-w-16 flex-col items-center gap-1 text-[10px] " + (tab === "more" ? "text-accent" : "text-ink-muted")}><Icon icon={MoreHorizontalIcon} size={20} /><span>More</span></button>
        <Link href="/assistant" className="flex min-w-16 flex-col items-center gap-1 text-[10px] text-ink-muted"><Icon icon={SparklesIcon} size={20} /><span>Ask</span></Link>
      </nav>
    </main>
  );
}
