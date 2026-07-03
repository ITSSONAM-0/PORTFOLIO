import React, { useState, useEffect, useRef } from 'react';
import './Home.css';

/* ── Typing Effect Hook ─────────────────────────────── */
function useTypingEffect(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx(i => (i + 1) % words.length);
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

/* ── Particle Canvas ────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let W, H;

    const particles = [];
    const COUNT = 60;

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }

    function init() {
      resize();
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 2 + 0.5,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          alpha: Math.random() * 0.5 + 0.1,
          color: Math.random() > 0.5 ? '124,58,237' : '6,182,212',
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(124,58,237,${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    }

    init();
    draw();
    window.addEventListener('resize', init);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', init);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}

/* ── Animated Counter ───────────────────────────────── */
function Counter({ end, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const duration = 1500;
        const step = end / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    }, { threshold: 0.5 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ── Skill Card with Progress Bar ──────────────────── */
function SkillCard({ icon, name, desc, progress, color }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setWidth(progress), 200);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [progress]);

  return (
    <div className="skill-card" ref={ref}>
      <div className="skill-card-top">
        <div className="skill-icon" style={{ '--color': color }}>{icon}</div>
        <div className="skill-info">
          <h3>{name}</h3>
          <p>{desc}</p>
        </div>
        <span className="skill-percent">{progress}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className="skill-bar-fill"
          style={{ width: `${width}%`, background: color || 'var(--gradient-primary)' }}
        />
      </div>
    </div>
  );
}

/* ── Home Component ─────────────────────────────────── */
function Home() {
  const typedText = useTypingEffect([
    'Full Stack Developer',
    'React Specialist',
    'UI/UX Enthusiast',
    'Problem Solver',
    'MERN STACK Developer',
  ]);

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/sonam Frontend_resume.pdf';
    link.download = 'Sonam_Resume.pdf';
    link.click();
  };

  const handleLetsTalk = () => {
    window.open('https://www.linkedin.com/in/sonam-kumari-019928260/', '_blank');
  };

  const skills = [
    { icon: '⚛️', name: 'React', desc: 'Modern UI Development', progress: 90, color: 'linear-gradient(90deg,#61dafb,#0088cc)' },
    { icon: '🟨', name: 'JavaScript', desc: 'Core Web Technology', progress: 88, color: 'linear-gradient(90deg,#f7df1e,#f0a500)' },
    { icon: '🌐', name: 'HTML / CSS', desc: 'Structure & Styling', progress: 95, color: 'linear-gradient(90deg,#e34f26,#264de4)' },
    { icon: '🎨', name: 'Tailwind CSS', desc: 'Utility-first Styling', progress: 82, color: 'linear-gradient(90deg,#38bdf8,#0ea5e9)' },
    { icon: '🟦', name: 'Node.js', desc: 'Backend Development', progress: 80, color: 'linear-gradient(90deg,#68a063,#3c873a)' },
    { icon: '🗄️', name: 'MongoDB', desc: 'NoSQL Database', progress: 78, color: 'linear-gradient(90deg,#4db33d,#23d160)' },
    { icon: '🔷', name: 'Express.js', desc: 'REST API Design', progress: 80, color: 'linear-gradient(90deg,#7c3aed,#a78bfa)' },
    { icon: '☕', name: 'Java', desc: 'OOP & DSA', progress: 72, color: 'linear-gradient(90deg,#f89820,#e76f00)' },
    { icon: '🚀', name: 'Deployment', desc: 'Vercel & GitHub CI', progress: 85, color: 'linear-gradient(90deg,#06b6d4,#0891b2)' },
  ];

  return (
    <section className="home">
      <ParticleCanvas />

      {/* Glow orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="home-container">

        {/* ── Hero ── */}
        <div className="hero-section">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-dot" />
              Available for opportunities
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Sonam</span>
              <br />
              <span className="hero-typed">
                {typedText}<span className="cursor">|</span>
              </span>
            </h1>

            <p className="hero-description">
              A passionate developer crafting <strong>beautiful</strong>, performant web
              applications with modern technologies. Let's build something extraordinary together!
            </p>

            <div className="hero-buttons">
              <button className="btn-primary" onClick={downloadCV}>
                <span>⬇</span> Download CV
              </button>
              <button className="btn-secondary" onClick={handleLetsTalk}>
                <span>💬</span> Let's Talk
              </button>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/ITSSONAM-0" target="_blank" rel="noopener noreferrer" className="social-chip">
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/sonam-kumari-019928260/" target="_blank" rel="noopener noreferrer" className="social-chip">
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
              <a href="https://leetcode.com/u/ITSSONAM/" target="_blank" rel="noopener noreferrer" className="social-chip">
                🧩 LeetCode
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="avatar-ring">
              <div className="avatar-ring-inner">
                <div className="avatar-content">
                  <span className="avatar-emoji">👩‍💻</span>
                </div>
              </div>
              {/* Orbit dots */}
              <div className="orbit orbit-1">
                <div className="orbit-dot" style={{ '--color': '#7c3aed' }}>⚛️</div>
              </div>
              <div className="orbit orbit-2">
                <div className="orbit-dot" style={{ '--color': '#06b6d4' }}>🟨</div>
              </div>
              <div className="orbit orbit-3">
                <div className="orbit-dot" style={{ '--color': '#ec4899' }}>🗄️</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="stats-row">
          {[
            { num: 6, suf: '+', label: 'Projects Built' },
            { num: 4, suf: '+', label: 'Years Coding' },
            { num: 9, suf: '', label: 'Technologies' },
            { num: 100, suf: '%', label: 'Dedication' },
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <h3 className="gradient-text"><Counter end={s.num} suffix={s.suf} /></h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>

        {/* ── Skills ── */}
        <div className="skills-section">
          <div className="section-header">
            <h2>Skills <span className="gradient-text">&amp; Technologies</span></h2>
            <p>Technologies I work with daily</p>
          </div>
          <div className="skills-grid">
            {skills.map((s, i) => (
              <SkillCard key={i} {...s} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;
