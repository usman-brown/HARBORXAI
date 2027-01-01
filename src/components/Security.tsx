import { useState } from 'react'

type RequestMode = 'permitted' | 'unapproved'

export function Security() {
  const [mode, setMode] = useState<RequestMode>('permitted')
  const approved = mode === 'permitted'

  return (
    <section className="security-section section-pad" id="security">
      <div className="page-width">
        <div className="security-intro" data-reveal>
          <div>
            <span className="section-index">04 / THE SECURITY MODEL</span>
            <h2>Keep the powerful parts <em>behind the line.</em></h2>
          </div>
          <p>Harbor is designed so the interface can request an operation without becoming the authority that performs it.</p>
        </div>

        <div className="security-interactive">
          <div className="security-interactive__copy">
            <span className="micro-label">INTERACTIVE CONCEPT / REQUEST FLOW</span>
            <h3>Explore a request boundary.</h3>
            <p>Switch between a request that passes the illustrative checks and one that does not meet the example permission policy.</p>
            <div className="request-switch" role="group" aria-label="Choose request example">
              <button type="button" className={approved ? 'is-active' : ''} onClick={() => setMode('permitted')}>Permitted example</button>
              <button type="button" className={!approved ? 'is-active' : ''} onClick={() => setMode('unapproved')}>Unapproved example</button>
            </div>
            <div className={approved ? 'request-outcome request-outcome--allowed' : 'request-outcome request-outcome--blocked'} aria-live="polite">
              <span className="request-outcome__icon">{approved ? '✓' : '×'}</span>
              <div>
                <b>{approved ? 'Checks pass in this example' : 'Request stopped in this example'}</b>
                <small>{approved ? 'The scoped adapter receives a validated operation.' : 'The operation does not reach the infrastructure adapter.'}</small>
              </div>
            </div>
          </div>

          <div className="security-flow" data-security-state={mode}>
            <div className="security-zone security-zone--browser">
              <span className="security-zone__label">USER SPACE</span>
              <div className="security-node"><i>◫</i><b>Browser UI</b><small>Request only</small></div>
            </div>
            <div className="security-connector"><span>HTTPS / API</span><i /></div>
            <div className="security-zone security-zone--control">
              <span className="security-zone__label">CONTROLLED SPACE</span>
              <div className="security-node security-node--control"><i>⌘</i><b>FastAPI control plane</b><small>Authenticate · Authorize · Validate</small></div>
              <div className="security-checks">
                <span className={approved ? 'check-pass' : 'check-pass'}>01 / IDENTITY</span>
                <span className={approved ? 'check-pass' : 'check-fail'}>02 / PERMISSION</span>
                <span className={approved ? 'check-pass' : 'check-fail'}>03 / VALIDATION</span>
              </div>
              <div className="security-connector security-connector--down"><i /></div>
              <div className={approved ? 'security-node security-node--adapter' : 'security-node security-node--adapter security-node--disabled'}>
                <i>{approved ? '↘' : '⊘'}</i><b>Scoped adapter</b><small>{approved ? 'Validated operation' : 'Not invoked'}</small>
              </div>
              <div className="security-resources">
                <span>DOCKER</span><span>RUNTIMES</span><span>STORAGE</span>
              </div>
            </div>
            <div className="security-flow__foot"><span>SECRETS REMAIN SERVER-SIDE</span><span>ILLUSTRATIVE MODEL</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
