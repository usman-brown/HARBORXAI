const layers = [
  { number: '01', label: 'INTERFACE', title: 'Harbor Control', detail: 'React / TypeScript', note: 'Operator workspace' },
  { number: '02', label: 'CONTROL', title: 'FastAPI', detail: 'Authenticated API', note: 'Auth · authorization · validation' },
  { number: '03', label: 'ADAPTERS', title: 'Scoped operations', detail: 'Explicit capabilities', note: 'Validated integration boundary' },
  { number: '04', label: 'INFRASTRUCTURE', title: 'Your environment', detail: 'Docker · runtimes · storage', note: 'Resources stay self-hosted' },
]

export function Architecture() {
  return (
    <section className="architecture-section section-pad" id="architecture">
      <div className="page-width">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-index">03 / HOW IT FITS TOGETHER</span>
            <h2>A clear path from <em>request to runtime.</em></h2>
          </div>
          <p>Harbor separates the operator experience from the infrastructure it manages. Each layer has a defined responsibility.</p>
        </div>

        <div className="architecture-map">
          <div className="architecture-map__route" aria-hidden="true"><span /></div>
          <div className="architecture-layers">
            {layers.map((layer) => (
              <article className="architecture-layer" data-reveal key={layer.number}>
                <span className="architecture-layer__number">{layer.number}</span>
                <span className="architecture-layer__label">{layer.label}</span>
                <div className="architecture-layer__body">
                  <h3>{layer.title}</h3>
                  <p>{layer.detail}</p>
                  <small>{layer.note}</small>
                </div>
                <span className="architecture-layer__arrow">↗</span>
              </article>
            ))}
          </div>
          <div className="architecture-edges">
            <div><b>OPTIONAL EDGE</b><span>Cloudflare Tunnel can provide a connectivity path to the control plane.</span></div>
            <div><b>OBSERVABILITY</b><span>Prometheus is an intended telemetry integration target.</span></div>
          </div>
        </div>
        <p className="section-footnote">The diagram describes the intended architecture. A component should be treated as live only when its adapter and tests verify the connection.</p>
      </div>
    </section>
  )
}
