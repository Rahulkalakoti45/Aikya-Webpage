import { useState } from 'react'
import { categories, services } from '../data/site'
import ServiceCard from '../components/ServiceCard'
import ContactSection from '../components/ContactSection'

export default function Catalog() {
  const [filter, setFilter] = useState('all')
  const shown = filter === 'all' ? services : services.filter((s) => s.category === filter)

  return (
    <>
      <section className="page-hero">
        <div className="container narrow center">
          <p className="eyebrow">Complete catalog</p>
          <h1>Explore our services</h1>
          <p className="lead">From large-scale flex printing to personalised gifts, we have the machinery to deliver excellence.</p>
        </div>
      </section>

      <section className="section section-top-0">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter services">
            {[{ id: 'all', label: 'All' }, ...categories].map((c) => (
              <button
                key={c.id}
                className={`chip ${filter === c.id ? 'is-active' : ''}`}
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="card-grid">
            {shown.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
