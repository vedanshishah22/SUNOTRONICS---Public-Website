import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, CheckCircle, MessageSquare, Search, FileText,
  ThumbsUp, Settings, PackageCheck, CreditCard, PhoneCall, Bell, Wrench
} from 'lucide-react'
import './RepairService.css'

const workflowSteps = [
  {
    icon: <MessageSquare size={32} />,
    color: '#003366',
    title: 'Easy Registration',
    desc: 'Reach out via phone, text, or our digital portal to instantly log your service request.',
  },
  {
    icon: <Search size={32} />,
    color: '#004a99',
    title: 'Rapid Assignment',
    desc: 'A dedicated engineer is immediately assigned and scheduled based on your priority and convenience.',
  },
  {
    icon: <Settings size={32} />,
    color: '#00acc1',
    title: 'Comprehensive Diagnosis',
    desc: 'Our certified technicians visit you to safely diagnose the unit and pinpoint the exact issue.',
  },
  {
    icon: <FileText size={32} />,
    color: '#007c91',
    title: 'Transparent Estimate',
    desc: 'You receive a clear, upfront cost breakdown detailing the fix with absolutely zero hidden fees.',
  },
  {
    icon: <ThumbsUp size={32} />,
    color: '#26c6da',
    title: 'Customer Approval',
    desc: 'We pause the process completely. We only start the repair once you give us the green light.',
  },
  {
    icon: <Wrench size={32} />,
    color: '#f5a623',
    title: 'Precision Repair',
    desc: 'Using genuine certified spares, our workshop restores your system back to perfect health.',
  },
  {
    icon: <CheckCircle size={32} />,
    color: '#001a33',
    title: 'Quality Assurance',
    desc: 'The repaired unit undergoes rigorous load testing to guarantee reliable, long-term stability.',
  },
  {
    icon: <PackageCheck size={32} />,
    color: '#003366',
    title: 'Delivery & Closure',
    desc: 'The system is safely reinstalled at your site, closing the loop only when you are 100% satisfied.',
  },
]

const capabilities = [
  { icon: <PhoneCall size={20} />, title: 'Voice & Text Complaint Logging', desc: 'Multi-channel complaint intake via phone or written request.', color: '#003366' },
  { icon: <Bell size={20} />, title: 'Priority-Based Handling', desc: 'Complaints classified by urgency — critical, high, normal.', color: '#004a99' },
  { icon: <CheckCircle size={20} />, title: 'AMC Eligibility Detection', desc: 'Automatic check against active AMC contracts before billing.', color: '#00acc1' },
  { icon: <PackageCheck size={20} />, title: 'Spare Parts Tracking', desc: 'Real-time spare availability tracking and procurement coordination.', color: '#007c91' },
  { icon: <ThumbsUp size={20} />, title: 'Approval Workflows', desc: 'Formal estimation approval before any chargeable repair work.', color: '#003366' },
  { icon: <Bell size={20} />, title: 'Follow-Up Reminders', desc: 'Automated follow-up scheduling for pending job closure.', color: '#004a99' },
  { icon: <Search size={20} />, title: 'Service History Visibility', desc: 'Complete service records for every customer asset maintained.', color: '#00acc1' },
  { icon: <FileText size={20} />, title: 'Billing Support', desc: 'Structured invoice generation with payment tracking.', color: '#f5a623' },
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

          <div className="workflow-snake-grid">
            {workflowSteps.map((step, i) => (
              <motion.div
                key={i}
                className="wf-shape-card-wrapper"
                style={{ '--card-color': step.color }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                {/* The colored background shape that acts as border and arrow */}
                <div className="wf-shape-backdrop">
                  <div className="wf-backdrop-arrow"></div>
                </div>
                
                {/* The white content card on top */}
                <div className="wf-content-card">
                  <div className="wf-icon-box">
                    {step.icon}
                  </div>
                  <h3 className="wf-card-title">{step.title}</h3>
                  <p className="wf-card-desc">{step.desc}</p>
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
          <div className="cap-feature-grid">
            {capabilities.map((cap, i) => (
              <motion.div
                key={i}
                className="cap-feature-row"
                style={{ '--cap-color': cap.color }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <div className="cap-feature-icon">
                  {cap.icon}
                </div>
                <div className="cap-feature-body">
                  <h4 className="cap-feature-title">{cap.title}</h4>
                  <p className="cap-feature-desc">{cap.desc}</p>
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
