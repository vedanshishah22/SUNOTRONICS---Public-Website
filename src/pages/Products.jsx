import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    name: 'Communication Systems',
    products: ['EPABX / PBX Systems', 'IP Intercom Systems', 'IP Communication Platforms', 'PA & Announcement Systems', 'Nurse Call Systems', 'Conference Systems'],
  },
  {
    name: 'Electronic Security',
    products: ['IP & Analog CCTV Systems', 'NVR / DVR Recorders', 'Intrusion Alarm Systems', 'Fire Alarm Systems', 'Perimeter Detection', 'Panic & Duress Systems'],
  },
  {
    name: 'Access Control',
    products: ['Biometric Access Controllers', 'Card-Based Access Systems', 'Attendance Management Systems', 'Flap Barriers & Turnstiles', 'Door Controllers', 'Visitor Management'],
  },
  {
    name: 'Smart Entry Solutions',
    products: ['Video Door Phones', 'Digital Locks', 'Smart Doorbells', 'Gate Automation Systems', 'Fingerprint Door Locks', 'Remote Access Devices'],
  },
  {
    name: 'Automation & Smart Home',
    products: ['Smart Lighting Controllers', 'HVAC Control Systems', 'Curtain & Blind Automation', 'Scene Control Panels', 'Energy Monitoring', 'Smart Switches & Sensors'],
  },
  {
    name: 'Networking Equipment',
    products: ['Managed & Unmanaged Switches', 'Enterprise Wi-Fi Systems', 'Routers & Firewalls', 'Structured Cabling', 'Server Racks & Cabinets', 'Fibre Optic Solutions'],
  },
  {
    name: 'Display & Projection',
    products: ['Business Projectors', 'LED Displays & Panels', 'Home Theatre Projectors', 'Digital Signage Screens', 'Interactive Displays', 'Projection Screens'],
  },
  {
    name: 'Audio Solutions',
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
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="section-label">Product Categories</span>
            <h2 className="section-title">Explore Our <span className="highlight">Catalogue</span></h2>
          </div>
          <div className="grid-2" style={{ gap: 24 }}>
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                className="card"
                style={{ padding: 28 }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary)', marginBottom: 18, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
                  {cat.name}
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {cat.products.map((p, pi) => (
                    <li key={pi} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: '0.95rem' }}>
              Need a specific product or want to discuss your requirements?
            </p>
            <Link to="/contact" className="btn-primary">
              Submit an Enquiry <ArrowRight size={16} />
            </Link>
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
