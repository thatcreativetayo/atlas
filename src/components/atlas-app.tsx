"use client";

import { useEffect, useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowUpRight01Icon,
  Bookmark01Icon,
  Cancel01Icon,
  CommandIcon,
  Compass01Icon,
  Location01Icon,
  Moon02Icon,
  MoreHorizontalIcon,
  Search01Icon,
  Sun01Icon,
  Tick01Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import { campuses, type Campus } from "@/lib/campuses";
import { PwaRegister } from "@/components/pwa-register";

type Tab = "explore" | "saved" | "more";

function Icon({ icon, size = 20 }: { icon: typeof Search01Icon; size?: number }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} />;
}

export function AtlasApp() {
  const [campus, setCampus] = useState<Campus>(campuses[0]);
  const [tab, setTab] = useState<Tab>("explore");
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [campusOpen, setCampusOpen] = useState(false);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("atlas-theme");
    if (storedTheme === "light" || storedTheme === "dark") setTheme(storedTheme);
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
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("atlas-theme", theme);
  }, [theme]);

  const filteredCampuses = useMemo(
    () => campuses.filter((item) => `${item.name} ${item.aliases.join(" ")}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <main className="atlas-root">
      <PwaRegister />
      <header className="topbar">
        <a className="brand" href="/" aria-label="Atlas home">
          <span className="brand-mark"><span /></span>
          <span className="brand-name">atlas</span>
        </a>
        <div className="topbar-actions">
          <span className={online ? "connection-state" : "connection-state is-offline"}>
            <span className="connection-dot" />
            {online ? "Online" : "Offline"}
          </span>
          <button className="icon-button theme-toggle" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}>
            <Icon icon={theme === "light" ? Moon02Icon : Sun01Icon} />
          </button>
          <button className="avatar-button" aria-label="Open account menu"><Icon icon={UserCircleIcon} size={19} /></button>
        </div>
      </header>

      <div className="app-layout">
        <aside className="side-rail" aria-label="Primary navigation">
          <button className={tab === "explore" ? "rail-item active" : "rail-item"} onClick={() => setTab("explore")} aria-label="Explore"><Icon icon={Compass01Icon} size={21} /><span>Explore</span></button>
          <button className={tab === "saved" ? "rail-item active" : "rail-item"} onClick={() => setTab("saved")} aria-label="Saved"><Icon icon={Bookmark01Icon} size={21} /><span>Saved</span></button>
          <button className={tab === "more" ? "rail-item active" : "rail-item"} onClick={() => setTab("more")} aria-label="More"><Icon icon={MoreHorizontalIcon} size={21} /><span>More</span></button>
          <div className="rail-spacer" />
          <span className="rail-version">BETA</span>
        </aside>

        <section className="workspace">
          <div className="map-stage">
            <div className="map-top-controls">
              <div className="campus-control-wrap">
                <button className="campus-select" onClick={() => setCampusOpen(!campusOpen)} aria-expanded={campusOpen}>
                  <span className="campus-symbol"><Icon icon={Location01Icon} size={18} /></span>
                  <span className="campus-select-copy"><small>YOUR CAMPUS</small><strong>{campus.shortName}</strong></span>
                  <span className="chevron" aria-hidden="true"><Icon icon={ArrowDown01Icon} size={16} /></span>
                </button>
                {campusOpen && (
                  <div className="campus-menu">
                    <div className="menu-heading">Choose a campus</div>
                    {campuses.map((item) => (
                      <button key={item.slug} className={item.slug === campus.slug ? "campus-option selected" : "campus-option"} onClick={() => { setCampus(item); setCampusOpen(false); setQuery(""); }}>
                        <span><strong>{item.shortName}</strong><small>{item.name}</small></span>
                        {item.slug === campus.slug && <span className="selected-check" aria-hidden="true"><Icon icon={Tick01Icon} size={16} /></span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="map-controls">
                <button className="map-control-button" aria-label="Locate me" title="Locate me"><Icon icon={Location01Icon} /></button>
                <button className="map-control-button" aria-label="Map options" title="Map options"><Icon icon={MoreHorizontalIcon} /></button>
              </div>
            </div>

            <div className="map-placeholder" aria-label="Campus map not yet available">
              <div className="map-grid" />
              <div className="map-orbit orbit-one" />
              <div className="map-orbit orbit-two" />
              <div className="map-empty">
                <div className="map-empty-icon"><Icon icon={Location01Icon} size={26} /></div>
                <span className="eyebrow">CAMPUS MAP</span>
                <h1>Your campus, <em>within reach.</em></h1>
                <p>We're preparing verified map data for {campus.shortName}. Search and campus discovery will become available as locations are reviewed.</p>
                <span className="coverage-pill"><span /> Map data being verified</span>
              </div>
              <div className="map-attribution">ATLAS CAMPUS MAP <span>·</span> DATA COVERAGE IN PROGRESS</div>
            </div>

            <div className="search-panel">
              <div className="search-heading">
                <div><span className="eyebrow">FIND YOUR WAY</span><h2>Where to?</h2></div>
                <span className="search-shortcut"><Icon icon={CommandIcon} size={12} /> <span>K</span></span>
              </div>
              <label className="search-field">
                <Icon icon={Search01Icon} size={21} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search places, faculties, hostels..." aria-label="Search campus places" />
                {query && <button type="button" className="clear-search" onClick={() => setQuery("")} aria-label="Clear search"><Icon icon={Cancel01Icon} size={17} /></button>}
              </label>
              {query ? (
                <div className="search-results">
                  <span className="result-label">CAMPUSES</span>
                  {filteredCampuses.length ? filteredCampuses.map((item) => (
                    <button className="search-result" key={item.slug} onClick={() => { setCampus(item); setQuery(""); }}>
                      <span className="result-icon"><Icon icon={Location01Icon} /></span>
                      <span><strong>{item.name}</strong><small>Campus · Map data being verified</small></span>
                      <span className="result-arrow" aria-hidden="true"><Icon icon={ArrowUpRight01Icon} size={16} /></span>
                    </button>
                  )) : <p className="no-results">No campus matches. Place search will be available as verified data is added.</p>}
                </div>
              ) : (
                <div className="search-suggestions">
                  <span className="result-label">EXPLORE ATLAS</span>
                  <div className="suggestion-row">
                    <span className="suggestion-icon"><Icon icon={Compass01Icon} /></span>
                    <span><strong>Explore campus</strong><small>Browse places and facilities</small></span>
                    <span className="coming-soon">COMING SOON</span>
                  </div>
                </div>
              )}
              <div className="search-footer"><span>FOUR CAMPUSES</span><span>UNIVERSITY OF JOS</span></div>
            </div>

            <div className="map-status"><span className="status-dot" /> {online ? "Campus data not downloaded" : "Offline · No saved campus data"} <span className="status-divider">/</span> <button onClick={() => setCampusOpen(true)}>Change campus</button></div>
          </div>
        </section>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <button className={tab === "explore" ? "mobile-nav-item active" : "mobile-nav-item"} onClick={() => setTab("explore")}><Icon icon={Compass01Icon} /><span>Explore</span></button>
        <button className={tab === "saved" ? "mobile-nav-item active" : "mobile-nav-item"} onClick={() => setTab("saved")}><Icon icon={Bookmark01Icon} /><span>Saved</span></button>
        <button className={tab === "more" ? "mobile-nav-item active" : "mobile-nav-item"} onClick={() => setTab("more")}><Icon icon={MoreHorizontalIcon} /><span>More</span></button>
      </nav>
    </main>
  );
}
