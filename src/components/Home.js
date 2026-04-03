import React from 'react';
import './Home.css';

function Home() {
  const downloadCV = () => {

    const link = document.createElement('a');
    link.href = '/sonam Frontend_resume.pdf'; // ya '/CV.pdf'
    link.download = 'Sonam_Resume.pdf';
    link.click();
  };

 const handleLetsTalk = () => {
  window.location.href = 'https://www.linkedin.com/in/sonam-kumari-019928260/';
};

  return (
    <section className="home">
      <div className="home-container">
        <div className="home-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span >Sonam</span>
            </h1>
            <p className="hero-subtitle">
              A passionate Full Stack Developer creating amazing web experiences
            </p>
            <p className="hero-description">
              I specialize in building responsive, user-friendly applications with modern technologies.
              Let's create something extraordinary together!
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={downloadCV}>Download CV</button>
              <button className="btn btn-secondary" onClick={handleLetsTalk}>
                Let's Talk
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="avatar">
              <div className="avatar-placeholder">
                
                <span>👩‍💻</span>
              </div>
            </div>
          </div>
        </div>

        <div className="skills-section">
          <h2>Skills & Technologies</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-icon">⚛️</div>
              <h3>React</h3>
              <p>Modern UI Development</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">🟨</div>
              <h3>JavaScript</h3>
              <p>Core Web Technology</p>
            </div>
             <div className="skill-card">
              <div className="skill-icon">🌐</div>
              <h3>HTML</h3>
              <p>Core Web Technology</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">🎨</div>
              <h3>CSS/Tailwind</h3>
              <p>Beautiful Styling</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">🟦</div>
              <h3>Node.js</h3>
              <p>Backend Development</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">🗄️</div>
              <h3>Database</h3>
              <p>MongoDB & MySQL</p>
            </div>
             <div className="skill-card">
              <div className="skill-icon">🌐</div>
              <h3>Express</h3>
              <p>Backend Development</p>
            </div>
             <div className="skill-card">
              <div className="skill-icon">☕</div>
              <h3>Java</h3>
              <p>Programming Language</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">🚀</div>
              <h3>Deployment</h3>
              <p>Cloud & DevOps</p>
            </div>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat">
            <h3>4+</h3>
            <p>Projects Completed</p>
          </div>
          
          <div className="stat">
            <h3>2+</h3>
            <p>Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
