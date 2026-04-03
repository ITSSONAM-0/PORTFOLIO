import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      if (formData.name && formData.email && formData.message) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <section className="contact">
      <div className="contact-container">
        <div className="contact-header">
          <h1>Get In Touch</h1>
          <p>Let's create something amazing together</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📧</div>
              <h3>Email</h3>
              <p>kumarisonam24129@gmail.com</p>
              <a href="mailto:kumarisonam24129@gmail.com" className="info-link">Send Email</a>
            </div>

            <div className="info-card">
              <div className="info-icon">💼</div>
              <h3>LinkedIn</h3>
              <p>Connect with me professionally</p>
              <a href="https://www.linkedin.com/in/sonam-kumari-019928260/" target="_blank" rel="noopener noreferrer" className="info-link">
                Visit LinkedIn
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">💻</div>
              <h3>GitHub</h3>
              <p>Check out my projects</p>
              <a href="https://github.com/ITSSONAM-0" target="_blank" rel="noopener noreferrer" className="info-link">
                Visit GitHub
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">📱</div>
              <h3>Phone</h3>
              <p>(+91) 9523234365</p>
              <a href="tel:+919523234365" className="info-link">Call me</a>
            </div>
          </div>

          <div className="contact-form-wrapper">
            {submitted && (
              <div className="success-message">
                <p>✓ Message sent successfully! I'll get back to you soon.</p>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or just say hi..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        <div className="social-links">
          <a href="https://github.com/ITSSONAM-0" target="_blank" rel="noopener noreferrer" className="social-btn">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/sonam-kumari-019928260/" target="_blank" rel="noopener noreferrer" className="social-btn">
            LinkedIn
          </a>
          <a href="https://x.com/Sonamk31553269" target="_blank" rel="noopener noreferrer" className="social-btn">
            Twitter
          </a>
           <a href="https://leetcode.com/u/ITSSONAM/" target="_blank" rel="noopener noreferrer" className="social-btn">
            LeetCode
          </a>
          <a href="https://www.hackerrank.com/profile/kumarisonam24129" target="_blank" rel="noopener noreferrer" className="social-btn">
            Hackerrank
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
