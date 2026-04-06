import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import './Navbar.css'

import sunoLogo from '../assets/Sunotronics logo.png'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/repair-service', label: 'Repair & Service' },
  { to: '/products', label: 'Products' },
  { to: '/partners', label: 'Partners' },
  { to: '/support', label: 'Support' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const isHome = pathname === '/'

  return (
    <header className={`navbar scrolled ${open ? 'menu-open' : ''}`}>
      <div className="container nav-inner">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <div className="logo-icon">
            <img src={sunoLogo} alt="Sunotronics Logo" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
          </div>
          <div className="logo-text">
            <span className="logo-name">Sunotronics</span>
            <span className="logo-tagline">India Pvt. Ltd.</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="nav-links">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <div className="nav-cta">
          <a href="tel:07927490373" className="nav-phone">
            <Phone size={14} />
            <span>079-27490373</span>
          </a>
          <Link to="/contact" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.87rem' }}>
            Request Service
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="nav-toggle" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="mobile-menu">
          <nav className="mobile-links">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mobile-footer">
            <a href="tel:07927490373" className="mobile-phone">
              <Phone size={16} /> 079-27490373
            </a>
            <Link to="/contact" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Request Service
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
