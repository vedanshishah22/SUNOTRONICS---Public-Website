import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Award, Users, Wrench, Shield, Clock, Eye, Target, HeartHandshake, ServerCog, ClipboardList, TrendingUp, Link2 } from 'lucide-react'
import './About.css'
import { yearsOfExp } from '../utils/experience'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] } })
}

const timeline = [
  { year: '1992', title: 'Founded in Ahmedabad', desc: 'Started operations in telecom and communication systems.' },
  { year: '2000', title: 'Security Systems Expansion', desc: 'Expanded into electronic security, CCTV and alarm systems.' },
  { year: '2008', title: 'Automation Solutions', desc: 'Launched smart home and building automation division.' },
  { year: '2014', title: 'Network Infrastructure', desc: 'Added structured cabling, LAN and enterprise networking.' },
  { year: '2020', title: 'Service Management System', desc: 'Implemented structured repair lifecycle and AMC tracking.' },
  { year: '2024', title: 'Digital Service Platform', desc: 'Implementing digital customer portal for self-service.' },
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
  { icon: <Award size={22} />, title: `${yearsOfExp}+ Years`, sub: 'Industry Experience' },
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
                automation and allied technology domains for {yearsOfExp} years.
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
                  <div className="icon-circle icon-circle-primary stat-card-icon">
                    {s.icon}
                  </div>
                  <div className="stat-card-content">
                    <div className="stat-card-title">{s.title}</div>
                    <div className="stat-card-sub">{s.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline / Our Journey */}
      <section className="section bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-label">Our Journey</span>
            <h2 className="section-title">Our <span className="highlight">Growth Timeline</span></h2>
          </div>
          <div className="journey-grid-new">
            {timeline.map((t, i) => (
              <motion.div
                key={i}
                className="jn-glass-card-wrapper"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="jn-glass-card">
                  <div className="jn-watermark-num">{t.year}</div>
                  <div className="jn-card-header">
                    <h3 className="jn-card-title">{t.title}</h3>
                  </div>
                  <p className="jn-card-desc">{t.desc}</p>
                </div>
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

      {/* Vision & Mission */}
      <section className="section vm-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="section-label">Our Purpose</span>
            <h2 className="section-title">Vision &amp; <span className="highlight">Mission</span></h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              Guiding principles that define how we serve our customers and grow as a technology partner.
            </p>
          </div>

          <div className="vm-cards-grid">

            {/* Vision Card */}
            <motion.div
              className="vm-card vm-card--vision"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="vm-card-header">
                <div className="vm-icon-wrap vm-icon-wrap--blue">
                  <Eye size={26} />
                </div>
                <div>
                  <p className="vm-eyebrow">Our Vision</p>
                  <h3 className="vm-card-title">The Future We Build Toward</h3>
                </div>
              </div>
              <div className="vm-divider" />
              <p className="vm-body">
                To be a trusted technology solutions partner known for delivering reliable infrastructure, responsive service support, and long-term value to customers across residential, commercial, and institutional environments.
              </p>
              <p className="vm-body" style={{ marginTop: 14 }}>
                We aim to strengthen customer confidence through consistent service quality, structured repair coordination, and continuous improvement in technical capabilities.
              </p>
              <div className="vm-badge-wrap">
                <span className="vm-badge">Reliable Infrastructure</span>
                <span className="vm-badge">Responsive Support</span>
                <span className="vm-badge">Long-term Value</span>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              className="vm-card vm-card--mission"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="vm-card-header">
                <div className="vm-icon-wrap vm-icon-wrap--indigo">
                  <Target size={26} />
                </div>
                <div>
                  <p className="vm-eyebrow">Our Mission</p>
                  <h3 className="vm-card-title">How We Serve Every Day</h3>
                </div>
              </div>
              <div className="vm-divider vm-divider--indigo" />
              <p className="vm-body">
                Our mission is to provide dependable technology solutions supported by strong installation, maintenance, and repair services that ensure uninterrupted system performance.
              </p>
              <p className="vm-body" style={{ marginTop: 14 }}>
                We focus on building long-term customer relationships through transparent service coordination, timely response, and reliable lifecycle support for every system we deliver.
              </p>

              {/* Highlight Points */}
              <div className="vm-highlights">
                {[
                  { icon: <HeartHandshake size={16} />, text: 'Customer-first service' },
                  { icon: <ServerCog size={16} />, text: 'Reliable technical support' },
                  { icon: <ClipboardList size={16} />, text: 'Transparent coordination' },
                  { icon: <TrendingUp size={16} />, text: 'Continuous improvement' },
                  { icon: <Link2 size={16} />, text: 'Long-term maintenance' },
                ].map((point, i) => (
                  <motion.div
                    key={i}
                    className="vm-highlight-item"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.07 }}
                  >
                    <span className="vm-highlight-icon">{point.icon}</span>
                    <span>{point.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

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
