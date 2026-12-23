import { FaTrophy } from "react-icons/fa";
import { ACHIEVEMENTS, SKILL_GROUPS } from "../data/portfolioData";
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

      {/* 02 / Achievements Ledger */}
      <section className="achievements-section" aria-labelledby="achievements-heading">
        <Reveal variant="fade-up" className="editorial-section-head">
          <div>
            <span className="editorial-kicker">02 / Recognition</span>
            <h2 id="achievements-heading" className="editorial-title">
              Selected <em>Achievements</em>
            </h2>
          </div>
          <p className="editorial-lead">
            Competitions and honors across poster design, fine art, science, and
            community impact projects.
          </p>
        </Reveal>

        <Reveal variant="fade-up" delay={70}>
          <ul className="achievements-list">
            {ACHIEVEMENTS.map((item, idx) => (
              <li
                key={`${item.year}-${item.title}`}
                className={`achievement-row ${item.highlight ? "is-highlight" : ""}`}
              >
                <span className="ach-index">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="ach-award">
                  {item.highlight && <FaTrophy aria-hidden="true" />}
                  <span>{item.award}</span>
                </span>
                <span className="ach-title">{item.title}</span>
                <span className="ach-year">{item.year}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* 03 / Technical & Creative Toolkit */}
      <section className="skills-section" aria-labelledby="skills-heading">
        <Reveal variant="fade-up" className="skills-layout">
          <div className="skills-intro">
            <span className="editorial-kicker">03 / Capabilities</span>
            <h2 id="skills-heading" className="skills-title">
              Technical &amp; <em>Creative</em> Toolkit
            </h2>
            <p className="skills-lead">
              A balance of full-stack engineering languages, modern frameworks,
              databases, and hands-on illustration &amp; design tools.
            </p>
          </div>

          <div className="skills-matrix">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="skill-group-row">
                <h3 className="skill-group-label">{group.label}</h3>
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

      {/* 04 / Verified Certification */}
      <div className="certifications-wrapper">
        <CertificationsSection />
      </div>
    </div>
  );
};

export default AboutMe;
