const capabilities = [
  ['01', 'Overview', 'A concise operator view of the environment and its activity.'],
  ['02', 'Infrastructure', 'Host health and connectivity visibility.'],
  ['03', 'Model management', 'Runtime inventory and lifecycle operations through adapters.'],
  ['04', 'Agent management', 'Sessions, tool permissions and execution traces.'],
  ['05', 'Sandboxes', 'Docker-backed workload boundaries and resource visibility.'],
  ['06', 'Security center', 'Policy events and incident investigation surfaces.'],
  ['07', 'Analytics', 'Request, latency and resource history when telemetry is connected.'],
  ['08', 'Audit logs', 'Traceable records of privileged control-plane activity.'],
  ['09', 'API & access', 'Identity, roles and access configuration.'],
  ['10', 'Settings', 'Validated platform configuration.'],
]

export function Capabilities() {
  return (
    <section className="capabilities-section section-pad">
      <div className="page-width">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-index">05 / BUILT FOR OPERATORS</span>
            <h2>The controls you need. <em>Nothing hidden.</em></h2>
          </div>
          <p>Intended operator surfaces for a self-hosted AI environment. Their availability depends on implemented integrations and verified behavior.</p>
        </div>

        <div className="capability-list">
          {capabilities.map(([number, title, description]) => (
            <a className="capability-row" href="#platform" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
