"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon, Bookmark01Icon, Compass01Icon, InformationCircleIcon, MoreHorizontalIcon, Tick01Icon, Alert02Icon } from "@hugeicons/core-free-icons";

function Icon({ icon, size = 18 }: { icon: typeof Compass01Icon; size?: number }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} />;
}

const colors = [
  { name: "canvas", light: "#FAF8F9", dark: "#0D0B10", token: "bg-canvas" },
  { name: "surface", light: "#FFFFFF", dark: "#151219", token: "bg-surface" },
  { name: "soft surface", light: "#F3F1F2", dark: "#1D1922", token: "bg-surface-soft" },
  { name: "ink", light: "#21191E", dark: "#F8F5F7", token: "text-ink" },
  { name: "secondary ink", light: "#62565D", dark: "#B7AEB8", token: "text-ink-secondary" },
  { name: "muted ink", light: "#81747B", dark: "#8A818D", token: "text-ink-muted" },
  { name: "atlas rose", light: "#E11D48", dark: "#FB7185", token: "bg-accent" },
  { name: "rose tint", light: "#FFF1F2", dark: "#321923", token: "bg-accent-soft" },
];

const typeStyles = [
  { name: "display", size: "36 / 42", className: "text-4xl font-medium tracking-[-0.055em]", sample: "Find your way." },
  { name: "heading one", size: "28 / 34", className: "text-[28px] font-medium tracking-[-0.045em]", sample: "Explore your campus" },
  { name: "heading two", size: "22 / 28", className: "text-[22px] font-medium tracking-[-0.035em]", sample: "Places around you" },
  { name: "heading three", size: "18 / 24", className: "text-lg font-medium tracking-[-0.025em]", sample: "Popular destinations" },
  { name: "body", size: "14 / 22", className: "text-sm leading-[22px]", sample: "A clear, comfortable reading size for everyday interface content." },
];

const spacing = [
  { name: "2", value: 8 },
  { name: "3", value: 12 },
  { name: "4", value: 16 },
  { name: "5", value: 20 },
  { name: "6", value: 24 },
  { name: "8", value: 32 },
  { name: "10", value: 40 },
  { name: "12", value: 48 },
];

function Section({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 py-16 sm:py-20">
      <div className="mb-9 flex flex-col gap-2 sm:mb-11">
        <h2 className="text-xl font-medium tracking-[-0.035em] text-ink sm:text-2xl">{title}</h2>
        {note ? <p className="max-w-xl text-sm leading-6 text-ink-secondary">{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

function Swatch({ name, value, token }: { name: string; value: string; token: string }) {
  return (
    <div className="group min-w-0">
      <div
        className="mb-3 aspect-[1.7] rounded-2xl ring-1 ring-black/[0.035] transition-transform duration-200 group-hover:-translate-y-0.5"
        style={{ backgroundColor: value }}
      />
      <p className="text-sm font-medium text-ink">{name}</p>
      <p className="mt-1 font-mono text-[11px] text-ink-muted">{value}</p>
      <p className="mt-1 text-[11px] text-ink-muted">{token}</p>
    </div>
  );
}

export default function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState("Explore");
  const [selectedFilter, setSelectedFilter] = useState("All places");
  const [enabled, setEnabled] = useState(true);
  const [saved, setSaved] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const navigationItems: { icon: ReactNode; label: string }[] = [
    { icon: <Icon icon={Compass01Icon} size={20} />, label: "Explore" },
    { icon: <Icon icon={Bookmark01Icon} size={20} />, label: "Saved" },
    { icon: <Icon icon={MoreHorizontalIcon} size={20} />, label: "More" },
  ];

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", darkMode ? "dark" : "light");
    return () => root.removeAttribute("data-theme");
  }, [darkMode]);

  return (
    <main className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-30 bg-black/3 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
            <span className="text-[17px] font-semibold tracking-[-0.06em]">atlas</span>
          </Link>
          <div className="flex items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={darkMode}
              aria-label="Toggle dark mode preview"
              onClick={() => setDarkMode((value) => !value)}
              className="flex items-center gap-2.5 rounded-full px-3 py-2 text-xs text-ink-secondary transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{darkMode ? "Dark mode" : "Light mode"}</span>
              <span className={`relative h-5 w-9 rounded-full transition-colors ${darkMode ? "bg-accent" : "bg-ink-muted/30"}`}>
                <span className={`absolute top-0.5 size-4 rounded-full bg-white shadow-sm transition-transform ${darkMode ? "translate-x-4" : "translate-x-0.5"}`} />
              </span>
            </button>
            <Link href="/" className="rounded-full px-4 py-2.5 text-xs text-ink-secondary flex items-center gap-1 justify-center transition-colors bg-surface-soft hover:text-ink">
              Back to atlas <Icon icon={ArrowUpRight01Icon} size={14} />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[170px_minmax(0,820px)] lg:gap-20 lg:px-12">
        <aside className="sticky top-[68px] z-20 -mx-5 flex gap-1 overflow-x-auto bg-canvas/95 px-5 py-3 backdrop-blur lg:mx-0 lg:block lg:h-[calc(100vh-68px)] lg:overflow-visible lg:bg-transparent lg:px-0 lg:py-12">
          <p className="hidden px-3 pb-3 text-[14px] text-accent font-medium tracking-[-0.01em] lg:block">On this page</p>
          {[
            ["Foundations", "foundations"],
            ["Colour", "colour"],
            ["Typography", "typography"],
            ["Spacing", "spacing"],
            ["Components", "components"],
            ["Buttons", "buttons"],
            ["Inputs", "inputs"],
            ["Navigation", "navigation"],
            ["Feedback", "feedback"],
          ].map(([label, id]) => (
            <a
              key={id}
              href={id === "foundations" ? "#top" : `#${id}`}
              className="shrink-0 rounded-full px-4 py-2.5 text-xs text-ink-secondary transition-colors hover:bg-surface-soft hover:text-ink lg:block lg:rounded-full"
            >
              {label}
            </Link>
          ))}
        </aside>

        <div className="min-w-0 pb-20">
          <section id="top" className="flex min-h-[440px] flex-col justify-center py-20 sm:min-h-[520px] sm:py-28">
            <h1 className="max-w-2xl text-[clamp(3.25rem,8vw,4rem)] font-medium leading-[0.98] tracking-[-0.03em]">
              Made to feel
              <span className="text-accent"> effortless.</span>
            </h1>
            <p className="mt-2 max-w-md text-sm leading-7 text-ink-secondary sm:text-base">
              A quieter interface for finding your way around campus. Clear type, considered spacing and just enough colour.
            </p>
          </section>

          <Section id="foundations" title="Foundations" note="A small set of deliberate decisions, reused consistently across the product.">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Clarity", "Content leads. Decoration stays out of the way."],
                ["Space", "Room to scan, pause and understand."],
                ["Restraint", "Rose is an accent, not a background strategy."],
              ].map(([title, description]) => (
                <div key={title} className="py-4 sm:pr-5">
                  <p className="mb-2 text-sm font-medium">{title}</p>
                  <p className="text-sm leading-6 text-ink-secondary">{description}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="colour" title="Colour" note="Warm neutrals form the canvas. Rose marks the important moments; semantic colours are reserved for feedback.">
            <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 sm:gap-x-6">
              {colors.map((color) => <Swatch key={color.name} name={color.name} value={darkMode ? color.dark : color.light} token={color.token} />)}
            </div>
            <div className="mt-12 flex flex-wrap gap-3">
              {(darkMode
                ? [["Success", "#173326", "#8BE0B1"], ["Warning", "#382B17", "#F3C879"], ["Error", "#3B2028", "#F3A0AE"], ["Info", "#1C2C40", "#9FC7F5"]]
                : [["Success", "#E9F5ED", "#176B43"], ["Warning", "#FFF4DF", "#87520B"], ["Error", "#FCEBED", "#A51D32"], ["Info", "#EAF1FA", "#245E9B"]]
              ).map(([label, background, foreground]) => (
                <span key={label} style={{ backgroundColor: background, color: foreground }} className="rounded-full px-4 py-2.5 text-xs font-medium">
                  {label}
                </span>
              ))}
            </div>
          </Section>

          <Section id="typography" title="Typography" note="Google Sans Flex, mostly regular and medium. Hierarchy comes from scale and spacing rather than heavy weights or all-caps labels.">
            <div className="">
              {typeStyles.map((style) => (
                <div key={style.name} className="grid gap-3 py-6 sm:grid-cols-[130px_minmax(0,1fr)] sm:items-center sm:gap-8">
                  <div>
                    <p className="text-xs font-medium text-ink">{style.name}</p>
                    <p className="mt-1 text-[11px] text-ink-muted">{style.size}px</p>
                  </div>
                  <p className={`${style.className} text-ink`}>{style.sample}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="spacing" title="Spacing" note="A four-point base scale. Use larger gaps between ideas and tighter spacing only within related controls.">
            <div className="max-w-xl space-y-5">
              {spacing.map(({ name, value }) => (
                <div key={name} className="grid grid-cols-[28px_minmax(0,1fr)_44px] items-center gap-4">
                  <span className="font-mono text-[11px] text-ink-muted">{name}</span>
                  <div className="h-2 rounded-full bg-surface-soft">
                    <div className="h-2 rounded-full bg-accent/75" style={{ width: value }} />
                  </div>
                  <span className="text-right text-xs text-ink-muted">{value}px</span>
                </div>
              ))}
            </div>
            <div className="mt-12 flex flex-wrap gap-3">
              {[
                ["Small", "8px", "rounded-lg"],
                ["Medium", "12px", "rounded-xl"],
                ["Large", "16px", "rounded-2xl"],
                ["Extra large", "24px", "rounded-3xl"],
              ].map(([label, value, radius]) => (
                <div key={label} className="flex items-center gap-3 pr-5">
                  <div className={`size-12 bg-accent ${radius}`} />
                  <div><p className="text-xs font-medium">{label}</p><p className="mt-1 text-[11px] text-ink-muted">{value}</p></div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="components" title="Components" note="Useful, familiar patterns with restrained surfaces and consistent interaction states.">
            <div className="space-y-12">
              <div id="buttons" className="space-y-5">
                <p className="mb-5 text-sm font-medium">Buttons</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button className="rounded-full bg-accent cursor-pointer hover:opacity-90 px-5 py-2.5 flex items-center gap-1 text-[14px] font-medium text-white transition-all">Get directions <Icon icon={ArrowUpRight01Icon} size={15} /></button>
                  <button className="rounded-full cursor-pointer hover:opacity-90 bg-surface-soft px-5 py-3 text-sm font-medium text-ink transition hover:bg-ink/[0.08]">Secondary</button>
                  <button className="rounded-full cursor-pointer hover:opacity-90 px-4 py-2.5 text-sm text-ink-secondary transition hover:bg-surface-soft hover:text-ink">Quiet action</button>
                  <button disabled className="rounded-full cursor-not-allowed opacity-50 bg-accent px-5 py-2.5 flex items-center gap-1 text-[14px] font-medium text-white transition-all">Disabled <Icon icon={ArrowUpRight01Icon} size={15} /></button>
                </div>
              </div>

              <div id="inputs" className="grid gap-8 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-medium">Search campus</span>
                  <input
                    placeholder="Places, faculties, hostels…"
                    className="w-full rounded-full bg-surface-soft px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:ring-2 focus:ring-accent/50"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-medium">Choose a campus</span>
                  <select defaultValue="naraguta" className="py-3 w-full appearance-none rounded-full bg-surface-soft px-4 text-sm text-ink outline-none focus:ring-2 focus:ring-accent/20">
                    <option value="naraguta">Naraguta</option>
                    <option value="bauchi-road">Bauchi Road</option>
                    <option value="township">Township</option>
                    <option value="lamingo">Lamingo</option>
                  </select>
                </label>
              </div>

              <div>
                <p className="mb-5 text-sm font-medium">Filters</p>
                <div className="flex flex-wrap gap-2">
                  {["All places", "Academic", "Food", "Services"].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setSelectedFilter(filter)}
                      className={`rounded-full px-4 py-2.5 text-xs cursor-pointer transition ${selectedFilter === filter ? "bg-accent text-white" : "bg-surface-soft text-ink-secondary hover:text-ink"}`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-5 text-sm font-medium">Tabs and toggle</p>
                <div className="flex flex-wrap items-center justify-between gap-6">
                  <div className="inline-flex rounded-full bg-surface-soft p-1">
                    {["Explore", "Saved", "Nearby"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`rounded-full px-4 py-2 text-xs transition ${activeTab === tab ? "bg-surface text-ink shadow-[0_1px_5px_rgba(30,20,25,0.045)]" : "text-ink-muted hover:text-ink"}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setEnabled(!enabled)} className="flex items-center gap-3 text-left" aria-pressed={enabled}>
                    <span><span className="block text-xs font-medium">Map labels</span><span className="mt-1 block text-[11px] text-ink-muted">Show place names</span></span>
                    <span className={`relative h-6 w-10 rounded-full transition ${enabled ? "bg-accent" : "bg-ink-muted/30"}`}>
                      <span className={`absolute top-1 size-4 rounded-full bg-white transition ${enabled ? "left-5" : "left-1"}`} />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </Section>

          <Section id="navigation" title="Navigation" note="Navigation should feel present without competing with the map.">
            <div className="flex max-w-xs items-center gap-1 rounded-full bg-surface px-1 py-1 shadow-[0_8px_30px_rgba(38,20,28,0.010)]">
              {navigationItems.map(({ icon, label }) => (
                <button key={label} className={`flex min-w-0 flex-1 font-medium flex-col items-center gap-0.5 rounded-full py-1.5 text-xs transition ${label === "Explore" ? "bg-accent-soft text-accent-strong" : "text-ink-muted hover:bg-surface-soft"}`}>
                  <span className="leading-none">{icon}</span>
                  {label}
                </button>
              ))}
            </div>
          </Section>

          <Section id="feedback" title="Feedback" note="Keep messages short, human and clear about what happens next.">
            <div className="max-w-lg space-y-3">
              <div className="flex items-center gap-3 rounded-full px-4 py-3 text-xs" style={{ backgroundColor: darkMode ? "#173326" : "#E9F5ED", color: darkMode ? "#8BE0B1" : "#176B43" }}><Icon icon={Tick01Icon} size={17} /><span>Place saved</span></div>
              <div className="flex items-center gap-3 rounded-full px-4 py-3 text-xs" style={{ backgroundColor: darkMode ? "#382B17" : "#FFF4DF", color: darkMode ? "#F3C879" : "#87520B" }}><Icon icon={InformationCircleIcon} size={17} /><span>Showing the latest campus data stored on this device.</span></div>
              <div className="flex items-center gap-3 rounded-full px-4 py-3 text-xs" style={{ backgroundColor: darkMode ? "#3B2028" : "#FCEBED", color: darkMode ? "#F3A0AE" : "#A51D32" }}><Icon icon={Alert02Icon} size={17} /><span>Couldn&apos;t load places. Check your connection and try again.</span></div>
            </div>
          </Section>

          <Section id="places" title="Place preview" note="The place name and useful details come first.">
            <article className="max-w-md overflow-hidden rounded-3xl bg-surface shadow-[0_8px_30px_rgba(38,20,28,0.010)]">
              <div className={`flex h-36 items-end justify-between p-5 ${darkMode ? "bg-gradient-to-br from-[#30202B] to-[#1D1922]" : "bg-gradient-to-br from-[#F7E8EC] to-[#F8F4F4]"}`}>
                <span className="text-4xl font-medium tracking-[-0.07em] text-accent/80">UJ</span>
                <span className="rounded-full bg-surface/80 px-3 py-1.5 text-[11px] text-ink-secondary backdrop-blur">Academic</span>
              </div>
              <div className="p-5">
                <h3 className="text-base font-medium tracking-[-0.025em]">Faculty of Natural Sciences</h3>
                <p className="mt-0.5 text-xs text-ink-muted">Naraguta campus · Building</p>
                <div className="mt-6 flex items-center justify-between">
                  <button onClick={() => setSaved(!saved)} className="rounded-full bg-accent cursor-pointer hover:opacity-90 px-4 py-2.25 text-[13px] font-medium text-white transition-all">
                    {saved ? "Saved" : "Save place"}
                  </button>
                </div>
              </div>
            </article>
          </Section>

          <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.06] py-8 text-[11px] text-ink-muted">
            <Link href="/" className="text-ink-secondary flex items-center gap-1 transition hover:text-accent">Back to atlas <Icon icon={ArrowUpRight01Icon} size={14} /></Link>
          </footer>
        </div>
      </div>
    </main>
  );
}
