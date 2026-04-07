import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, CheckCircle, FileText, Calendar, Wrench, Phone,
  Search, Shield, Clock, MapPin
} from 'lucide-react'

const supportOptions = [
  { icon: <Phone size={22} />, title: 'Register a Complaint', desc: 'Call or submit a written service request. You\'ll receive a tracking ID immediately.', cta: 'Call Now', href: 'tel:07927490373' },
  { icon: <Search size={22} />, title: 'Track Repair Progress', desc: 'Stay updated on your service request status throughout the repair lifecycle.', cta: 'Contact Support', href: '/contact' },
  { icon: <Calendar size={22} />, title: 'Schedule Engineer Visit', desc: 'Request a scheduled on-site visit for installation or diagnostic support.', cta: 'Schedule Visit', href: '/contact' },
  { icon: <FileText size={22} />, title: 'Receive Estimation Updates', desc: 'Get itemised cost estimates for approval before repair work commences.', cta: 'Learn More', href: '/repair-service' },
  { icon: <Wrench size={22} />, title: 'Request Installation Support', desc: 'Professional installation at your premises with site assessment and testing.', cta: 'Book Installation', href: '/contact' },
  { icon: <Shield size={22} />, title: 'AMC & Maintenance Support', desc: 'Raise requests under your Active Maintenance Contract for priority handling.', cta: 'Learn More', href: '#amc' },
]

const amcBenefits = [
  'Reduced system downtime',
  'Priority service handling',
  'Scheduled health checks',
  'Spare parts eligibility',
  'Service history tracking',
  'Dedicated technical team',
  'Faster response times',
  'Preventive maintenance visits',
]

const installSteps = [
  { num: '01', title: 'Site Assessment', desc: 'Our team visits your site to understand the environment and infrastructure.' },
  { num: '02', title: 'Solution Planning', desc: 'A tailored installation plan is prepared matching your requirements.' },
  { num: '03', title: 'Structured Installation', desc: 'Professional, code-compliant installation by certified engineers.' },
  { num: '04', title: 'System Testing', desc: 'Complete testing and commissioning of all installed components.' },
  { num: '05', title: 'Handover & Training', desc: 'System handover with user training and documentation.' },
]

export default function CustomerSupport() {
  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label" style={{ color: 'var(--accent-light)' }}>Customer Support</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', fontWeight: 900, color: '#fff', margin: '16px 0 20px', lineHeight: 1.1 }}>
              Responsive Service <br /><span style={{ color: 'var(--accent-light)' }}>Support Centre</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 560, lineHeight: 1.8 }}>
              Sunotronics provides responsive support through a centralised service coordination approach — from complaint to closure.
            </p>
            <div style={{ display: 'flex', gap: 14, marginTop: 28, flexWrap: 'wrap' }}>
              <a href="tel:07927490373" className="btn-primary">
                <Phone size={16} /> Call Now: 079-27490373
              </a>
              <Link to="/contact" className="btn-ghost">Submit Enquiry <ArrowRight size={16} /></Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Support Options */}
      <section className="section bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="section-label">How We Help</span>
            <h2 className="section-title">Support <span className="highlight">Options</span></h2>
          </div>
          <div className="grid-3">
            {supportOptions.map((opt, i) => (
              <motion.div
                key={i}
                className="card"
                style={{ padding: '28px 24px' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="icon-circle icon-circle-primary" style={{ width: 52, height: 52, marginBottom: 18 }}>
                  {opt.icon}
                </div>
                <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10, fontSize: '1rem' }}>{opt.title}</h3>
                <p style={{ fontSize: '0.87rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>{opt.desc}</p>
                {opt.href.startsWith('tel') || opt.href.startsWith('#') ? (
                  <a href={opt.href} className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
                    {opt.cta} <ArrowRight size={14} />
                  </a>
                ) : (
                  <Link to={opt.href} className="btn-secondary" style={{ padding: '9px 20px', fontSize: '0.85rem' }}>
                    {opt.cta} <ArrowRight size={14} />
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AMC Section */}
      <section id="amc" className="section bg-white">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 72 }}>
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="section-label">AMC Services</span>
              <h2 className="section-title">Annual Maintenance<br /><span className="highlight">Contracts</span></h2>
              <div className="divider" />
              <p className="section-sub">
                Annual Maintenance Contracts ensure uninterrupted system performance through scheduled 
                inspections, preventive maintenance and priority service response support.
              </p>
              <div style={{ marginTop: 32, display: 'flex', gap: 14 }}>
                <Link to="/contact" className="btn-primary">Enquire About AMC <ArrowRight size={16} /></Link>
              </div>
            </motion.div>
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {amcBenefits.map((b, i) => (
                  <motion.div
                    key={i}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px', background: 'var(--surface-1)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontSize: '0.88rem', fontWeight: 500 }}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <CheckCircle size={16} style={{ color: 'var(--accent-dark)', flexShrink: 0 }} />
                    {b}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Installation Services */}
      <section id="installation" className="section bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="section-label">Installation Services</span>
            <h2 className="section-title">Professional <span className="highlight">Installation</span></h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              Professional installation support ensures systems operate efficiently from day one.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, maxWidth: 680, margin: '0 auto' }}>
            {installSteps.map((step, i) => (
              <motion.div
                key={i}
                className="workflow-step"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="workflow-num">{step.num}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-primary)', marginBottom: 4 }}>{step.title}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{step.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/contact" className="btn-primary">Book Installation <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Digital Portal Teaser */}
      <section className="section-sm bg-gradient">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="badge" style={{ marginBottom: 20, background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', display: 'inline-flex' }}>
            Coming Soon
          </div>
          <h2 style={{ color: '#fff', fontWeight: 800, fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: 16 }}>
            Digital Service Portal
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 36, maxWidth: 600, margin: '0 auto 36px' }}>
            Sunotronics is implementing a digital service management platform that enables customers to submit service requests, 
            track repairs, receive quotation approvals, monitor installation schedules and view service history — all online.
          </p>
          <Link to="/contact" className="btn-primary" style={{ background: '#fff', color: 'var(--primary)' }}>
            Register Your Interest <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
