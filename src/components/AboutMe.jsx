import { SKILL_GROUPS } from "../data/portfolioData";
import CertificationsSection from "./CertificationsSection";
import Reveal from "./Reveal";
import Timeline from "./Timeline";
import "./AboutMe.css";

const AboutMe = () => {
  return (
    <div className="about-me-container">
      {/* 01 / Horizontal Leadership & Volunteer Timeline */}
      <div className="leadership-section">
        <Timeline />
      </div>

      {/* 02 / Compact Horizontal Toolkit */}
      <section className="skills-section" aria-labelledby="skills-heading">
        <Reveal variant="fade-up" className="skills-head">
          <span className="editorial-kicker">02 / Capabilities</span>
          <h2 id="skills-heading" className="skills-title">
            Technical &amp; <em>Creative</em> Toolkit
          </h2>
        </Reveal>

        <Reveal variant="fade-left" delay={70} className="skills-strip-wrap">
          <div className="skills-horizontal-grid">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="skill-col">
                <h3 className="skill-col-label">{group.label}</h3>
                <ul className="skill-tag-list">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 03 / Verified Certification */}
      <div className="certifications-wrapper">
        <CertificationsSection />
      </div>
    </div>
  );
};

export default AboutMe;
