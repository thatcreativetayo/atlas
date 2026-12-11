"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, ArrowRight01Icon, Compass01Icon, Bookmark01Icon, Settings01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

type Command = { id: string; label: string; description: string; group: string; icon: typeof Search01Icon; action: () => void };

export function CommandPalette({ open, onClose, onExplore, onSaved, onSettings }: {
  open: boolean; onClose: () => void; onExplore: () => void; onSaved: () => void; onSettings: () => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const commands = useMemo<Command[]>(() => [
    { id: "explore", label: "Explore campuses", description: "Search places and browse the map", group: "Navigate", icon: Compass01Icon, action: onExplore },
    { id: "saved", label: "Open saved", description: "Your saved campuses and places", group: "Navigate", icon: Bookmark01Icon, action: onSaved },
    { id: "settings", label: "Preferences", description: "Appearance and feedback", group: "Navigate", icon: Settings01Icon, action: onSettings },
  ], [onExplore, onSaved, onSettings]);
  const filtered = useMemo(() => commands.filter((item) => `${item.label} ${item.description}`.toLowerCase().includes(query.toLowerCase())), [commands, query]);
  useEffect(() => {
    if (!open) { setQuery(""); setActive(0); return; }
    const id = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(id);
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowDown") { event.preventDefault(); setActive((value) => Math.min(value + 1, filtered.length - 1)); }
      if (event.key === "ArrowUp") { event.preventDefault(); setActive((value) => Math.max(value - 1, 0)); }
      if (event.key === "Enter" && filtered[active]) { event.preventDefault(); filtered[active]!.action(); onClose(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, active, filtered, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/55 px-4 pt-[min(18vh,140px)] backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-label="Atlas command menu" className="w-full max-w-[560px] overflow-hidden rounded-[22px] border border-[var(--border)] bg-surface shadow-[0_28px_100px_rgba(0,0,0,.4)]">
        <div className="flex h-14 items-center gap-3 px-4">
          <HugeiconsIcon icon={Search01Icon} size={19} className="text-ink-muted" />
          <input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); }} onKeyDown={(event) => { if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter") event.preventDefault(); }} placeholder="Search Atlas or jump to…" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-muted" />
          <button type="button" onClick={onClose} aria-label="Close command menu" className="grid size-8 place-items-center rounded-lg text-ink-muted hover:bg-surface-soft"><HugeiconsIcon icon={Cancel01Icon} size={16} /></button>
        </div>
        <div className="border-t border-[var(--border)] p-2">
          <p className="px-3 py-2 text-[10px] font-medium uppercase tracking-[.12em] text-ink-muted">Quick navigation</p>
          {filtered.length ? filtered.map((item, index) => (
            <button key={item.id} type="button" onMouseEnter={() => setActive(index)} onClick={() => { item.action(); onClose(); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${active === index ? "bg-accent-soft text-accent" : "text-ink-secondary hover:bg-surface-soft"}`}>
              <span className="grid size-9 place-items-center rounded-xl bg-surface-soft"><HugeiconsIcon icon={item.icon} size={17} /></span>
              <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{item.label}</span><span className="mt-0.5 block text-xs text-ink-muted">{item.description}</span></span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
            </button>
          )) : <p className="px-3 py-8 text-center text-xs text-ink-muted">No matching actions.</p>}
        </div>
        <footer className="flex items-center justify-between border-t border-[var(--border)] px-4 py-3 text-[10px] text-ink-muted"><span>Atlas command menu · inspired by 21st.dev patterns</span><span>↑ ↓ navigate · esc close</span></footer>
      </section>
    </div>
  );
}
