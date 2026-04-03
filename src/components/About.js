import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-header">
          <h1>About Me</h1>
          <div className="header-line"></div>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h2>Who Am I?</h2>
            <p>
              I'm a passionate full-stack developer with a love for creating beautiful and 
              functional web applications. With expertise in modern technologies like React, 
              Node.js, and databases, I bring ideas to life through clean, efficient code.
            </p>
            <p>
              My journey in web development started with a curiosity about how things work 
              on the internet. Since then, I've evolved into a developer who values both 
              aesthetics and functionality, always striving to create exceptional user experiences.
            </p>
            <p>
              I'm passionate about continuous learning and staying updated with the latest 
              technologies. I love collaborating with teams, solving complex problems, and 
              delivering high-quality solutions that exceed expectations.
            </p>

            <div className="about-highlights">
              <div className="highlight"> 
                <h3>🎯 Mission</h3>
                <p >To create web solutions that make a difference and delight users</p>
              </div>
              <div className="highlight">
                <h3>💡 Vision</h3>
                <p>To become a sought-after expert in modern web development</p>
              </div>
              <div className="highlight">
                <h3>🚀 Goal</h3>
                <p>To build innovative products that solve real-world problems</p>
              </div>
            </div>
          </div>

          <div className="about-journey">
            <h2>My Journey</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h3>Started Learning Web Development</h3>
                  <p>Began my journey with HTML, CSS, and JavaScript basics</p>
                  <span className="timeline-year">2022</span>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h3>Mastered React & Frontend</h3>
                  <p>Developed proficiency in React, Redux, and modern CSS</p>
                  <span className="timeline-year">2023</span>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h3>Expanded to Full Stack</h3>
                  <p>Learned Node.js, Express, MongoDB, and backend development</p>
                  <span className="timeline-year">2024</span>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h3>Building Production Apps</h3>
                  <p>Creating real-world projects and delivering professional solutions</p>
                  <span className="timeline-year">2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-features">
          <h2>Why Work With Me?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast learning</h3>
              <p>I learn new technologies quickly and apply them effectively</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Clean Design</h3>
              <p>Beautiful, intuitive interfaces that users love to interact with</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔧</div>
              <h3>Problem Solver</h3>
              <p>I approach challenges creatively and find optimal solutions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Always Learning</h3>
              <p>Continuously improving skills and staying updated with trends</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Communication</h3>
              <p>Clear communication and regular updates throughout the project</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💪</div>
              <h3>Reliable</h3>
              <p>You can count on me for consistent quality and dedication</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
