import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist."
        path="/404"
      />
      <section className="section" style={{ textAlign: 'center', padding: '120px 0' }}>
        <div className="container">
          <span className="eyebrow">404</span>
          <h1>Page not found</h1>
          <p className="lede">The page you're looking for doesn't exist or has moved.</p>
          <Link className="btn btn-primary" to="/">
            Back to Home
          </Link>
        </div>
      </section>
    </>
  )
}
