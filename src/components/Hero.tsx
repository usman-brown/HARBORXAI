function ArrowUpRight() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 13 13 3M4 3h9v9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function ProductPreview() {
  return (
    <div className="product-preview" aria-label="Illustrative Harbor Control dashboard">
      <div className="product-preview__topbar">
        <div className="product-preview__identity">
          <span className="product-preview__mark"><img src="/harbor-symbol-light.svg" alt="" /></span>
          <span>HARBOR <b>CONTROL</b></span>
        </div>
        <span className="preview-status"><i /> DESIGN PREVIEW</span>
        <div className="preview-window-dots" aria-hidden="true"><i /><i /><i /></div>
      </div>

      <div className="product-preview__body">
        <aside className="preview-sidebar" aria-hidden="true">
          <span className="preview-sidebar__label">OPERATE</span>
          <span className="preview-nav preview-nav--active"><i>◫</i> Overview</span>
          <span className="preview-nav"><i>▦</i> Infrastructure</span>
          <span className="preview-nav"><i>◇</i> Models</span>
          <span className="preview-nav"><i>⌘</i> Agents</span>
          <span className="preview-nav"><i>▣</i> Sandboxes</span>
          <span className="preview-sidebar__label preview-sidebar__label--spaced">OBSERVE</span>
          <span className="preview-nav"><i>⬡</i> Security</span>
          <span className="preview-nav"><i>≋</i> Audit logs</span>
          <span className="preview-sidebar__footer"><i /> LOCAL WORKSPACE</span>
        </aside>

        <div className="preview-main">
          <div className="preview-heading">
            <div>
              <span className="micro-label">WORKSPACE / OVERVIEW</span>
              <h3>Good systems are <em>understood.</em></h3>
            </div>
            <span className="demo-tag">DEMO DATA</span>
          </div>

          <div className="preview-metrics">
            <div className="preview-metric"><span>MODEL RUNTIMES</span><b>06</b><small>Illustrative workloads</small></div>
            <div className="preview-metric"><span>AGENT SESSIONS</span><b>03</b><small>Example sessions</small></div>
            <div className="preview-metric"><span>API TELEMETRY</span><b>—</b><small>No live source connected</small></div>
            <div className="preview-metric"><span>POLICY EVENTS</span><b>02</b><small>Sample events only</small></div>
          </div>

          <div className="preview-panels">
            <div className="preview-panel preview-topology">
              <div className="preview-panel__head"><span>CONTROL PLANE</span><span>SCHEMATIC</span></div>
              <div className="preview-flow-node preview-flow-node--browser"><i>◎</i><span>BROWSER CLIENT<small>Operator interface</small></span></div>
              <div className="preview-flow-line" />
              <div className="preview-flow-node preview-flow-node--api"><i>⌘</i><span>FASTAPI /api/v1<small>Authenticated requests</small></span></div>
              <div className="preview-endpoints">
                <span><i>▣</i> SANDBOXES</span>
                <span><i>◇</i> RUNTIMES</span>
                <span><i>▤</i> STORAGE</span>
              </div>
            </div>
            <div className="preview-panel preview-activity">
              <div className="preview-panel__head"><span>RECENT ACTIVITY</span><span>SAMPLE</span></div>
              <div className="preview-activity__row"><i className="activity-dot activity-dot--mint" /><span>Policy evaluation<small>Permission preview</small></span><b>01</b></div>
              <div className="preview-activity__row"><i className="activity-dot activity-dot--blue" /><span>Runtime request<small>Adapter preview</small></span><b>02</b></div>
              <div className="preview-activity__row"><i className="activity-dot activity-dot--amber" /><span>Audit record<small>Illustrative event</small></span><b>03</b></div>
            </div>
          </div>
          <div className="preview-foot"><span><i /> SIMULATED WORKSPACE</span><span>NOT CONNECTED TO LIVE TELEMETRY</span></div>
        </div>
      </div>
    </div>
  )
}

function HarborCore() {
  return (
    <div className="harbor-core" aria-hidden="true">
      <div className="harbor-core__halo harbor-core__halo--outer" />
      <div className="harbor-core__halo harbor-core__halo--inner" />
      <svg className="harbor-core__wires" viewBox="0 0 720 560" fill="none">
        <path d="M360 280 129 138M360 280 570 108M360 280 627 376M360 280 150 449M360 280 349 47" />
        <path d="M129 138C220 193 243 225 360 280S511 337 627 376" />
        <path d="M150 449C220 383 268 330 360 280S492 174 570 108" />
        <circle cx="129" cy="138" r="4" /><circle cx="570" cy="108" r="4" />
        <circle cx="627" cy="376" r="4" /><circle cx="150" cy="449" r="4" />
        <circle cx="349" cy="47" r="4" />
      </svg>
      <div className="harbor-core__orbit harbor-core__orbit--one" />
      <div className="harbor-core__orbit harbor-core__orbit--two" />
      <div className="harbor-core__object">
        <div className="harbor-core__glass"><img src="/harbor-symbol-light.svg" alt="" /></div>
        <span className="harbor-core__ring" />
        <span className="harbor-core__ring harbor-core__ring--second" />
      </div>
      <span className="core-node core-node--one"><i /> MODEL RUNTIME</span>
      <span className="core-node core-node--two"><i /> POLICY LAYER</span>
      <span className="core-node core-node--three"><i /> SANDBOX</span>
    </div>
  )
}

export function Hero() {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow--one" aria-hidden="true" />
      <div className="hero-glow hero-glow--two" aria-hidden="true" />

      <div className="hero-layout page-width">
        <div className="hero-copy">
          <div className="eyebrow" data-hero-kicker><span /> SELF-HOSTED AI CONTROL PLANE</div>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line"><span className="hero-line__inner">Your AI.</span></span>
            <span className="hero-line"><span className="hero-line__inner">Your infrastructure.</span></span>
            <span className="hero-line hero-line--accent"><span className="hero-line__inner">Your rules.</span></span>
          </h1>
          <p className="hero-description" data-hero-copy>
            Models, agents, sandboxes and security operations — brought into one
            self-hosted workspace built around visibility, isolation and accountable actions.
          </p>
          <div className="hero-actions" data-hero-actions>
            <a className="button button--primary" href="#platform">Explore the platform <ArrowUpRight /></a>
            <a className="button button--quiet" href="#architecture"><span className="button-play">↘</span> See how Harbor works</a>
          </div>
          <div className="hero-principles" data-hero-meta>
            <span>SELF-HOSTED BY DESIGN</span><i />
            <span>EXPLICIT BOUNDARIES</span><i />
            <span>TRACEABLE ACTIONS</span>
          </div>
        </div>

        <div className="hero-art" data-hero-art>
          <HarborCore />
          <div className="hero-art__preview"><ProductPreview /></div>
          <div className="hero-float hero-float--left"><span className="hero-float__icon">⌑</span><span><b>Scoped operations</b><small>Authority stays server-side</small></span></div>
          <div className="hero-float hero-float--right"><span className="hero-float__pulse" /><span><b>Designed for visibility</b><small>Every layer has a purpose</small></span></div>
          <span className="hero-art__caption">FIG. 01 / HARBOR CONTROL — DESIGN PREVIEW</span>
        </div>
      </div>

      <div className="hero-bottom page-width">
        <span>01 / INTRODUCING HARBOR</span>
        <a href="#story">SCROLL TO EXPLORE <span>↓</span></a>
        <span>BUILT FOR CONTROL</span>
      </div>
    </section>
  )
}
