import React, { useState } from 'react';
import './Projects.css';

function Projects() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'Video conference app',
      description: 'A full-stack video conferencing solution with React, Node.js, and MongoDB',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      link: 'https://videoappfrontend-xi.vercel.app/',
      bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 2,
      title: 'ChatApp',
      description: 'A real-time chat application with React and Node.js',
      tech: ['React', 'Node.js', 'MongoDB','Express'],
      link: 'https://chatapp-xi-eight.vercel.app/',
      bgGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      id: 3,
      title: 'food delivery app',
      description: 'A full-stack food delivery application with React, Node.js, and MongoDB',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      link: 'https://github.com/ITSSONAM-0/frontend_food',
      bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 4,
      title: 'Blood donation website',
      description: 'A full-stack food delivery application with React, Node.js, and MongoDB',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      link: 'https://blood-donationfrontend.vercel.app/',
      bgGradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      id: 5,
      title: 'Hotel Management system',
      description: 'A full-stack food delivery application with React, Node.js, and MongoDB',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      link: 'https://github.com/ITSSONAM-0/Hotel_Management_system',
      bgGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
     {
      id: 6,
      title: 'Financial dashboard',
      description: 'A full-stack food delivery application with React, Node.js, and MongoDB',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      link: 'https://financial-dashboard-three-xi.vercel.app/',
      bgGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }


  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tech: '',
    link: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (formData.title && formData.description) {
      const newProject = {
        id: projects.length + 1,
        title: formData.title,
        description: formData.description,
        tech: formData.tech ? formData.tech.split(',').map(t => t.trim()) : [],
        link: formData.link || '#',
        bgGradient: `linear-gradient(135deg, hsl(${Math.random() * 360}, 70%, 60%) 0%, hsl(${Math.random() * 360}, 70%, 60%) 100%)`
      };
      setProjects([...projects, newProject]);
      setFormData({ title: '', description: '', tech: '', link: '' });
      setShowForm(false);
    }
  };

  const handleDeleteProject = (id) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  return (
    <section className="projects">
      <div className="projects-container">
        <div className="projects-header">
          <h1>My Projects</h1>
          <p>Showcasing some of my best work and creativity</p>
          {/* <button 
            className="btn-add-project"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕ Close' : '+ Add Project'}
          </button> */}
        </div>

        {/* {showForm && (
          <div className="project-form-container">
            <form className="project-form" onSubmit={handleAddProject}>
              <div className="form-group">
                <input
                  type="text"
                  name="title"
                  placeholder="Project Title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="description"
                  placeholder="Project Description"
                  rows="4"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="tech"
                  placeholder="Technologies (comma separated: React, Node.js, etc)"
                  value={formData.tech}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <input
                  type="url"
                  name="link"
                  placeholder="Project Link (optional)"
                  value={formData.link}
                  onChange={handleInputChange}
                />
              </div>
              <button type="submit" className="btn-submit">Add Project</button>
            </form>
          </div>
        )} */}

        <div className="projects-grid">
          {projects.length === 0 ? (
            <div className="no-projects">
              <p>No projects yet. Add your first project!</p>
            </div>
          ) : (
            projects.map(project => (
              <div key={project.id} className="project-card" style={{ backgroundImage: project.bgGradient }}>
                <div className="project-overlay">
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    {project.tech.length > 0 && (
                      <div className="project-tech">
                        {project.tech.map((tech, idx) => (
                          <span key={idx} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    )}
                    <div className="project-actions">
                      <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                        View Project →
                      </a>
                      {/* <button 
                        className="project-delete"
                        onClick={() => handleDeleteProject(project.id)}
                        title="Delete project"
                      >
                        🗑️
                      </button> */}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default Projects;
