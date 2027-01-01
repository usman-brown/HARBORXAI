export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cta page-width">
        <div className="footer-cta__orb" aria-hidden="true" />
        <span className="section-index">HARBOR / CONTROL PLANE</span>
        <h2>Build with intelligence.<br /><em>Operate with intent.</em></h2>
        <p>Keep models, agents and infrastructure inside a system you can inspect and control.</p>
        <div className="footer-cta__actions">
          <a className="button button--primary" href="https://github.com/usman-brown/HARBORXAI" target="_blank" rel="noreferrer">Explore the project <span>↗</span></a>
          <a className="button button--quiet" href="#top">Back to top ↑</a>
        </div>
      </div>

      <div className="footer-bottom page-width">
        <a className="brand" href="#top"><span className="brand__symbol"><img src="/harbor-symbol-light.svg" alt="" /></span><span>harbor<span className="brand__period">.</span></span></a>
        <span>A safer home for intelligent systems.</span>
        <span>SELF-HOSTED AI INFRASTRUCTURE</span>
        <span>© {new Date().getFullYear()} HARBOR</span>
      </div>
    </footer>
  )
}
