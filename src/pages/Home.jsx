import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import StatsStrip from '../components/StatsStrip'
import ProductCard from '../components/ProductCard'
import PartnerLogos from '../components/PartnerLogos'
import { homeStats, products, partners } from '../data/siteData'
import { placeholderImg } from '../utils/placeholder'
import '../styles/home.css'

const heroImage = placeholderImg({
  width: 1600,
  height: 900,
  label: 'Hero Image',
  bg: '#F6E6C2',
  fg: '#6E2C2C',
})

export default function Home() {
  return (
    <>
      <SEO
        title="Career clarity. Entrepreneurial skill. Future-ready students."
        description="Qhazi prepares Kenyan students for the future of work — helping them choose the right path, and build the entrepreneurial skills to thrive on it."
        path="/"
      />

      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Career clarity. Entrepreneurial skill. Future-ready students.</h1>
            <p className="lede">
              Qhazi prepares Kenyan students for the future of work — helping them choose
              the right path, and build the entrepreneurial skills to thrive on it.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/about">
                Our Story
              </Link>
              <Link className="btn btn-outline" to="/contact">
                Partner With Us
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img
              src={heroImage}
              alt="Qhazi students engaged in a career and entrepreneurship workshop"
              width="1600"
              height="900"
            />
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <StatsStrip stats={homeStats} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center" style={{ margin: '0 auto 40px' }}>
            <span className="eyebrow">Our Products</span>
            <h2>Two products, one mission</h2>
            <p className="lede">
              Each product answers a different question students ask about their future.
            </p>
          </div>
          <div className="product-cards">
            {products.map((product) => (
              <ProductCard product={product} key={product.key} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--accent">
        <div className="container">
          <div className="section-head section-head--center" style={{ margin: '0 auto 32px' }}>
            <span className="eyebrow">Trusted By</span>
            <h2>Schools and organizations we've worked with</h2>
          </div>
          <PartnerLogos partners={partners} />
        </div>
      </section>

      <section className="section">
        <div className="container story-teaser">
          <span className="eyebrow">Our Story</span>
          <blockquote>
            “Two founders. Two questions students keep asking. ‘What career should I even
            choose?’ and ‘Could I actually build something of my own?’ Qhazi exists to
            answer both.”
          </blockquote>
          <Link className="btn btn-outline" to="/about">
            Read Our Story
          </Link>
        </div>
      </section>
    </>
  )
}
