import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Award, Users, Wrench, Shield, Clock } from 'lucide-react'
import './About.css'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] } })
}

const timeline = [
  { year: '1992', event: 'Founded in Ahmedabad', desc: 'Started operations in telecom and communication systems.' },
  { year: '2000', event: 'Security Systems Expansion', desc: 'Expanded into electronic security, CCTV and alarm systems.' },
  { year: '2008', event: 'Automation Solutions', desc: 'Launched smart home and building automation division.' },
  { year: '2014', event: 'Network Infrastructure', desc: 'Added structured cabling, LAN and enterprise networking.' },
  { year: '2020', event: 'Service Management System', desc: 'Implemented structured repair lifecycle and AMC tracking.' },
  { year: '2024', event: 'Digital Service Platform', desc: 'Implementing digital customer portal for self-service.' },
]

const services = [
  'System Design & Consultation',
  'Professional Installation',
  'Preventive Maintenance',
  'Repair & Diagnostics',
  'Annual Maintenance Contracts',
  'Technical Consultation',
  'Spare Parts Management',
  'Engineer On-Call Support',
]

const strengths = [
  { icon: <Award size={22} />, title: '33+ Years', sub: 'Industry Experience' },
  { icon: <Users size={22} />, title: '500+', sub: 'Happy Clients' },
  { icon: <Wrench size={22} />, title: 'End-to-End', sub: 'Technical Support' },
  { icon: <Shield size={22} />, title: 'Multi-Brand', sub: 'Solution Expertise' },
  { icon: <Clock size={22} />, title: 'Fast Response', sub: 'Service Teams' },
  { icon: <CheckCircle size={22} />, title: 'AMC Based', sub: 'Maintenance Support' },
]

export default function About() {
  return (
    <div className="about-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label" style={{ color: 'var(--accent-light)' }}>About Sunotronics</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', fontWeight: 900, color: '#fff', margin: '16px 0 20px', lineHeight: 1.1 }}>
              A Legacy of Technology<br /><span style={{ color: 'var(--accent-light)' }}>Excellence & Service</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 560, lineHeight: 1.8, fontSize: '1.05rem' }}>
              Over three decades of serving clients with integrated technology solutions — from installation to long-term service partnership.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-white">
        <div className="container">
          <div className="about-story-grid">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="section-label">Our Story</span>
              <h2 className="section-title">From Telephony to<br /><span className="highlight">Integrated Technology</span></h2>
              <div className="divider" />
              <p className="section-sub">
                Sunotronics India Pvt. Ltd. has been serving clients in communication, surveillance, 
                automation and allied technology domains for more than three decades.
              </p>
              <p style={{ marginTop: 16, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                The company began with telecom systems and gradually expanded into electronic security 
                solutions, smart automation systems and networking infrastructure. Today, the organization 
                supports customers through system design, installation, maintenance, repair services, 
                annual service contracts and technical consultation.
              </p>
              <p style={{ marginTop: 16, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                The company believes that strong after-sales service builds long-term customer relationships 
                and sustainable business growth. This service-first philosophy has made Sunotronics a trusted 
                partner for hundreds of businesses and residences across Gujarat.
              </p>
              <div style={{ marginTop: 32, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link to="/solutions" className="btn-primary">Our Solutions <ArrowRight size={16} /></Link>
                <Link to="/contact" className="btn-secondary">Contact Us</Link>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="about-stats-grid">
              {strengths.map((s, i) => (
                <motion.div
                  key={i}
                  className="about-stat-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="icon-circle icon-circle-primary" style={{ width: 48, height: 48, marginBottom: 14 }}>
                    {s.icon}
                  </div>
                  <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.4rem', color: 'var(--primary)', marginBottom: 4 }}>{s.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{s.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">Our Journey</span>
            <h2 className="section-title">Our <span className="highlight">Growth Timeline</span></h2>
          </div>
          <div className="timeline">
            {timeline.map((t, i) => (
              <motion.div
                key={i}
                className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="timeline-content">
                  <div className="timeline-year">{t.year}</div>
                  <h3 className="timeline-event">{t.event}</h3>
                  <p className="timeline-desc">{t.desc}</p>
                </div>
                <div className="timeline-dot" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services We Provide */}
      <section className="section bg-white">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="section-label">What We Do</span>
            <h2 className="section-title">Services We <span className="highlight">Provide</span></h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              End-to-end technology support — from initial design to long-term service management.
            </p>
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
              <motion.div
                key={i}
                className="service-chip"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <CheckCircle size={18} className="service-chip-icon" />
                <span>{s}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm bg-gradient">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 16 }}>
            Partner with Sunotronics
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
            Let our experienced team design, install and maintain your technology systems.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary" style={{ background: '#fff', color: 'var(--primary)' }}>
              Get in Touch <ArrowRight size={16} />
            </Link>
            <Link to="/repair-service" className="btn-ghost">Repair & Service</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
