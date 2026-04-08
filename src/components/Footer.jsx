import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, ArrowRight, Shield, Clock, Award } from 'lucide-react'
import './Footer.css'
import { yearsOfExp } from '../utils/experience'
import sunoLogo from '../assets/Sunotronics logo.png'

const footerLinks = {
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'Products', to: '/products' },
    { label: 'Partners', to: '/partners' },
  ],
  Services: [
    { label: 'Repair & Service', to: '/repair-service' },
    { label: 'Customer Support', to: '/support' },
    { label: 'AMC Services', to: '/support#amc' },
    { label: 'Installation', to: '/support#installation' },
  ],
  Contact: [
    { label: 'Get in Touch', to: '/contact' },
    { label: 'Request Service', to: '/contact' },
    { label: 'Submit Enquiry', to: '/contact' },
  ],
}

const trustBadges = [
  { icon: <Award size={16} />, label: `${yearsOfExp}+ Years Experience` },
  { icon: <Shield size={16} />, label: 'Licensed & Certified' },
  { icon: <Clock size={16} />, label: 'Fast Response Teams' },
]

export default function Footer() {
  return (
    <footer className="footer">
      {/* Trust bar */}
      <div className="footer-trust-bar">
        <div className="container">
          <div className="trust-bar-inner">
            {trustBadges.map((t, i) => (
              <div key={i} className="trust-badge">
                {t.icon}
                <span>{t.label}</span>
              </div>
            ))}
            <Link to="/contact" className="trust-cta">
              Request a Callback <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <img src={sunoLogo} alt="Sunotronics Logo" style={{ width: '44px', height: '44px', objectFit: 'contain', background: '#fff', borderRadius: '8px', padding: '4px' }} />
                <div>
                  <div className="footer-logo-name">Sunotronics</div>
                  <div className="footer-logo-sub">India Pvt. Ltd.</div>
                </div>
              </Link>
              <p className="footer-about">
                Delivering communication, security, automation and networking solutions since 1992. 
                Your trusted partner for system installation, repair and long-term maintenance.
              </p>
              <div className="footer-contact-list">
                <a href="tel:07927490373" className="footer-contact-item">
                  <Phone size={15} />
                  <span>079-27490373</span>
                </a>
                <a href="mailto:info@sunotronics.co.in" className="footer-contact-item">
                  <Mail size={15} />
                  <span>info@sunotronics.co.in</span>
                </a>
                <div className="footer-contact-item">
                  <MapPin size={15} />
                  <span>3rd Floor Moonlight Complex, Near Gurukul Tower, Ahmedabad 380052</span>
                </div>
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([cat, links]) => (
              <div key={cat} className="footer-col">
                <h4 className="footer-col-title">{cat}</h4>
                <ul className="footer-col-links">
                  {links.map((l, i) => (
                    <li key={i}>
                      <Link to={l.to} className="footer-link">
                        <ArrowRight size={13} />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} Sunotronics India Pvt. Ltd. All rights reserved.</p>
          <p className="footer-bottom-right">Ahmedabad, Gujarat, India</p>
        </div>
      </div>
    </footer>
  )
}
