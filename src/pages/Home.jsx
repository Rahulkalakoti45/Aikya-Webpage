import { Link } from 'react-router-dom'
import { ArrowRight, Check, Star } from 'lucide-react'
import { business, faqs, featuredSlugs, highlights, reviews, services } from '../data/site'
import ServiceCard from '../components/ServiceCard'
import ContactSection from '../components/ContactSection'

export default function Home() {
  const featured = featuredSlugs.map((slug) => services.find((s) => s.slug === slug))

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="eyebrow">Printing that makes your brand impossible to miss</p>
            <h1>
              Flex, LED sign boards &amp; digital printing in <span className="ink-gradient">Hanamkonda.</span>
            </h1>
            <p className="lead">
              From shop boards and large hoardings to visiting cards, gifts and LED signs — we bring
              your brand's colours to life with precision printing machines.
            </p>
            <div className="btn-row">
              <Link to="/#contact" className="btn btn-primary">Get a free quote <ArrowRight size={18} /></Link>
              <Link to="/catalog" className="btn btn-outline">View all services</Link>
            </div>
            <div className="hero-proof">
              <span className="stars" aria-hidden="true">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </span>
              <span><strong>{business.rating}</strong> on Google reviews</span>
            </div>
          </div>
          <div className="hero-media">
            <img src="/images/hero.jpg" alt="Sri Aikya Digital Printing Hub banner listing flex, eco solvent, UV, LED, CNC and laser services" width="1000" height="750" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What we do</p>
            <h2>Popular services</h2>
            <p className="muted">Sixteen services under one roof — here are the ones customers ask for most.</p>
          </div>
          <div className="card-grid">
            {featured.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
          <div className="center">
            <Link to="/catalog" className="btn btn-outline">See all 16 services <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Why Aikya Digital</p>
            <h2>Reliable printing for your business</h2>
          </div>
          <div className="feature-grid">
            {highlights.map((h) => (
              <div key={h.title} className="feature">
                <span className="feature-icon"><Check size={20} /></span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Reviews</p>
            <h2>What our customers say</h2>
          </div>
          <div className="reviews">
            <div className="rating-card">
              <img src="/images/logo.jpg" alt="" width="64" height="54" />
              <p className="rating-number">{business.rating}</p>
              <span className="stars" aria-label={`${business.rating} out of 5 stars`}>
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </span>
              <p className="muted">Based on Google reviews</p>
              <a href={business.mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">Review us on Google</a>
            </div>
            {reviews.map((r) => (
              <a key={r.name} href={r.link} target="_blank" rel="noopener noreferrer" className="review">
                <div className="review-head">
                  <span className="avatar" style={{ background: r.color }}>{r.name[0]}</span>
                  <div>
                    <strong>{r.name}</strong>
                    <span className="stars stars-sm" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
                    </span>
                  </div>
                  <img src="/Google.png" alt="Google" className="g-mark" width="18" height="18" />
                </div>
                <p>“{r.text}”</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container map-grid">
          <div>
            <p className="eyebrow">Visit us</p>
            <h2>Come see samples of our work</h2>
            <p className="muted">We're in Naimnagar, Hanamkonda. Drop in for a consultation, or to see materials and finishes in person.</p>
            <p className="address">{business.address}</p>
            <a href={business.mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Get directions <ArrowRight size={18} /></a>
          </div>
          <div className="map-frame">
            <iframe src={business.mapEmbed} title="Map showing Sri Aikya Digital Printing Hub, Hanamkonda" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="section-head">
            <p className="eyebrow">FAQ</p>
            <h2>Printing in Hanamkonda — common questions</h2>
          </div>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
