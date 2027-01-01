import { useState } from 'react'

const links = [
  { label: 'Platform', href: '#platform' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Security', href: '#security' },
  { label: 'FAQ', href: '#faq' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header__inner page-width">
        <a className="brand" href="#top" aria-label="Harbor home">
          <span className="brand__symbol"><img src="/harbor-symbol-light.svg" alt="" /></span>
          <span>harbor<span className="brand__period">.</span></span>
        </a>

        <nav className={menuOpen ? 'site-nav site-nav--open' : 'site-nav'} aria-label="Main navigation">
          {links.map((link) => (
            <a href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
          ))}
        </nav>

        <a className="header-cta" href="https://github.com/usman-brown/HARBORXAI" target="_blank" rel="noreferrer">
          View on GitHub <span aria-hidden="true">↗</span>
        </a>

        <button
          className={menuOpen ? 'menu-toggle menu-toggle--open' : 'menu-toggle'}
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  )
}
