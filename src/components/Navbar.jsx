import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { nav, externalNav, logos, site } from '../data/siteData'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container nav">
        <NavLink to="/" className="nav-logo" onClick={() => setOpen(false)}>
          <img src={logos.headerLogo} alt={`${site.name} logo`} width="200" height="60" />
        </NavLink>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>

        <nav id="primary-nav" className={`nav-links${open ? ' open' : ''}`} aria-label="Primary">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <a
            className="nav-link nav-link--external"
            href={externalNav.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {externalNav.label} ↗
          </a>
        </nav>
      </div>
    </header>
  )
}
