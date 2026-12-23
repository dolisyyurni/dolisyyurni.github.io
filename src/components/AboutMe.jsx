import { SKILL_GROUPS } from "../data/portfolioData";
import CertificationsSection from "./CertificationsSection";
import Reveal from "./Reveal";
import Timeline from "./Timeline";
import "./AboutMe.css";

const ALL_SKILLS = SKILL_GROUPS.flatMap((group) => group.items);

const AboutMe = () => {
  return (
    <div className="about-me-container">
      {/* 01 / Horizontal Leadership & Volunteer Timeline */}
      <div className="leadership-section">
        <Timeline />
      </div>

      {/* 02 / Animated Compact Horizontal Toolkit */}
      <section className="skills-section" aria-labelledby="skills-heading">
        <Reveal variant="fade-up" className="skills-head">
          <span className="editorial-kicker">02 / Capabilities</span>
          <h2 id="skills-heading" className="skills-title">
            Technical &amp; <em>Creative</em> Toolkit
          </h2>
        </Reveal>

        <div className="skills-strip-wrap">
          <div className="skills-horizontal-grid">
            {SKILL_GROUPS.map((group, colIdx) => (
              <Reveal
                key={group.label}
                variant="fade-up"
                delay={colIdx * 70}
                className="skill-col"
                style={{ "--col-idx": colIdx }}
              >
                <div className="skill-col-header">
                  <h3 className="skill-col-label">{group.label}</h3>
                  <span className="skill-col-count">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <ul className="skill-tag-list">
                  {group.items.map((skill, chipIdx) => (
                    <li
                      key={skill}
                      className="skill-chip"
                      style={{ "--chip-idx": chipIdx }}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Seamless Subtle Horizontal Marquee */}
        <div className="skills-marquee" aria-hidden="true">
          <div className="skills-marquee-track">
            {[...ALL_SKILLS, ...ALL_SKILLS].map((skill, i) => (
              <span key={`${skill}-${i}`} className="marquee-item">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / Verified Certification */}
      <div className="certifications-wrapper">
        <CertificationsSection />
      </div>
    </div>
  );
};

export default AboutMe;
