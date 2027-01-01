import { useState } from 'react'

const surfaces = [
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    number: '01',
    title: 'Know what your environment is doing.',
    description: 'Bring server health, connectivity and the surrounding infrastructure into a single operator view.',
    bullets: ['Host and service visibility', 'Optional Cloudflare Tunnel connectivity', 'Clear separation between UI and privileged services'],
    preview: ['CONTROL PLANE', 'EDGE CONNECTIVITY', 'HOST SERVICES'],
  },
  {
    id: 'models',
    label: 'Models',
    number: '02',
    title: 'Keep model operations in view.',
    description: 'A focused control surface for model runtimes such as Ollama and vLLM, with actions routed through backend adapters.',
    bullets: ['Runtime inventory and status', 'Model lifecycle operations through adapters', 'No runtime secrets in the browser'],
    preview: ['OLLAMA ADAPTER', 'MODEL INVENTORY', 'RUNTIME STATUS'],
  },
  {
    id: 'agents',
    label: 'Agents',
    number: '03',
    title: 'Make agent activity understandable.',
    description: 'Review sessions, tool permissions and execution traces without confusing an agent request with an authorized action.',
    bullets: ['Agent session visibility', 'Per-agent tool permission context', 'Execution traces for investigation'],
    preview: ['AGENT SESSION', 'TOOL PERMISSIONS', 'EXECUTION TRACE'],
  },
  {
    id: 'sandboxes',
    label: 'Sandboxes',
    number: '04',
    title: 'Give workloads a defined boundary.',
    description: 'Use Docker-backed sandbox controls as one layer of isolation, with configuration and host security still part of the threat model.',
    bullets: ['Sandbox inventory and lifecycle', 'Resource and log visibility', 'Container isolation is not VM isolation'],
    preview: ['DOCKER ENGINE', 'RESOURCE LIMITS', 'SANDBOX LOGS'],
  },
]

export function Platform() {
  const [active, setActive] = useState(surfaces[0].id)
  const current = surfaces.find((surface) => surface.id === active) ?? surfaces[0]

  return (
    <section className="platform-section section-pad" id="platform">
      <div className="page-width">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-index">02 / THE PLATFORM</span>
            <h2>One place to <em>operate.</em></h2>
          </div>
          <p>Bring the moving parts of a self-hosted AI environment into a workspace that makes their relationships easier to see.</p>
        </div>

        <div className="platform-explorer">
          <div className="platform-tabs" role="tablist" aria-label="Harbor platform surfaces">
            {surfaces.map((surface) => (
              <button
                key={surface.id}
                type="button"
                role="tab"
                aria-selected={active === surface.id}
                className={active === surface.id ? 'platform-tab platform-tab--active' : 'platform-tab'}
                onClick={() => setActive(surface.id)}
              >
                <span>{surface.number}</span>{surface.label}<i>↗</i>
              </button>
            ))}
          </div>

          <div className="platform-detail" role="tabpanel" key={current.id}>
            <div className="platform-detail__copy">
              <span className="micro-label">HARBOR CONTROL / {current.number}</span>
              <h3>{current.title}</h3>
              <p>{current.description}</p>
              <ul>{current.bullets.map((bullet) => <li key={bullet}><span>+</span>{bullet}</li>)}</ul>
            </div>

            <div className="platform-detail__visual">
              <div className="surface-window">
                <div className="surface-window__bar"><span>HARBOR / {current.label.toUpperCase()}</span><span>ILLUSTRATIVE UI</span></div>
                <div className="surface-visual">
                  <div className="surface-visual__orbit" />
                  <div className="surface-visual__core"><img src="/harbor-symbol-light.svg" alt="" /></div>
                  <div className="surface-visual__list">
                    {current.preview.map((item, index) => (
                      <div className="surface-row" key={item}><i className={'surface-row__dot surface-row__dot--' + index} /><span>{item}</span><b>0{index + 1}</b></div>
                    ))}
                  </div>
                  <span className="surface-visual__caption">CONCEPTUAL SURFACE / NO LIVE CONNECTION</span>
                </div>
              </div>
              <span className="platform-detail__index">{current.number} / 04</span>
            </div>
          </div>
        </div>
        <p className="section-footnote">These are intended product surfaces. Live status and actions depend on implemented backend adapters and tests.</p>
      </div>
    </section>
  )
}
