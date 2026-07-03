import React, { useState } from 'react';
import './Projects.css';

const projectsData = [
  {
    id: 1,
    title: 'Video Conference App',
    description: 'Real-time video conferencing platform with room creation, screen sharing, and chat built with WebRTC.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'WebRTC'],
    link: 'https://videoappfrontend-xi.vercel.app/',
    github: 'https://github.com/ITSSONAM-0',
    category: 'fullstack',
    featured: true,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    emoji: '📹',
  },
  {
    id: 2,
    title: 'ChatApp',
    description: 'Real-time chat application with Socket.io, user authentication, private and group messaging.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    link: 'https://chatapp-xi-eight.vercel.app/',
    github: 'https://github.com/ITSSONAM-0',
    category: 'fullstack',
    featured: true,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    emoji: '💬',
  },
  {
    id: 3,
    title: 'Food Delivery App',
    description: 'Full-stack food delivery platform with restaurant listings, cart management, and order tracking.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    link: 'https://github.com/ITSSONAM-0/frontend_food',
    github: 'https://github.com/ITSSONAM-0/frontend_food',
    category: 'fullstack',
    featured: false,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    emoji: '🍔',
  },
  {
    id: 4,
    title: 'Blood Donation Website',
    description: 'Community platform connecting blood donors with recipients, with real-time availability tracking.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    link: 'https://blood-donationfrontend.vercel.app/',
    github: 'https://github.com/ITSSONAM-0',
    category: 'fullstack',
    featured: true,
    gradient: 'linear-gradient(135deg, #f83600 0%, #f9d423 100%)',
    emoji: '🩸',
  },
  {
    id: 5,
    title: 'Hotel Management System',
    description: 'Complete hotel management system with booking, room management, and billing features.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    link: 'https://github.com/ITSSONAM-0/Hotel_Management_system',
    github: 'https://github.com/ITSSONAM-0/Hotel_Management_system',
    category: 'fullstack',
    featured: false,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    emoji: '🏨',
  },
  {
    id: 6,
    title: 'Financial Dashboard',
    description: 'Interactive financial analytics dashboard with charts, portfolio tracking, and data visualization.',
    tech: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
    link: 'https://financial-dashboard-three-xi.vercel.app/',
    github: 'https://github.com/ITSSONAM-0',
    category: 'frontend',
    featured: true,
    gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    emoji: '📊',
  },
];

const FILTERS = ['All', 'Featured', 'Fullstack', 'Frontend'];

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  const isGithub = project.link.includes('github.com');

  return (
    <div
      className={`project-card ${hovered ? 'hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ '--card-delay': `${index * 60}ms` }}
    >
      {/* Card Background */}
      <div
        className="project-bg"
        style={{ background: project.gradient }}
      />
      <div className="project-bg-overlay" />

      {/* Emoji Icon */}
      <div className="project-emoji">{project.emoji}</div>

      {/* Featured Badge */}
      {project.featured && (
        <div className="project-featured-badge">⭐ Featured</div>
      )}

      {/* Content */}
      <div className="project-content">
        <div className="project-tech">
          {project.tech.map((t, i) => (
            <span key={i} className="tech-pill">{t}</span>
          ))}
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-actions">
          <a
            href={project.link}
            className="project-btn project-btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {isGithub ? '📂 View Code' : '🚀 Live Demo'}
          </a>
          <a
            href={project.github}
            className="project-btn project-btn-ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
            </svg>
            Code
          </a>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = projectsData.filter(p => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Featured') return p.featured;
    if (activeFilter === 'Fullstack') return p.category === 'fullstack';
    if (activeFilter === 'Frontend') return p.category === 'frontend';
    return true;
  });

  return (
    <section className="projects">
      <div className="projects-orb projects-orb-1" />
      <div className="projects-orb projects-orb-2" />

      <div className="projects-container">

        {/* Header */}
        <div className="projects-header">
          <span className="section-tag">Portfolio</span>
          <h1>My <span className="gradient-text">Projects</span></h1>
          <p>Showcasing real-world applications I've built from scratch</p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-tab ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
              {activeFilter === f && <span className="filter-tab-dot" />}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="projects-count">
          Showing <strong>{filtered.length}</strong> project{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Grid */}
        <div className="projects-grid">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="github-cta">
          <p>Want to see more? Check out my GitHub for all projects!</p>
          <a
            href="https://github.com/ITSSONAM-0"
            target="_blank"
            rel="noopener noreferrer"
            className="github-cta-btn"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
            </svg>
            View All on GitHub
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;
