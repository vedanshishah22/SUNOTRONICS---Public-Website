import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, ArrowRight } from 'lucide-react'

const contactInfo = [
  {
    icon: <Phone size={22} />,
    title: 'Phone',
    details: ['079-27490373'],
    action: { label: 'Call Us', href: 'tel:07927490373' },
  },
  {
    icon: <Mail size={22} />,
    title: 'Email',
    details: ['info@sunotronics.co.in'],
    action: { label: 'Send Email', href: 'mailto:info@sunotronics.co.in' },
  },
  {
    icon: <MapPin size={22} />,
    title: 'Address',
    details: ['3rd Floor, Moonlight Complex', 'Near Gurukul Tower', 'Ahmedabad - 380052'],
  },
  {
    icon: <Clock size={22} />,
    title: 'Business Hours',
    details: ['Mon–Sat: 9:30 AM – 6:30 PM', 'Sun: Closed'],
  },
]

const enquiryTypes = [
  'General Enquiry',
  'Request Service',
  'Request Installation',
  'AMC Services',
  'Product Information',
  'Partnership / Collaboration',
  'Technical Support',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', org: '', phone: '', email: '', type: '', message: '' })

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label" style={{ color: 'var(--accent-light)' }}>Contact Us</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', fontWeight: 900, color: '#fff', margin: '16px 0 20px', lineHeight: 1.1 }}>
              Let's Work <span style={{ color: 'var(--accent-light)' }}>Together</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 560, lineHeight: 1.8 }}>
              Reach out for service requests, product enquiries or installation support. Our team will respond promptly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section bg-light">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 48, alignItems: 'start' }}>

            {/* Left: Contact Info */}
            <div>
              <span className="section-label">Get in Touch</span>
              <h2 className="section-title" style={{ fontSize: '1.8rem' }}>Contact <span className="highlight">Information</span></h2>
              <div className="divider" />
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 36, fontSize: '0.95rem' }}>
                We\'re available Monday through Saturday during business hours. For urgent service support, call us directly.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                {contactInfo.map((info, i) => (
                  <motion.div
                    key={i}
                    style={{
                      display: 'flex',
                      gap: 20,
                      alignItems: 'flex-start',
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="icon-circle icon-circle-primary" style={{ width: 42, height: 42, flexShrink: 0, background: 'rgba(0,51,102,0.05)', border: 'none', color: 'var(--primary)' }}>
                      {info.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{info.title}</div>
                      {info.details.map((d, di) => (
                        <div key={di} style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{d}</div>
                      ))}
                      {info.action && (
                        <a
                          href={info.action.href}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 10, fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-dark)', textDecoration: 'none' }}
                          className="hover-arrow"
                        >
                          {info.action.label} <ArrowRight size={14} />
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <motion.div
              style={{ background: '#fff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '40px', boxShadow: 'var(--shadow-md)' }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(0,172,193,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--accent-dark)' }}>
                    <CheckCircle size={36} />
                  </div>
                  <h3 style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: 12 }}>Message Received!</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                    Thank you for reaching out. Our team will contact you within 1 business day.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary"
                    style={{ marginTop: 24 }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <>
                  <h3 style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: 6 }}>
                    Send Us a Message
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: 28 }}>
                    Fill in the form below and we\'ll get back to you promptly.
                  </p>
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="grid-2" style={{ gap: 14 }}>
                      <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          className="form-input"
                          placeholder="Your name"
                          required
                          value={form.name}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Organisation</label>
                        <input
                          id="contact-org"
                          name="org"
                          type="text"
                          className="form-input"
                          placeholder="Company / Society name"
                          value={form.org}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="grid-2" style={{ gap: 14 }}>
                      <div className="form-group">
                        <label className="form-label">Phone Number *</label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          className="form-input"
                          placeholder="Your phone number"
                          required
                          value={form.phone}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          className="form-input"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Enquiry Type *</label>
                      <select
                        id="contact-type"
                        name="type"
                        className="form-select"
                        required
                        value={form.type}
                        onChange={handleChange}
                      >
                        <option value="">Select enquiry type</option>
                        {enquiryTypes.map((t, i) => <option key={i} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Message *</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        className="form-textarea"
                        placeholder="Describe your requirement or query..."
                        required
                        value={form.message}
                        onChange={handleChange}
                      />
                    </div>
                    <button type="submit" id="contact-submit" className="btn-primary" style={{ justifyContent: 'center', padding: '14px' }}>
                      Submit Enquiry <Send size={16} />
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section style={{ height: 450, background: 'var(--surface-2)', position: 'relative', overflow: 'hidden', borderTop: '1px solid var(--border)' }}>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column'
        }}>
          <iframe
            title="Sunotronics Location"
            width="100%"
            height="450"
            style={{ border: 0, display: 'block' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Sunotronics,Moonlight+Complex,+3rd+Floor,+Drive+In+Rd,+Near+Well+Ness+Hospital,+Nilmani+Society,+Memnagar,+Ahmedabad,+Gujarat+380052&output=embed"
          />
        </div>
      </section>
    </div>
  )
}
