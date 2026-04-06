import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, CheckCircle, MessageSquare, Search, FileText,
  ThumbsUp, Settings, PackageCheck, CreditCard, PhoneCall, Bell
} from 'lucide-react'
import './RepairService.css'

const workflowSteps = [
  {
    icon: <MessageSquare size={22} />,
    num: '01',
    title: 'Complaint Registration',
    desc: 'Customers log service requests via voice call or text. Each complaint is assigned a unique tracking ID immediately.',
  },
  {
    icon: <Search size={22} />,
    num: '02',
    title: 'Service Request Tracking',
    desc: 'The request is logged in the service management system with priority classification and engineer assignment.',
  },
  {
    icon: <Settings size={22} />,
    num: '03',
    title: 'Repair Evaluation',
    desc: 'Certified technicians perform a comprehensive fault diagnosis and document their findings with full transparency.',
  },
  {
    icon: <FileText size={22} />,
    num: '04',
    title: 'Estimation & Approval',
    desc: 'An itemised cost estimate is shared with the customer for approval before any repair work commences.',
  },
  {
    icon: <PackageCheck size={22} />,
    num: '05',
    title: 'Repair & Spare Tracking',
    desc: 'The technician executes repairs using quality-verified spares with real-time spare availability tracking.',
  },
  {
    icon: <Settings size={22} />,
    num: '06',
    title: 'Installation Scheduling',
    desc: 'When hardware returns from service, a reinstallation visit is scheduled at customer convenience.',
  },
  {
    icon: <CreditCard size={22} />,
    num: '07',
    title: 'Billing & Payment',
    desc: 'A detailed service invoice is generated with billing support for AMC-covered and out-of-warranty units.',
  },
  {
    icon: <CheckCircle size={22} />,
    num: '08',
    title: 'Closure Confirmation',
    desc: 'Service is closed only after customer confirmation. Service history is updated for future reference.',
  },
]

const capabilities = [
  { icon: <PhoneCall size={18} />, title: 'Voice & Text Complaint Logging', desc: 'Multi-channel complaint intake via phone or written request.' },
  { icon: <Bell size={18} />, title: 'Priority-Based Handling', desc: 'Complaints classified by urgency — critical, high, normal.' },
  { icon: <CheckCircle size={18} />, title: 'AMC Eligibility Detection', desc: 'Automatic check against active AMC contracts before billing.' },
  { icon: <PackageCheck size={18} />, title: 'Spare Parts Tracking', desc: 'Real-time spare availability tracking and procurement coordination.' },
  { icon: <ThumbsUp size={18} />, title: 'Approval Workflows', desc: 'Formal estimation approval before any chargeable repair work.' },
  { icon: <Bell size={18} />, title: 'Follow-Up Reminders', desc: 'Automated follow-up scheduling for pending job closure.' },
  { icon: <Search size={18} />, title: 'Service History Visibility', desc: 'Complete service records for every customer asset maintained.' },
  { icon: <FileText size={18} />, title: 'Billing Support', desc: 'Structured invoice generation with payment tracking.' },
]

export default function RepairService() {
  return (
    <div className="repair-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label" style={{ color: 'var(--accent-light)' }}>Repair & Service System</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', fontWeight: 900, color: '#fff', margin: '16px 0 20px', lineHeight: 1.1 }}>
              Structured Service <br /><span style={{ color: 'var(--accent-light)' }}>Lifecycle Management</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 560, lineHeight: 1.8 }}>
              Every service request is tracked transparently from complaint registration to closure — ensuring customers stay informed at every stage.
            </p>
            <div style={{ display: 'flex', gap: 14, marginTop: 28, flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn-primary">Register a Complaint <ArrowRight size={16} /></Link>
              <Link to="/support" className="btn-ghost">Customer Support</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="section bg-white">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto 64px' }}>
            <span className="section-label">How It Works</span>
            <h2 className="section-title">The 8-Step Service <span className="highlight">Workflow</span></h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              Sunotronics operates a structured repair and service management process designed to ensure transparency, faster response time and reliable support.
            </p>
          </div>

          <div className="workflow-detailed">
            <div className="workflow-connector-line" />
            {workflowSteps.map((step, i) => (
              <motion.div
                key={i}
                className={`workflow-detail-item ${i % 2 === 0 ? 'flow-left' : 'flow-right'}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="workflow-detail-card">
                  <div className="workflow-detail-num">{step.num}</div>
                  <div className="workflow-detail-icon">{step.icon}</div>
                  <h3 className="workflow-detail-title">{step.title}</h3>
                  <p className="workflow-detail-desc">{step.desc}</p>
                </div>
                <div className="workflow-detail-dot">
                  <div className="workflow-dot-inner" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="section-label">System Capabilities</span>
            <h2 className="section-title">What Our Service System <span className="highlight">Supports</span></h2>
          </div>
          <div className="grid-4">
            {capabilities.map((cap, i) => (
              <motion.div
                key={i}
                className="cap-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="icon-circle icon-circle-primary" style={{ width: 48, height: 48, marginBottom: 16 }}>
                  {cap.icon}
                </div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>{cap.title}</h4>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{cap.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm bg-gradient">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontWeight: 800, fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: 16 }}>
            Need Service Support?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
            Contact our service team to register a complaint or schedule an engineer visit.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary" style={{ background: '#fff', color: 'var(--primary)' }}>
              Contact Support <ArrowRight size={16} />
            </Link>
            <Link to="/support" className="btn-ghost">View Support Options</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
