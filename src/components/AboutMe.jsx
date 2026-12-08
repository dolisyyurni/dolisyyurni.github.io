import React, { useState } from 'react';
import './AboutMe.css';
import catImage from './img/doli bulet.png'; 
import Timeline from './Timeline';
import CertificationsSection from './CertificationsSection';


import { FaGraduationCap, FaBuilding, FaUniversity, FaChalkboardTeacher, FaFlagCheckered } from 'react-icons/fa'; // Íconos de educación

const AboutMe = () => {
  const [activeSection, setActiveSection] = useState('tech-stack'); 

  return (
    <div className="about-me-container">
      <div className="education-section">
        <Timeline />
      </div>
      <div>
        <CertificationsSection />
      </div>
    </div>
  );
};

export default AboutMe;
