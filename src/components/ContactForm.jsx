import { useState } from 'react'
import { services, business } from '../data/site'

// Sends to Netlify Forms. A matching hidden form in index.html lets Netlify
// detect the "contact" form at deploy time — keep the field names in sync.
export default function ContactForm({ defaultService = '' }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const phone = String(data.get('phone') || '').trim()

    if (!name || !phone) {
      setStatus('error')
      setMessage('Please enter your name and phone number.')
      return
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setStatus('error')
      setMessage('Please enter a valid 10-digit phone number.')
      return
    }

    setStatus('sending')
    setMessage('')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      form.reset()
      setStatus('sent')
      setMessage(`Thank you, ${name}! We received your request and will call you at ${phone} soon.`)
    } catch {
      setStatus('error')
      setMessage(`Sorry, the message could not be sent. Please call or WhatsApp us on ${business.phone}.`)
    }
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="contact-form"
      noValidate
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>

      <div className="field-row">
        <div className="field">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </div>
        <div className="field">
          <label htmlFor="cf-phone">Phone</label>
          <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" required />
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-service">Service</label>
        <select id="cf-service" name="service" defaultValue={defaultService}>
          <option value="">Not sure yet</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>{s.title}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows={4} placeholder="Size, quantity, deadline — anything that helps us quote." />
      </div>

      <button type="submit" className="btn btn-primary btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className={`form-status ${status}`} role="status" aria-live="polite">{message}</p>
    </form>
  )
}
