import CertificationsSection from "./CertificationsSection";
import Timeline from "./Timeline";
import "./AboutMe.css";

const AboutMe = () => {
  return (
    <div className="about-me-container">
      <div className="leadership-section">
        <Timeline />
      </div>

      <div className="certifications-wrapper">
        <CertificationsSection />
      </div>
    </div>
  );
};

export default AboutMe;
