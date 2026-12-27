import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ service }) {
  return (
    <Link to={`/${service.slug}`} className="service-card">
      <div className="service-card-img">
        <img src={service.image} alt={service.title} loading="lazy" width="600" height="450" />
      </div>
      <div className="service-card-body">
        <h3>{service.title}</h3>
        <p>{service.short}</p>
        <span className="card-link">View details <ArrowRight size={16} /></span>
      </div>
    </Link>
  )
}
