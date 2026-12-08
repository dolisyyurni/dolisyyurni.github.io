import React, { useState, useEffect } from 'react';
import './Header.css'; 

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('.page-section');
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { threshold: [0.2, 0.45, 0.7] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`} aria-label="Navigasi utama">
        <ul>
          {[
            ['home', 'Home'], ['aboutme', 'About Me'], ['portfolio', 'Portfolio'],
            ['blog', 'Blog'], ['contact', 'Contact'],
          ].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={activeSection === id ? 'active' : ''}
                aria-current={activeSection === id ? 'location' : undefined}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      
      
    
    </header>
  );
};

export default Header;
