import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { business, categories, services } from '../data/site'
import ServiceCard from '../components/ServiceCard'
import ContactSection from '../components/ContactSection'
import { WhatsAppIcon } from '../components/WhatsAppButton'
import NotFound from './NotFound'

export default function Service() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)
  if (!service) return <NotFound />

  const category = categories.find((c) => c.id === service.category)
  const related = services.filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, 3)
  const waText = encodeURIComponent(`Hi, I'd like a quote for ${service.title}.`)

  return (
    <>
      <section className="hero hero-service">
        <div className="container hero-grid">
          <div className="hero-text">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link> <span>/</span> <Link to="/catalog">Services</Link> <span>/</span> <span aria-current="page">{service.title}</span>
            </nav>
            <p className="eyebrow">{category.label}</p>
            <h1>{service.title}</h1>
            <p className="lead">{service.description}</p>
            <ul className="uses">
              {service.uses.map((u) => <li key={u}><Check size={16} /> {u}</li>)}
            </ul>
            <div className="btn-row">
              <a href={`${business.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WhatsAppIcon size={20} /> Order on WhatsApp
              </a>
              <Link to={`/${service.slug}#contact`} className="btn btn-outline">Request a quote</Link>
            </div>
          </div>
          <div className="hero-media">
            <img src={service.image} alt={`${service.title} at Sri Aikya Digital Printing Hub, Hanamkonda`} width="1000" height="750" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-grid">
          <div className="prose">
            <h2>{service.seoTitle}</h2>
            <p>{service.details}</p>
            <p>
              Visit us at {business.address}, open {business.hours.replace('–', 'to')}, or call{' '}
              <a href={business.phoneHref} className="text-link">{business.phone}</a> for a quote.
            </p>
          </div>
          <ol className="steps" aria-label="How to order">
            <li><strong>Share your requirement</strong><span>Send the size, quantity and design on WhatsApp, or visit our shop.</span></li>
            <li><strong>Get a quote</strong><span>We confirm material, finish, price and delivery time.</span></li>
            <li><strong>Collect your order</strong><span>Urgent jobs can be ready within 24 hours.</span></li>
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-tint">
          <div className="container">
            <div className="section-head section-head-row">
              <h2>More {category.label.toLowerCase()} services</h2>
              <Link to="/catalog" className="text-link">All services <ArrowRight size={16} /></Link>
            </div>
            <div className="card-grid">
              {related.map((s) => <ServiceCard key={s.slug} service={s} />)}
            </div>
          </div>
        </section>
      )}

      <ContactSection defaultService={service.title} />
    </>
  )
}
