import React, { useEffect, useRef, useState } from 'react';
import './About.css';

/* ── Intersection Observer Hook ─── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function RevealBox({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal-box ${visible ? 'revealed' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function About() {
  const timeline = [
    {
      year: '2022',
      title: 'Started the Journey',
      desc: 'Discovered web development — learned HTML, CSS & JavaScript fundamentals',
      icon: '🌱',
      color: '#22c55e',
    },
    {
      year: '2023',
      title: 'Mastered React & Frontend',
      desc: 'Built production-ready UIs with React, Tailwind CSS, and modern tooling',
      icon: '⚛️',
      color: '#61dafb',
    },
    {
      year: '2024',
      title: 'Expanded to Full Stack',
      desc: 'Learned Node.js, Express, MongoDB — started building complete applications',
      icon: '🔗',
      color: '#7c3aed',
    },
    {
      year: '2025',
      title: 'Building Real-World Apps',
      desc: 'Deployed multiple projects to production — video conferencing, chat, dashboards',
      icon: '🚀',
      color: '#06b6d4',
    },
  ];

  const qualities = [
    { icon: '⚡', title: 'Fast Learner', desc: 'I absorb new tech quickly and ship features without delay', color: '#f59e0b' },
    { icon: '🎨', title: 'Design Eye', desc: 'I care about pixel-perfect UI and delightful user experiences', color: '#ec4899' },
    { icon: '🔧', title: 'Problem Solver', desc: 'I break down complex problems into elegant solutions', color: '#7c3aed' },
    { icon: '📚', title: 'Continuous Learner', desc: 'Always updating skills with the latest industry trends', color: '#06b6d4' },
    { icon: '💬', title: 'Clear Communicator', desc: 'Regular updates and transparent collaboration on every project', color: '#22c55e' },
    { icon: '💪', title: 'Reliable', desc: 'Consistent quality, deadlines met, and dedication guaranteed', color: '#f97316' },
  ];

  return (
    <section className="about">
      <div className="about-orb about-orb-1" />
      <div className="about-orb about-orb-2" />

      <div className="about-container">

        {/* ── Header ── */}
        <RevealBox className="about-header">
          <span className="section-tag">Who Am I</span>
          <h1>About <span className="gradient-text">Me</span></h1>
          <div className="header-line" />
          <p className="header-sub">
            Passionate developer. Relentless learner. Creative problem-solver.
          </p>
        </RevealBox>

        {/* ── Bio + Highlights ── */}
        <div className="about-bio-section">
          <RevealBox delay={100} className="about-bio-text">
            <h2>My Story</h2>
            <p>
              I'm a <strong>full-stack developer</strong> who loves building beautiful, high-performance
              web apps. My journey started out of pure curiosity about how the internet works —
              and it turned into a full-blown passion.
            </p>
            <p>
              I specialize in the <strong>MERN stack</strong> — React on the frontend, Node.js + Express
              on the backend, and MongoDB for data. I take pride in writing clean, maintainable code
              and crafting interfaces that users genuinely enjoy.
            </p>
            <p>
              When I'm not coding, I'm exploring new technologies, solving DSA problems on LeetCode,
              or contributing to open-source projects.
            </p>

            <div className="about-highlights">
              {[
                { icon: '🎯', label: 'Mission', desc: 'Web solutions that make a real difference' },
                { icon: '💡', label: 'Vision', desc: 'Expert in modern full-stack development' },
                { icon: '🚀', label: 'Goal', desc: 'Build products that solve real problems' },
              ].map((h, i) => (
                <div key={i} className="highlight-chip">
                  <span className="chip-icon">{h.icon}</span>
                  <div>
                    <strong>{h.label}</strong>
                    <span>{h.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </RevealBox>

          {/* ── Info Card ── */}
          <RevealBox delay={200} className="about-info-card">
            <div className="info-avatar">
              <span>👩‍💻</span>
              <div className="info-avatar-glow" />
            </div>
            <div className="info-list">
              {[
                { label: 'Name', value: 'Sonam Kumari' },
                { label: 'Role', value: 'Full Stack Developer' },
                { label: 'Focus', value: 'MERN Stack' },
                { label: 'Email', value: 'kumarisonam24129@gmail.com', link: 'mailto:kumarisonam24129@gmail.com' },
                { label: 'GitHub', value: 'ITSSONAM-0', link: 'https://github.com/ITSSONAM-0' },
                { label: 'Status', value: '🟢 Open to Work' },
              ].map((item, i) => (
                <div key={i} className="info-row">
                  <span className="info-label">{item.label}</span>
                  {item.link
                    ? <a href={item.link} className="info-value link" target="_blank" rel="noopener noreferrer">{item.value}</a>
                    : <span className="info-value">{item.value}</span>
                  }
                </div>
              ))}
            </div>
          </RevealBox>
        </div>

        {/* ── Timeline ── */}
        <RevealBox delay={100} className="timeline-section">
          <div className="section-label">My Journey</div>
          <h2 className="section-title">How I <span className="gradient-text">Got Here</span></h2>

          <div className="timeline">
            {timeline.map((item, i) => (
              <div key={i} className="timeline-item" style={{ '--accent': item.color }}>
                <div className="timeline-icon">{item.icon}</div>
                <div className="timeline-line" />
                <div className="timeline-card">
                  <div className="timeline-year" style={{ color: item.color }}>{item.year}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealBox>

        {/* ── Qualities ── */}
        <RevealBox delay={100} className="qualities-section">
          <div className="section-label">Why Choose Me</div>
          <h2 className="section-title">What I <span className="gradient-text">Bring</span></h2>

          <div className="qualities-grid">
            {qualities.map((q, i) => (
              <RevealBox key={i} delay={i * 80} className="quality-card">
                <div className="quality-icon" style={{ '--qcolor': q.color }}>{q.icon}</div>
                <h3>{q.title}</h3>
                <p>{q.desc}</p>
              </RevealBox>
            ))}
          </div>
        </RevealBox>

      </div>
    </section>
  );
}

export default About;
