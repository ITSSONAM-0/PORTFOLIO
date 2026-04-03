import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'projects':
        return <Projects />;
      case 'contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="main-content">
        {renderSection()}
      </main>
      <footer className="footer">
        <p>&copy; 2026sonam kumari. All rights reserved.</p>
        <div className="text-center md:text-right">
            <a href="mailto:kumarisonam24129@gmail.com" >
              kumarisonam24129@gmail.com
            </a>
          </div>
      </footer>
    </div>
  );
}

export default App;
