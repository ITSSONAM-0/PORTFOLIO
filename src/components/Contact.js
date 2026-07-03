import React, { useState } from 'react';
import './Contact.css';

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/ITSSONAM-0', icon: '🐙', desc: 'See my code' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sonam-kumari-019928260/', icon: '💼', desc: 'Connect professionally' },
  { label: 'Twitter', href: 'https://x.com/Sonamk31553269', icon: '🐦', desc: 'Say hello' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/ITSSONAM/', icon: '🧩', desc: 'DSA practice' },
  { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/kumarisonam24129', icon: '💻', desc: 'Code challenges' },
];

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [focused, setFocused] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Name is required';
    if (!formData.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Invalid email';
    if (!formData.message.trim()) e.message = 'Message cannot be empty';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setLoading(false);
      setTimeout(() => setSubmitted(false), 6000);
    }, 1200);
  };

  const charCount = formData.message.length;

  return (
    <section className="contact">
      <div className="contact-orb contact-orb-1" />
      <div className="contact-orb contact-orb-2" />

      <div className="contact-container">

        {/* Header */}
        <div className="contact-header">
          <span className="section-tag">Let's Connect</span>
          <h1>Get In <span className="gradient-text">Touch</span></h1>
          <p>Have a project in mind? Let's build something great together.</p>
        </div>

        <div className="contact-grid">

          {/* Left: Info */}
          <div className="contact-info-panel">

            {/* Info Cards */}
            <div className="contact-info-cards">
              {[
                { icon: '📧', label: 'Email', value: 'kumarisonam24129@gmail.com', href: 'mailto:kumarisonam24129@gmail.com', action: 'Send Email' },
                { icon: '📱', label: 'Phone', value: '+91 9523234365', href: 'tel:+919523234365', action: 'Call Me' },
                { icon: '📍', label: 'Location', value: 'India', href: null, action: null },
              ].map((info, i) => (
                <div key={i} className="contact-info-card">
                  <div className="contact-info-icon">{info.icon}</div>
                  <div className="contact-info-body">
                    <p className="contact-info-label">{info.label}</p>
                    {info.href
                      ? <a href={info.href} className="contact-info-value link">{info.value}</a>
                      : <span className="contact-info-value">{info.value}</span>
                    }
                  </div>
                  {info.action && info.href && (
                    <a href={info.href} className="contact-info-action">{info.action} →</a>
                  )}
                </div>
              ))}
            </div>

            {/* Availability */}
            <div className="availability-card">
              <div className="avail-indicator">
                <span className="avail-dot" />
                Available for Work
              </div>
              <p>I'm currently open to freelance projects and full-time opportunities!</p>
            </div>

            {/* Socials */}
            <div className="socials-panel">
              <h3>Find Me On</h3>
              <div className="socials-grid">
                {SOCIALS.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="social-card">
                    <span className="social-card-icon">{s.icon}</span>
                    <div>
                      <strong>{s.label}</strong>
                      <span>{s.desc}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact-form-panel">
            {submitted && (
              <div className="success-toast">
                <span className="success-icon">✓</span>
                <div>
                  <strong>Message Sent!</strong>
                  <p>I'll get back to you within 24 hours.</p>
                </div>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className={`form-group ${focused === 'name' ? 'focused' : ''} ${errors.name ? 'error' : ''}`}>
                  <label htmlFor="contact-name">Your Name *</label>
                  <div className="input-wrapper">
                    <span className="input-icon">👤</span>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused('')}
                      placeholder="Sonam Kumari"
                      autoComplete="name"
                    />
                  </div>
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className={`form-group ${focused === 'email' ? 'focused' : ''} ${errors.email ? 'error' : ''}`}>
                  <label htmlFor="contact-email">Your Email *</label>
                  <div className="input-wrapper">
                    <span className="input-icon">📧</span>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused('')}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </div>
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className={`form-group ${focused === 'subject' ? 'focused' : ''}`}>
                <label htmlFor="contact-subject">Subject</label>
                <div className="input-wrapper">
                  <span className="input-icon">📌</span>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocused('subject')}
                    onBlur={() => setFocused('')}
                    placeholder="Project inquiry, collaboration..."
                  />
                </div>
              </div>

              <div className={`form-group ${focused === 'message' ? 'focused' : ''} ${errors.message ? 'error' : ''}`}>
                <label htmlFor="contact-message">
                  Message *
                  <span className="char-count">{charCount}/500</span>
                </label>
                <div className="input-wrapper">
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused('')}
                    placeholder="Tell me about your project, idea, or just say hello!"
                    rows="6"
                    maxLength="500"
                  />
                </div>
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className={`submit-btn ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? (
                  <><span className="spinner" /> Sending...</>
                ) : (
                  <><span>🚀</span> Send Message</>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
