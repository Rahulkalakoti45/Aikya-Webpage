import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { categories, services } from '../data/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Close menus when any link inside the nav is tapped.
  const closeOnLink = (e) => {
    if (e.target.closest('a')) {
      setOpen(false)
      setServicesOpen(false)
    }
  }

  // Stop the page scrolling behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Close the desktop dropdown on outside click or Escape.
  useEffect(() => {
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setServicesOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') { setServicesOpen(false); setOpen(false) }
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Sri Aikya Digital Printing Hub, home">
          <img src="/images/logo.jpg" alt="" width="44" height="37" />
          <span className="brand-text">
            <strong>Aikya Digital</strong>
            <small>Printing Hub</small>
          </span>
        </Link>

        <button
          className="icon-btn menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav id="site-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Main" onClick={closeOnLink}>
          <NavLink to="/" end className="nav-link">Home</NavLink>

          <div className={`dropdown ${servicesOpen ? 'is-open' : ''}`} ref={dropdownRef}>
            <button
              className="nav-link dropdown-toggle"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
            >
              Services <ChevronDown size={16} className="chevron" />
            </button>
            <div className="dropdown-panel">
              {categories.map((cat) => (
                <div key={cat.id} className="dropdown-col">
                  <p className="dropdown-heading">{cat.label}</p>
                  {services
                    .filter((s) => s.category === cat.id)
                    .map((s) => (
                      <Link key={s.slug} to={`/${s.slug}`} className="dropdown-link">{s.title}</Link>
                    ))}
                </div>
              ))}
              <Link to="/catalog" className="dropdown-all">See all services →</Link>
            </div>
          </div>

          <NavLink to="/catalog" className="nav-link">Catalog</NavLink>
          <NavLink to="/about" className="nav-link">About</NavLink>
          <Link to="/#contact" className="btn btn-primary nav-cta">Get a Quote</Link>
        </nav>
      </div>
      {open && <div className="nav-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
    </header>
  )
}
