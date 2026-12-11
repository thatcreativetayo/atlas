import "./design-system.css";

const lightTokens = [
  ["Canvas", "--background", "#FAF8F9"], ["Surface", "--surface", "#FFFFFF"],
  ["Muted surface", "--surface-muted", "#F4EFF1"], ["Raised surface", "--surface-raised", "#FFFFFF"],
  ["Primary ink", "--foreground", "#21191E"], ["Secondary ink", "--muted-foreground", "#62565D"],
  ["Subtle ink", "--subtle", "#81747B"], ["Border", "--border", "#E7DDE1"],
  ["Atlas rose", "--brand", "#E11D48"], ["Brand strong", "--brand-strong", "#BE123C"],
  ["Brand tint", "--brand-muted", "#FFF1F2"], ["Focus ring", "--focus", "#E11D48"],
];
const typeScale = [
  ["Display", "36 / 42", "Where to next?", "ds-display"],
  ["Heading 1", "28 / 34", "Explore your campus", "ds-h1"],
  ["Heading 2", "22 / 28", "Places around you", "ds-h2"],
  ["Heading 3", "18 / 24", "Popular destinations", "ds-h3"],
  ["Body", "14 / 22", "Find buildings, services and useful places across your campus.", "ds-body"],
  ["Small", "12 / 18", "Updated a few minutes ago", "ds-small"],
  ["Caption", "10 / 14", "CAMPUS DIRECTORY", "ds-caption"],
];
const spacing = [["2", "8px"], ["3", "12px"], ["4", "16px"], ["5", "20px"], ["6", "24px"], ["8", "32px"], ["10", "40px"], ["12", "48px"]];
const radii = [["sm", "8px"], ["md", "12px"], ["lg", "16px"], ["xl", "20px"], ["2xl", "24px"], ["pill", "999px"]];

function Section({ id, eyebrow, title, description, children }: { id: string; eyebrow: string; title: string; description: string; children: React.ReactNode }) {
  return <section className="ds-section" id={id}><div className="ds-section-heading"><span className="ds-eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>{children}</section>;
}

export default function DesignSystemPage() {
  return <main className="ds-page">
    <header className="ds-topbar"><a href="/" className="ds-brand"><span className="ds-brand-mark">a</span><span>atlas</span><span className="ds-brand-divider" /> <small>DESIGN SYSTEM</small></a><a className="ds-back" href="/">← Back to Atlas</a></header>
    <div className="ds-layout">
      <aside className="ds-sidebar"><div className="ds-sidebar-label">FOUNDATIONS</div><a href="#overview">Overview</a><a href="#colour">Colour</a><a href="#type">Typography</a><a href="#spacing">Spacing & radius</a><div className="ds-sidebar-label">COMPONENTS</div><a href="#buttons">Buttons</a><a href="#fields">Fields</a><a href="#controls">Controls</a><a href="#status">Status</a><a href="#navigation">Navigation</a><a href="#cards">Cards & places</a><a href="#feedback">Feedback</a></aside>
      <div className="ds-content">
        <section className="ds-hero" id="overview"><span className="ds-eyebrow">ATLAS / PRODUCT LANGUAGE / V 1.0</span><h1>A system for finding<br/><em>your way around.</em></h1><p>The tokens and components Atlas is built from. Change them here first, then carry the same rules into every product screen.</p><div className="ds-hero-meta"><span><i/> Live components</span><span>Rose · Onest · Hugeicons</span><span>Light + dark foundations</span></div></section>
        <Section id="colour" eyebrow="01 / FOUNDATIONS" title="Colour" description="Warm neutral surfaces keep the map quiet. Atlas rose is reserved for primary actions, active navigation and focus. Status colours communicate actual states.">
          <div className="ds-token-grid">{lightTokens.map(([name, token, hex])=><div className="ds-token" key={token}><div className="ds-swatch" style={{background:hex}}/><div><strong>{name}</strong><small>{token}</small><code>{hex}</code></div></div>)}</div>
          <div className="ds-status-colours">{[["Success","#16794A","#E8F5ED"],["Warning","#9A5B08","#FFF4D8"],["Danger","#B42336","#FDECEF"],["Info","#245E9B","#EAF2FC"]].map(([n,fg,bg])=><div className="ds-status-swatch" key={n}><span style={{color:fg,background:bg}}>{n}</span><code>{fg}</code></div>)}</div>
        </Section>
        <Section id="type" eyebrow="02 / FOUNDATIONS" title="Typography" description="Onest carries the interface. A compact scale keeps maps, place names and utility information readable without shouting.">
          <div className="ds-type-list">{typeScale.map(([name,size,sample,cls])=><div className="ds-type-row" key={name}><div className="ds-type-meta"><strong>{name}</strong><small>{size}px · 400 / 500</small></div><div className={cls}>{sample}</div></div>)}</div>
          <div className="ds-note">Use Regular 400 for editorial hierarchy and Medium 500 for controls, labels and emphasis. Avoid heavy display weights.</div>
        </Section>
        <Section id="spacing" eyebrow="03 / FOUNDATIONS" title="Spacing & radius" description="A predictable 4px-based rhythm. Corners are softly rounded, not pill-shaped by default.">
          <div className="ds-foundation-columns"><div className="ds-foundation-panel"><h3>Spacing scale</h3>{spacing.map(([n,v])=><div className="ds-space-row" key={n}><code>{n}</code><div className="ds-space-track"><i style={{width:v}}/></div><small>{v}</small></div>)}</div><div className="ds-foundation-panel"><h3>Corner radius</h3><div className="ds-radius-grid">{radii.map(([n,v])=><div key={n}><div style={{borderRadius:v}}/><code>{n}</code><small>{v}</small></div>)}</div></div></div>
          <div className="ds-elevation"><div><strong>Elevation 01</strong><small>Floating menus · subtle separation</small></div><div><strong>Elevation 02</strong><small>Dialogs · focused surfaces</small></div></div>
        </Section>
        <Section id="buttons" eyebrow="04 / COMPONENTS" title="Buttons" description="One clear primary action per state. Secondary actions stay quiet; destructive actions are explicit.">
          <div className="ds-component-panel"><div className="ds-component-row"><button className="ds-btn ds-primary">Explore campus <span>↗</span></button><button className="ds-btn ds-secondary">Secondary</button><button className="ds-btn ds-ghost">Ghost action</button><button className="ds-btn ds-danger">Remove place</button></div><div className="ds-component-row"><button className="ds-btn ds-primary ds-sm">Small button</button><button className="ds-btn ds-primary">Default button</button><button className="ds-btn ds-primary ds-lg">Large button</button><button className="ds-btn ds-primary" disabled>Disabled</button></div><div className="ds-component-row"><button className="ds-btn ds-icon" aria-label="Search">⌕</button><button className="ds-btn ds-secondary ds-loading"><i/> Loading</button></div></div>
        </Section>
        <Section id="fields" eyebrow="05 / COMPONENTS" title="Fields" description="Labels stay visible. Helper and error copy sit close to the field they explain.">
          <div className="ds-fields-grid"><label className="ds-field">Destination<input placeholder="Search buildings, places…" /></label><label className="ds-field">Campus<select defaultValue="naraguta"><option value="naraguta">Naraguta Campus</option><option>Bauchi Road Campus</option><option>Township Campus</option><option>Lamingo Campus</option></select><small>Choose the campus you want to explore.</small></label><label className="ds-field">Invalid search<input className="ds-invalid" defaultValue="Unknown destination" /><small className="ds-error-copy">We couldn't find that place. Try another name.</small></label><label className="ds-check"><input type="checkbox" defaultChecked/> Save this place for later</label></div>
        </Section>
        <Section id="controls" eyebrow="06 / COMPONENTS" title="Controls" description="Compact controls for switching views and refining a campus search.">
          <div className="ds-component-panel"><div className="ds-tabs"><button className="active">Explore</button><button>Saved</button><button>Nearby</button></div><div className="ds-filter-row"><button className="ds-filter active">All places</button><button className="ds-filter">Academic</button><button className="ds-filter">Food</button><button className="ds-filter">Services</button></div><div className="ds-toggle-row"><span><strong>Map labels</strong><small>Show place names on the map</small></span><label className="ds-switch"><input type="checkbox" defaultChecked/><i/></label></div></div>
        </Section>
        <Section id="status" eyebrow="07 / COMPONENTS" title="Status" description="Never rely on colour alone. Pair every state with a readable label and, where useful, an icon.">
          <div className="ds-status-list"><span className="ds-pill success">✓ Verified location</span><span className="ds-pill warning">◷ Awaiting review</span><span className="ds-pill danger">! Reported issue</span><span className="ds-pill neutral">○ Data unavailable</span><span className="ds-pill info">i New update</span></div>
        </Section>
        <Section id="navigation" eyebrow="08 / COMPONENTS" title="Navigation" description="Desktop uses a restrained icon rail. Mobile keeps the primary destinations within thumb reach.">
          <div className="ds-nav-demo"><div className="ds-nav-item active"><span>⌖</span>Explore</div><div className="ds-nav-item"><span>♡</span>Saved</div><div className="ds-nav-item"><span>···</span>More</div><div className="ds-nav-separator"/><small>ATLAS BETA</small></div>
        </Section>
        <Section id="cards" eyebrow="09 / COMPONENTS" title="Cards & places" description="Place cards prioritise the name, category and verification status. Avoid nested cards and decorative noise.">
          <div className="ds-place-card"><div className="ds-place-art"><span>UJ</span><small>PLACE PREVIEW</small></div><div className="ds-place-body"><div className="ds-place-top"><span className="ds-category">ACADEMIC</span><span className="ds-pill success">✓ Verified</span></div><h3>Faculty of Natural Sciences</h3><p>Nar aguta Campus · Building</p><div className="ds-place-footer"><span>Location details available</span><button>View place ↗</button></div></div></div>
          <div className="ds-empty-card"><span>⌖</span><strong>No places here yet</strong><p>Verified campus locations will appear as data is reviewed.</p><button className="ds-btn ds-secondary">Suggest a place</button></div>
        </Section>
        <Section id="feedback" eyebrow="10 / COMPONENTS" title="Feedback states" description="Tell people what happened, what it means and what they can do next.">
          <div className="ds-feedback-stack"><div className="ds-alert success"><strong>✓ Saved</strong><span>This place is now in your saved list.</span></div><div className="ds-alert warning"><strong>Connection limited</strong><span>Showing the latest campus data stored on this device.</span></div><div className="ds-alert danger"><strong>Couldn't load places</strong><span>Check your connection and try again.</span><button>Retry</button></div></div>
        </Section>
        <footer className="ds-footer"><span>ATLAS DESIGN SYSTEM / V1.0</span><a href="/">Return to the app ↑</a></footer>
      </div>
    </div>
  </main>;
}
