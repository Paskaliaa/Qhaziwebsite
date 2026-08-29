import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  const { name, logo, description, buttonLabel, href, external } = product

  return (
    <article className="card product-card">
      <div className="product-card-logo">
        <img src={logo} alt={`${name} logo`} width="240" height="80" />
      </div>
      <h3>{name}</h3>
      <p>{description}</p>
      {external ? (
        <a
          className="btn btn-primary"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {buttonLabel} ↗
        </a>
      ) : (
        <Link className="btn btn-primary" to={href}>
          {buttonLabel}
        </Link>
      )}
    </article>
  )
}
