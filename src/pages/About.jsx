import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categories, services, highlights } from '../data/site'
import ContactSection from '../components/ContactSection'

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container narrow">
          <p className="eyebrow">About us</p>
          <h1>Your local partner for printing and signage</h1>
          <p className="lead">
            <strong>Welcome to Sri Aikya Digital Printing Hub</strong>, your one-stop destination for high-quality
            outdoor and indoor digital printing, sign boards and LED board solutions in Hanamkonda.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="prose">
            <h2>Our story</h2>
            <p>
              With a rich legacy in the printing industry, we have been proudly serving businesses, organisations
              and individuals with top-notch printing and signage services.
            </p>
            <h2>Our expertise</h2>
            <p>
              We take immense pride in our expertise in digital printing and signage. Over the years we have honed
              our skills and embraced cutting-edge technology — eco-solvent and star flex printers, UV flatbed,
              laser and CNC machines — to deliver outstanding results for every client.
            </p>
            <Link to="/catalog" className="btn btn-primary">Explore our services <ArrowRight size={18} /></Link>
          </div>
          <div className="about-stats">
            {categories.map((c) => (
              <div key={c.id} className="stat">
                <span className="stat-number">{services.filter((s) => s.category === c.id).length}</span>
                <span>{c.label} services</span>
              </div>
            ))}
            <div className="stat">
              <span className="stat-number">24h</span>
              <span>Urgent print delivery</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container feature-grid">
          {highlights.map((h) => (
            <div key={h.title} className="feature">
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  )
}
