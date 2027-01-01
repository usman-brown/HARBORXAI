const story = [
  {
    index: '01',
    eyebrow: 'SEE THE WHOLE SYSTEM',
    title: 'From scattered tools to one operator view.',
    body: 'Infrastructure, model runtimes, agent sessions and security activity belong in the same operational picture.',
    detail: 'VISIBILITY / CONTEXT / OPERATIONS',
  },
  {
    index: '02',
    eyebrow: 'KEEP AUTHORITY WHERE IT BELONGS',
    title: 'A request is not permission.',
    body: 'The interface can ask for an operation. The backend authenticates, authorizes and validates it before a scoped adapter can act.',
    detail: 'AUTHENTICATE / AUTHORIZE / VALIDATE',
  },
  {
    index: '03',
    eyebrow: 'MAKE ACTIONS TRACEABLE',
    title: 'Understand what happened — and why.',
    body: 'Security events, execution traces and audit records give operators evidence to investigate and improve their environment.',
    detail: 'OBSERVE / INVESTIGATE / AUDIT',
  },
]

export function ScrollStory() {
  return (
    <section className="story-section" id="story" aria-label="Harbor operating principles">
      <div className="story-pin">
        <div className="story-shell page-width">
          <div className="story-heading" data-reveal>
            <span className="section-index">01 / THE OPERATING IDEA</span>
            <p>CONTROL IS A JOURNEY, NOT A SWITCH.</p>
          </div>

          <div className="story-layout">
            <div className="story-copy">
              {story.map((item) => (
                <article className="story-step" data-story-step key={item.index} aria-label={'Principle ' + item.index}>
                  <span className="story-step__index">{item.index} <i /> {item.eyebrow}</span>
                  <h2>{item.title}</h2>
                  <p>{item.body}</p>
                  <span className="story-step__detail">{item.detail}</span>
                </article>
              ))}
            </div>

            <div className="story-visual" aria-label="Conceptual Harbor control flow">
              <div className="story-visual__topline"><span>CONTROL FLOW / CONCEPTUAL</span><span>HARBOR / 01—03</span></div>
              <svg className="story-diagram" viewBox="0 0 640 470" fill="none" role="img" aria-label="Browser request passes through the Harbor control plane to scoped infrastructure adapters">
                <path className="story-path" d="M320 72V160M320 226V302M320 368V415" />
                <path className="story-path story-path--active" d="M320 72V160M320 226V302M320 368V415" />
                <path className="story-branch" d="M320 415H125V448M320 415H515V448" />
                <g className="story-node" data-story-node>
                  <rect x="220" y="24" width="200" height="48" rx="5" />
                  <circle cx="242" cy="48" r="5" />
                  <text x="260" y="45">BROWSER UI</text>
                  <text className="story-node__sub" x="260" y="58">Operator request</text>
                </g>
                <g className="story-node" data-story-node>
                  <rect x="220" y="160" width="200" height="66" rx="5" />
                  <circle cx="242" cy="193" r="5" />
                  <text x="260" y="189">FASTAPI CONTROL PLANE</text>
                  <text className="story-node__sub" x="260" y="204">Auth · policy · validation</text>
                </g>
                <g className="story-node" data-story-node>
                  <rect x="220" y="302" width="200" height="66" rx="5" />
                  <circle cx="242" cy="335" r="5" />
                  <text x="260" y="331">SCOPED ADAPTERS</text>
                  <text className="story-node__sub" x="260" y="346">Explicit operations</text>
                </g>
                <g className="story-node story-node--small">
                  <rect x="54" y="448" width="142" height="1" rx=".5" />
                  <text x="125" y="438" textAnchor="middle">DOCKER / SANDBOXES</text>
                  <rect x="444" y="448" width="142" height="1" rx=".5" />
                  <text x="515" y="438" textAnchor="middle">MODEL RUNTIMES</text>
                </g>
              </svg>
              <div className="story-progress"><span className="story-progress__fill" /></div>
              <div className="story-visual__foot"><span>REQUEST → CONTROL → EXECUTION</span><span>SCHEMATIC, NOT LIVE TELEMETRY</span></div>
            </div>
          </div>
        </div>
      </div>
      <div className="story-mobile page-width">
        {story.map((item) => (
          <article className="story-mobile__item" data-story-step key={item.index}>
            <span>{item.index} / {item.eyebrow}</span>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
