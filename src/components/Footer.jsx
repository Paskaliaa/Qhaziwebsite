import { Link } from 'react-router-dom'
import { nav, externalNav, logos, site, contact } from '../data/siteData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={logos.footerLogo} alt={`${site.name} logo`} width="160" height="48" />
            <p>{site.tagline}</p>
          </div>

          <div>
            <div className="footer-heading">Explore</div>
            <ul className="footer-links">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              <li>
                <a href={externalNav.href} target="_blank" rel="noopener noreferrer">
                  {externalNav.label} ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Contact</div>
            <ul className="footer-links">
              <li>
                <a href={`mailto:${contact.emails[0].value}`}>{contact.emails[0].value}</a>
              </li>
              <li>{contact.location}</li>
            </ul>
            <div className="footer-social">
              {contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.label.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {site.name}. All rights reserved.</span>
          <span>Nairobi, Kenya</span>
        </div>
      </div>
    </footer>
  )
}
