import { Clock, MapPin, Phone } from 'lucide-react'
import { business } from '../data/site'
import ContactForm from './ContactForm'
import { WhatsAppIcon } from './WhatsAppButton'

export default function ContactSection({ defaultService }) {
  return (
    <section className="section contact" id="contact">
      <div className="container contact-grid">
        <div className="contact-info">
          <p className="eyebrow eyebrow-light">Get a quote</p>
          <h2>Tell us what you need printed</h2>
          <p className="muted-light">Send a message and we'll call you back, or reach us directly — we usually reply within the hour during working hours.</p>

          <ul className="contact-list">
            <li><Phone size={20} /><div><strong>Call</strong><a href={business.phoneHref}>{business.phone}</a></div></li>
            <li><MapPin size={20} /><div><strong>Visit</strong><span>{business.address}</span></div></li>
            <li><Clock size={20} /><div><strong>Open</strong><span>{business.hours}</span></div></li>
          </ul>

          <a href={business.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <WhatsAppIcon size={20} /> Chat on WhatsApp
          </a>
        </div>
        <div className="contact-card">
          <ContactForm defaultService={defaultService} />
        </div>
      </div>
    </section>
  )
}
