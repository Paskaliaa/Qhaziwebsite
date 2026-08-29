import SEO from '../components/SEO'
import StatsStrip from '../components/StatsStrip'
import { methodology, takeoffStats, takeoffGallery, contact } from '../data/siteData'
import '../styles/takeoff.css'

export default function TakeOff() {
  return (
    <>
      <SEO
        title="TakeOff"
        description="TakeOff is an innovation and entrepreneurship program delivered inside Kenyan high schools, built on the Jua, Jaribu, Jenga methodology."
        path="/takeoff"
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">TakeOff</span>
          <h1>From idea to product, inside the classroom</h1>
          <p className="lede">
            TakeOff is an innovation and entrepreneurship program delivered inside Kenyan
            high schools — giving students hands-on experience building, pitching, and
            problem-solving before they ever leave the classroom.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center" style={{ margin: '0 auto 40px' }}>
            <span className="eyebrow">Methodology</span>
            <h2>Jua. Jaribu. Jenga.</h2>
            <p className="lede">
              "Know. Try. Build." The same three-part methodology behind Careers Lingo,
              applied to entrepreneurship.
            </p>
          </div>
          <div className="methodology-grid">
            {methodology.takeoff.map((step, i) => (
              <div className="card method-card" key={step.key}>
                <span className="method-tag">{i + 1}</span>
                <span className="method-swahili">{step.swahili}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <div className="section-head section-head--center" style={{ margin: '0 auto 40px' }}>
            <span className="eyebrow">Traction</span>
            <h2>TakeOff, by the numbers</h2>
            <p className="lede">
              Delivered with Alliance High School and Samsung Electronics East Africa.
            </p>
          </div>
          <StatsStrip stats={takeoffStats} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center" style={{ margin: '0 auto 40px' }}>
            <span className="eyebrow">Gallery</span>
            <h2>The Alliance High School pitch festival</h2>
          </div>
          <div className="gallery-grid">
            {takeoffGallery.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Placeholder photo ${i + 1} from the Alliance High School TakeOff pitch festival`}
                width="800"
                height="600"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container cta-block">
          <h2>Bring TakeOff to your school</h2>
          <p className="lede">
            We partner with schools and organizations to deliver TakeOff to more
            students across Kenya.
          </p>
          <a className="btn btn-on-dark" href={`mailto:${contact.emails[1].value}`}>
            Get In Touch
          </a>
        </div>
      </section>
    </>
  )
}
