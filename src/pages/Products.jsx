import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, PhoneCall, Shield, Lock, Home, Wifi, Monitor, Speaker, DoorOpen } from 'lucide-react'
import './Solutions.css'

const categories = [
  {
    icon: <PhoneCall size={26} />,
    color: '#003366',
    name: 'Communication Systems',
    desc: 'Enterprise-grade voice and intercom solutions for offices, hospitals and large campuses.',
    products: ['EPABX / PBX Systems', 'IP Intercom Systems', 'IP Communication Platforms', 'PA & Announcement Systems', 'Nurse Call Systems', 'Conference Systems'],
  },
  {
    icon: <Shield size={26} />,
    color: '#c62828',
    name: 'Electronic Security',
    desc: 'Integrated CCTV, alarm and fire detection systems for 24/7 protection of your premises.',
    products: ['IP & Analog CCTV Systems', 'NVR / DVR Recorders', 'Intrusion Alarm Systems', 'Fire Alarm Systems', 'Perimeter Detection', 'Panic & Duress Systems'],
  },
  {
    icon: <Lock size={26} />,
    color: '#6a1b9a',
    name: 'Access Control',
    desc: 'Biometric and card-based systems that control and log access across single or multi-site facilities.',
    products: ['Biometric Access Controllers', 'Card-Based Access Systems', 'Attendance Management Systems', 'Flap Barriers & Turnstiles', 'Door Controllers', 'Visitor Management'],
  },
  {
    icon: <DoorOpen size={26} />,
    color: '#37474f',
    name: 'Smart Entry Solutions',
    desc: 'Modern digital locks, video door phones and gate automation for residential and commercial premises.',
    products: ['Video Door Phones', 'Digital Locks', 'Smart Doorbells', 'Gate Automation Systems', 'Fingerprint Door Locks', 'Remote Access Devices'],
  },
  {
    icon: <Home size={26} />,
    color: '#00695c',
    name: 'Automation & Smart Home',
    desc: 'Smart automation systems that bring intelligent control to lighting, HVAC and energy management.',
    products: ['Smart Lighting Controllers', 'HVAC Control Systems', 'Curtain & Blind Automation', 'Scene Control Panels', 'Energy Monitoring', 'Smart Switches & Sensors'],
  },
  {
    icon: <Wifi size={26} />,
    color: '#1565c0',
    name: 'Networking Equipment',
    desc: 'Structured cabling, enterprise Wi-Fi and switching infrastructure for seamless connectivity.',
    products: ['Managed & Unmanaged Switches', 'Enterprise Wi-Fi Systems', 'Routers & Firewalls', 'Structured Cabling', 'Server Racks & Cabinets', 'Fibre Optic Solutions'],
  },
  {
    icon: <Monitor size={26} />,
    color: '#e65100',
    name: 'Display & Projection',
    desc: 'Professional displays, projectors and digital signage for boardrooms, education and retail.',
    products: ['Business Projectors', 'LED Displays & Panels', 'Home Theatre Projectors', 'Digital Signage Screens', 'Interactive Displays', 'Projection Screens'],
  },
  {
    icon: <Speaker size={26} />,
    color: '#00acc1',
    name: 'Audio Solutions',
    desc: 'Background music, in-ceiling speakers and conference audio systems for every environment.',
    products: ['Amplifiers & Speakers', 'Background Music Systems', 'In-Ceiling Speaker Systems', 'Conference Audio Units', 'Stage & Event Systems', 'Distributed Audio Zones'],
  },
]

export default function Products() {
  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label" style={{ color: 'var(--accent-light)' }}>Products</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', fontWeight: 900, color: '#fff', margin: '16px 0 20px', lineHeight: 1.1 }}>
              Multi-Brand Product <br /><span style={{ color: 'var(--accent-light)' }}>Portfolio</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 560, lineHeight: 1.8 }}>
              Sunotronics delivers solutions through partnerships with over 19 leading global technology brands, offering a wide range of quality-assured products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">Product Categories</span>
            <h2 className="section-title">Explore Our <span className="highlight">Catalogue</span></h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              Eight technology categories sourced from 19+ global brands — designed, installed and maintained by our expert team.
            </p>
          </div>

          <div className="sol-cat-grid">
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                className="sol-cat-card"
                style={{ '--sol-color': cat.color }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <div className="sol-cat-bar" />

                <div className="sol-cat-header">
                  <div className="sol-cat-icon">{cat.icon}</div>
                  <h3 className="sol-cat-title">{cat.name}</h3>
                  <p className="sol-cat-desc">{cat.desc}</p>
                </div>

                <div className="sol-cat-divider" />

                <div className="sol-cat-features">
                  <p className="sol-cat-sub">Products in this Category</p>
                  <ul className="sol-cat-list">
                    {cat.products.map((p, pi) => (
                      <li key={pi} className="sol-cat-item">
                        <span className="sol-cat-dot" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sol-cat-footer">
                  <p className="sol-cat-sub" style={{ marginBottom: 0 }}>Enquire about this category</p>
                  <Link to="/contact" className="sol-cat-cta">
                    Get Quote <ArrowRight size={14} />
                  </Link>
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
            Request a Product Demonstration
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
            Our team can arrange product demos and site assessments at your premises.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary" style={{ background: '#fff', color: 'var(--primary)' }}>
              Contact Us <ArrowRight size={16} />
            </Link>
            <Link to="/partners" className="btn-ghost">Our Partners</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
