import SEO from '../components/SEO'
import { contact } from '../data/siteData'
import '../styles/contact.css'

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with Qhazi LTD — for schools, investors, and partner organizations."
        path="/contact"
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let's talk</h1>
          <p className="lede">{contact.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {contact.emails.map((email) => (
              <div className="card contact-card" key={email.value}>
                <span className="contact-label">{email.label}</span>
                <a className="contact-value" href={`mailto:${email.value}`}>
                  {email.value}
                </a>
              </div>
            ))}
          </div>

          <div className="contact-meta">
            <div className="contact-meta-block">
              <h3>Phone</h3>
              <p>
                <a className="contact-value" href={`tel:${contact.phone.replace(/\s+/g, '')}`}>
                  {contact.phone}
                </a>
              </p>
            </div>
            <div className="contact-meta-block">
              <h3>Location</h3>
              <p>{contact.location}</p>
            </div>
            <div className="contact-meta-block">
              <h3>Follow</h3>
              <div className="contact-social">
                {contact.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
