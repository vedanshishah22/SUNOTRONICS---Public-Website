import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const partners = [
  { name: 'Panasonic', domain: 'Communication & Security', note: 'Preferred Partner' },
  { name: 'NEC', domain: 'Enterprise Communication', note: 'Authorised Dealer' },
  { name: 'Siemens', domain: 'Building Automation', note: 'Solution Partner' },
  { name: 'Crystal', domain: 'Telecom Systems', note: 'Registered Partner' },
  { name: 'Syntel', domain: 'Security Systems', note: 'Registered Partner' },
  { name: 'Dahua', domain: 'Video Surveillance', note: 'Authorised Dealer' },
  { name: 'Hikvision', domain: 'IP Cameras & NVR', note: 'Authorised Dealer' },
  { name: 'Matrix', domain: 'Access & Communication', note: 'Channel Partner' },
  { name: 'Samsung', domain: 'Display & Networking', note: 'Solution Partner' },
  { name: 'LG', domain: 'Display Solutions', note: 'Registered Partner' },
  { name: 'Sony', domain: 'AV & Projection', note: 'Registered Partner' },
  { name: 'BenQ', domain: 'Projectors & Displays', note: 'Channel Partner' },
  { name: 'Cisco', domain: 'Networking Infrastructure', note: 'Registered Partner' },
  { name: 'Honeywell', domain: 'Security & Automation', note: 'Registered Partner' },
  { name: 'Bosch', domain: 'Security & Audio', note: 'Registered Partner' },
  { name: 'Epson', domain: 'Projectors & Displays', note: 'Registered Partner' },
  { name: 'Yale', domain: 'Smart Locks & Access', note: 'Channel Partner' },
  { name: 'Pelco', domain: 'Video Surveillance', note: 'Registered Partner' },
  { name: 'JBL', domain: 'Professional Audio', note: 'Registered Partner' },
]

export default function Partners() {
  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label" style={{ color: 'var(--accent-light)' }}>Our Partners</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', fontWeight: 900, color: '#fff', margin: '16px 0 20px', lineHeight: 1.1 }}>
              Global Technology <br /><span style={{ color: 'var(--accent-light)' }}>Brand Partnerships</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 620, lineHeight: 1.8 }}>
              Sunotronics works with leading global technology partners to deliver reliable and scalable solutions tailored to customer requirements.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="section bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="section-label">Trusted Brands</span>
            <h2 className="section-title">Our Technology <span className="highlight">Partners</span></h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              19+ authorised partnerships with globally recognised technology brands across communication, security, automation and AV domains.
            </p>
          </div>
          <div className="grid-3" style={{ gap: 20 }}>
            {partners.map((p, i) => (
              <motion.div
                key={i}
                className="card"
                style={{ padding: '22px 24px', display: 'flex', alignItems: 'center', gap: 18 }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div style={{
                  width: 52,
                  height: 52,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, rgba(0,172,193,0.1), rgba(0,51,102,0.08))',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Outfit',
                  fontWeight: 900,
                  fontSize: '1.1rem',
                  color: 'var(--primary)',
                  flexShrink: 0,
                  letterSpacing: '-0.03em',
                }}>
                  {p.name[0]}
                </div>
                <div>
                  <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 3 }}>{p.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>{p.domain}</div>
                  <span className="badge" style={{ padding: '3px 10px', fontSize: '0.72rem' }}>{p.note}</span>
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
            Become a Channel Partner
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
            Interested in partnering with Sunotronics? We welcome collaboration with system integrators and resellers.
          </p>
          <Link to="/contact" className="btn-primary" style={{ background: '#fff', color: 'var(--primary)' }}>
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
