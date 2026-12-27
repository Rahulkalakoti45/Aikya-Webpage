import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { business, featuredSlugs, services } from '../data/site'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const featured = services.filter((s) => featuredSlugs.includes(s.slug))
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand brand-light">
            <img src="/images/logo.jpg" alt="" width="44" height="37" />
            <span className="brand-text">
              <strong>Aikya Digital</strong>
              <small>Printing Hub</small>
            </span>
          </div>
          <p>Premium digital printing, signage and branding in Hanamkonda. {business.tagline}.</p>
          <div className="cmyk-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>

        <div>
          <h4>Quick links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/catalog">All services</Link></li>
            <li><Link to="/#contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4>Popular services</h4>
          <ul>
            {featured.map((s) => (
              <li key={s.slug}><Link to={`/${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li><MapPin size={16} /><span>{business.address}</span></li>
            <li><Phone size={16} /><a href={business.phoneHref}>{business.phone}</a></li>
            <li><Mail size={16} /><a href={`mailto:${business.email}`}>{business.email}</a></li>
            <li><Clock size={16} /><span>{business.hours}</span></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        © {YEAR} {business.name}. All rights reserved.
      </div>
    </footer>
  )
}
