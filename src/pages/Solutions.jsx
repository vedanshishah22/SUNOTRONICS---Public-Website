import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, PhoneCall, Shield, Cpu, Wifi, Lock, Monitor, Speaker } from 'lucide-react'
import './Solutions.css'
import { yearsOfExp } from '../utils/experience'

const solutions = [
  {
    id: 'communication',
    icon: <PhoneCall size={28} />,
    category: 'Communication Systems',
    desc: 'Complete office communication solutions including intercom systems, IP-based communication platforms and enterprise connectivity infrastructure.',
    features: ['EPABX Systems', 'IP Intercom', 'Voice over IP (VoIP)', 'Conference Systems', 'PA Systems', 'Nurse Call Systems'],
    brands: ['Panasonic', 'NEC', 'Matrix'],
    color: '#0069c0',
  },
  {
    id: 'security',
    icon: <Shield size={28} />,
    category: 'Electronic Security Systems',
    desc: 'Integrated monitoring and safety solutions designed for commercial buildings, institutions and residential environments.',
    features: ['CCTV & IP Cameras', 'Video Surveillance', 'Intrusion Alarm Systems', 'Fire Detection', 'Perimeter Security', 'Video Analytics'],
    brands: ['Hikvision', 'Dahua', 'Bosch', 'Pelco'],
    color: '#c62828',
  },
  {
    id: 'automation',
    icon: <Cpu size={28} />,
    category: 'Automation Solutions',
    desc: 'Smart automation solutions that improve control, efficiency and convenience across residential and corporate spaces.',
    features: ['Smart Lighting Control', 'HVAC Automation', 'Curtain & Blind Control', 'Scene Management', 'Energy Monitoring', 'Mobile App Control'],
    brands: ['Siemens', 'Honeywell', 'Samsung'],
    color: '#00695c',
  },
  {
    id: 'networking',
    icon: <Wifi size={28} />,
    category: 'Networking Infrastructure',
    desc: 'Structured cabling, LAN/WAN design and enterprise-grade wireless networking for seamless connectivity.',
    features: ['Structured Cabling', 'LAN / WAN Design', 'Wi-Fi Solutions', 'Server Infrastructure', 'Network Switches', 'Fibre Optic'],
    brands: ['Cisco', 'Samsung'],
    color: '#1565c0',
  },
  {
    id: 'access',
    icon: <Lock size={28} />,
    category: 'Access Control Systems',
    desc: 'Biometric and card-based access control systems for managing entry across single or multi-location facilities.',
    features: ['Biometric Readers', 'Card Access Control', 'Turnstiles & Flap Barriers', 'Attendance Management', 'Visitor Management', 'Multi-Door Control'],
    brands: ['Matrix', 'Yale', 'Honeywell'],
    color: '#6a1b9a',
  },
  {
    id: 'display',
    icon: <Monitor size={28} />,
    category: 'Display & Projection',
    desc: 'Professional audio-visual solutions including projectors, displays, digital signage and home theatre systems.',
    features: ['Projectors & Screens', 'Display Panels', 'Digital Signage', 'Home Theatre', 'Video Conferencing', 'LED Display Walls'],
    brands: ['Epson', 'BenQ', 'Sony', 'LG'],
    color: '#e65100',
  },
  {
    id: 'smart-entry',
    icon: <Lock size={28} />,
    category: 'Smart Entry Solutions',
    desc: 'Modern digital locks, video door phones and smart entry systems for residential and commercial premises.',
    features: ['Video Door Phones', 'Digital Locks', 'Smart Doorbells', 'Gate Automation', 'Intercom with Camera', 'Remote Access'],
    brands: ['Yale', 'Samsung', 'Hikvision'],
    color: '#37474f',
  },
  {
    id: 'audio',
    icon: <Speaker size={28} />,
    category: 'Audio Solutions',
    desc: 'Professional audio distribution, background music systems and public address equipment.',
    features: ['PA Systems', 'Background Music', 'AV Integration', 'Conference Audio', 'Distributed Audio', 'Stage Sound'],
    brands: ['JBL', 'Sony', 'Bosch'],
    color: '#4527a0',
  },
]

export default function Solutions() {
  return (
    <div className="solutions-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label" style={{ color: 'var(--accent-light)' }}>Our Solutions</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', fontWeight: 900, color: '#fff', margin: '16px 0 20px', lineHeight: 1.1 }}>
              Complete Technology <br /><span style={{ color: 'var(--accent-light)' }}>Solutions Portfolio</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 560, lineHeight: 1.8 }}>
              From communication and security infrastructure to automation and networking — a comprehensive suite of solutions backed by {yearsOfExp}+ years of expertise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions */}
      <section className="section bg-light">
        <div className="container">
          <div className="solutions-list">
            {solutions.map((sol, i) => (
              <motion.div
                key={sol.id}
                className="sol-detail-card"
                id={sol.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="sol-detail-header">
                  <div className="sol-detail-icon" style={{ '--sol-color': sol.color }}>
                    {sol.icon}
                  </div>
                  <div>
                    <h2 className="sol-detail-title">{sol.category}</h2>
                    <p className="sol-detail-desc">{sol.desc}</p>
                  </div>
                </div>

                <div className="sol-detail-body">
                  <div className="sol-features">
                    <h4 className="sol-sub-title">Key Offerings</h4>
                    <ul className="sol-feature-list">
                      {sol.features.map((f, fi) => (
                        <li key={fi} className="sol-feature-item">
                          <div className="sol-feature-dot" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="sol-brands-col">
                    <h4 className="sol-sub-title">Key Brands</h4>
                    <div className="sol-brand-chips">
                      {sol.brands.map((b, bi) => (
                        <span key={bi} className="tag">{b}</span>
                      ))}
                    </div>
                    <Link to="/contact" className="btn-primary sol-cta">
                      Get a Quote <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm bg-gradient">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontWeight: 800, fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: 16 }}>
            Need a Custom Solution?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
            Our team can design and engineer solutions tailored to your environment.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary" style={{ background: '#fff', color: 'var(--primary)' }}>
              Submit Enquiry <ArrowRight size={16} />
            </Link>
            <Link to="/products" className="btn-ghost">Browse Products</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
