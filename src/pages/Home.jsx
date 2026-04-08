import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Shield, Cpu, Wifi, Wrench, PhoneCall, Award,
  Users, CheckCircle, Star, Clock, ChevronRight, PlayCircle,
  Building2, Home as HomeIcon, Factory, Settings, Video, Lock,
  Printer, Smartphone
} from 'lucide-react'
import './Home.css'
import { yearsOfExp } from '../utils/experience'
import boschLogo from '../assets/Partners/bosch.jpg'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] } })
}

const stats = [
  { number: `${yearsOfExp}+`, label: 'Years of Experience', sub: 'Since 1992' },
  { number: '2000+', label: 'Projects Delivered', sub: 'Across Gujarat' },
  { number: '500+', label: 'Happy Clients', sub: 'Corporate & Residential' },
  { number: '50+', label: 'Expert Technicians', sub: 'Certified Engineers' },
]

const strengths = [
  { icon: <Award size={26} />, title: `${yearsOfExp}+ Years Industry Experience`, desc: 'Deep domain expertise built over three decades of serving clients across sectors.' },
  { icon: <Wrench size={26} />, title: 'Dedicated Repair Infrastructure', desc: 'Structured service centre with spare tracking, diagnostics and repair lifecycle management.' },
  { icon: <Shield size={26} />, title: 'Multi-Brand Solution Expertise', desc: 'Authorised partner for Panasonic, NEC, Siemens, Honeywell, Hikvision and 15+ brands.' },
  { icon: <Clock size={26} />, title: 'AMC-Based Maintenance', desc: 'Annual Maintenance Contracts ensuring uninterrupted system performance and priority service.' },
  { icon: <CheckCircle size={26} />, title: 'Transparent Service Process', desc: 'Every service request is tracked from complaint registration to final closure.' },
  { icon: <Users size={26} />, title: 'Fast Response Service Teams', desc: 'Dedicated technical teams ensuring quick on-site support and resolution.' },
]


const solutions = [
  { icon: <PhoneCall size={26} />, title: 'Communication Systems', features: ['IP intercom', 'EPABX', 'Enterprise telephony'] },
  { icon: <Shield size={26} />, title: 'Electronic Security', features: ['CCTV', 'Access control', 'Alarm systems'] },
  { icon: <Cpu size={26} />, title: 'Automation Solutions', features: ['Smart home', 'Building automation', 'Lighting control'] },
  { icon: <Wifi size={26} />, title: 'Networking Infrastructure', features: ['Structured cabling', 'LAN, Wi-Fi', 'Fiber optics'] },
]

const audiences = [
  { icon: <Building2 size={20} />, label: 'Corporate Offices' },
  { icon: <Factory size={20} />, label: 'Industries & Institutions' },
  { icon: <HomeIcon size={20} />, label: 'Housing Societies' },
  { icon: <Building2 size={20} />, label: 'Commercial Facilities' },
]

const partners = [
  { name: 'Panasonic', icon: <PhoneCall size={18} />, color: '#0058a9' },
  { name: 'NEC', icon: <Cpu size={18} />, color: '#1a1a1a' },
  { name: 'Siemens', icon: <Settings size={18} />, color: '#009999' },
  { name: 'Hikvision', icon: <Shield size={18} />, color: '#ee2e24' },
  { name: 'Dahua', icon: <Video size={18} />, color: '#e4002b' },
  { name: 'Honeywell', icon: <Cpu size={18} />, color: '#da291c' },
  { name: 'Matrix', icon: <Users size={18} />, color: '#00aed9' },
  { name: 'Samsung', icon: <Smartphone size={18} />, color: '#1428a0' },
  { name: 'Bosch', logo: boschLogo, icon: <Shield size={18} />, color: '#ff0000' },
  { name: 'Cisco', icon: <Wifi size={18} />, color: '#049fd9' },
  { name: 'Yale', icon: <Lock size={18} />, color: '#575b5e' },
  { name: 'Epson', icon: <Printer size={18} />, color: '#003399' }
]

const workflowSteps = [
  { num: '01', title: 'Complaint Registration', desc: 'Voice or text-based complaint logging with priority assignment.' },
  { num: '02', title: 'Service Request Tracking', desc: 'Real-time visibility on request status and assigned engineer.' },
  { num: '03', title: 'Repair Evaluation', desc: 'Diagnosis and transparent fault assessment at the service centre.' },
  { num: '04', title: 'Estimation & Approval', desc: 'Itemised cost estimation shared for approval before any repair work.' },
  { num: '05', title: 'Repair & Testing', desc: 'Expert repair using genuine spares with quality testing.' },
  { num: '06', title: 'Installation & Handover', desc: 'Reinstallation, system testing and closure confirmation.' },
]

export default function Home() {
  return (
    <div className="home-page">
      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-grid-overlay" />
        <div className="container hero-content">
          <motion.div className="hero-left" initial="hidden" animate="visible">
            <motion.div variants={fadeUp} custom={0}>
              <span className="badge badge-gold">
                < Award size={12} fill="currentColor" /> Authorized Solution Partner for 15+ Brands
              </span>
            </motion.div>
            <motion.h1 variants={fadeUp} custom={1} className="hero-title">
              Reliable Technology<br />Solutions <span className="hero-accent">Since 1992</span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="hero-sub">
              Delivering communication, security, automation and networking solutions supported
              by strong service infrastructure and experienced technical teams across Gujarat.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="hero-ctas">
              <Link to="/contact" className="btn-primary hero-btn">
                Request Service <ArrowRight size={16} />
              </Link>
              <Link to="/solutions" className="btn-ghost hero-btn">
                Explore Solutions <ChevronRight size={16} />
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} custom={4} className="hero-audience">
              {audiences.map((a, i) => (
                <div key={i} className="audience-chip">
                  {a.icon} {a.label}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-right"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="hero-card-stack">
              <div className="hero-card hero-card-main">
                <div className="hero-card-icon"><Shield size={32} /></div>
                <div className="hero-card-title">Electronic Security</div>
                <div className="hero-card-sub">CCTV · Access Control · Alarms</div>
              </div>
              <div className="hero-card hero-card-sm hero-card-comm">
                <div className="hero-card-icon" style={{ width: 36, height: 36, fontSize: '1rem' }}><PhoneCall size={20} /></div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Communication</div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>IP · EPABX · Intercom</div>
                </div>
              </div>
              <div className="hero-card hero-card-sm hero-card-auto">
                <div className="hero-card-icon" style={{ width: 36, height: 36 }}><Cpu size={20} /></div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Automation</div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>Smart Solutions</div>
                </div>
              </div>
              <div className="hero-stat-float">
                <div className="stat-number" style={{ fontSize: '2rem' }}>{yearsOfExp}+</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>Years Trusted</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <div className="hero-stats-bar">
          <div className="container">
            <div className="stats-grid">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  className="stat-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div className="stat-number">{s.number}</div>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-sub">{s.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT PREVIEW ── */}
      <section className="section bg-white">
        <div className="container">
          <div className="about-preview-grid">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-label">About Sunotronics</span>
              <h2 className="section-title">Three Decades of<br /><span className="highlight">Technology Excellence</span></h2>
              <div className="divider" />
              <p className="section-sub">
                Sunotronics India Pvt. Ltd. has over three decades of experience delivering
                integrated electronic security, telecom and automation solutions across residential,
                commercial and institutional environments.
              </p>
              <p className="section-sub" style={{ marginTop: 16, fontSize: '1rem' }}>
                The company focuses not only on product supply but also on structured service support
                that ensures long-term system reliability and customer satisfaction.
              </p>
              <div className="about-actions">
                <Link to="/about" className="btn-primary">
                  Learn More <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn-secondary">
                  Contact Us
                </Link>
              </div>
            </motion.div>
            <div className="about-preview-cards">
              {strengths.slice(0, 4).map((item, i) => (
                <motion.div
                  key={i}
                  className="about-feature-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="icon-circle">
                    {item.icon}
                  </div>
                  <div className="feature-content">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS PREVIEW ── */}
      <section className="section bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="section-label">Our Solutions</span>
            <h2 className="section-title">Complete <span className="highlight">Technology Solutions</span></h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              From communication infrastructure to smart security, we provide end-to-end solutions tailored to your environment.
            </p>
          </div>
          <div className="grid-4">
            {solutions.map((sol, i) => (
              <motion.div
                key={i}
                className="solution-tile"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <div className="sol-tile-header">
                  <div className="sol-icon-box">
                    {sol.icon}
                  </div>
                  <h3 className="sol-tile-title">{sol.title}</h3>
                </div>
                <ul className="sol-features-list">
                  {sol.features.map((f, fi) => (
                    <li key={fi} className="sol-feature-item">
                      <ChevronRight size={13} className="sol-feature-chevron" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/solutions" className="sol-tile-link">
                  Learn more <ArrowRight size={13} />
                </Link>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/solutions" className="btn-secondary">
              View All Solutions <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICE WORKFLOW PREVIEW ── */}
      <section className="section bg-gradient">
        <div className="container">
          <div className="workflow-section">
            <div className="workflow-left">
              <span className="section-label" style={{ color: 'var(--accent-light)' }}>Repair & Service System</span>
              <h2 className="section-title" style={{ color: '#fff' }}>Structured Service<br />Lifecycle Management</h2>
              <div className="divider" style={{ background: 'linear-gradient(90deg, var(--accent-light), rgba(255,255,255,0.3))' }} />
              <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, marginBottom: 28, maxWidth: 460 }}>
                Sunotronics operates a transparent repair and service management process, giving
                customers real-time visibility from complaint registration to closure confirmation.
              </p>
              <div className="workflow-features">
                {['Complaint Registration', 'Priority-Based Handling', 'AMC Eligibility Detection', 'Spare Tracking', 'Approval Workflows', 'Service History'].map((f, i) => (
                  <div key={i} className="workflow-feature-chip">
                    <CheckCircle size={14} /> {f}
                  </div>
                ))}
              </div>
              <Link to="/repair-service" className="btn-ghost" style={{ marginTop: 28 }}>
                View Full Process <ArrowRight size={16} />
              </Link>
            </div>
            <div className="workflow-steps-preview">
              {workflowSteps.map((step, i) => (
                <motion.div
                  key={i}
                  className="wf-step"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="wf-step-num">{step.num}</div>
                  <div>
                    <div className="wf-step-title">{step.title}</div>
                    <div className="wf-step-desc">{step.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNER STRIP ── */}
      <section className="section-sm bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <span className="section-label">Our Partners</span>
            <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', fontWeight: 700 }}>
              Trusted Global Technology Brands
            </h3>
          </div>
          <div className="partners-grid-new">
            {partners.map((p, i) => (
              <motion.div
                key={i}
                className="partner-badge-pill"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="partner-hex-icon" style={{ '--brand-color': p.color }}>
                  {p.logo ? (
                    <img src={p.logo} alt={`${p.name} logo`} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '8px', zIndex: 3, position: 'relative' }} />
                  ) : (
                    p.icon
                  )}
                </div>
                <div className="partner-pill-body">
                  <span className="partner-brand-name">{p.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link to="/partners" className="btn-secondary">View All Partners <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="section-sm bg-accent-gradient">
        <div className="container cta-banner">
          <div>
            <h2 style={{ color: '#fff', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 10 }}>
              Ready to Get Started?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: 520 }}>
              Speak to our team for system design, installation, or ongoing service support.
            </p>
          </div>
          <div className="cta-banner-actions">
            <Link to="/contact" className="btn-primary" style={{ background: '#fff', color: 'var(--primary)' }}>
              Contact Support <ArrowRight size={16} />
            </Link>
            <Link to="/repair-service" className="btn-ghost">
              Request Repair <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
