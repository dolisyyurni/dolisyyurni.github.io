import { SKILL_GROUPS } from "../data/portfolioData";
import {
  SiTypescript, SiJavascript, SiPython, SiGo, SiHtml5, SiCss3, SiR,
  SiCplusplus, SiGnubash, SiReact, SiNextdotjs, SiVuedotjs, SiNodedotjs,
  SiTailwindcss, SiGit, SiDocker, SiPostgresql, SiMysql, SiFigma, SiCanva,
  SiAseprite,
} from "react-icons/si";
import { FaPaintBrush, FaVideo } from "react-icons/fa";
import CertificationsSection from "./CertificationsSection";
import Reveal from "./Reveal";
import Timeline from "./Timeline";
import "./AboutMe.css";

const SKILL_ICONS = {
  TypeScript: SiTypescript, JavaScript: SiJavascript, Python: SiPython, Golang: SiGo,
  HTML: SiHtml5, CSS: SiCss3, R: SiR, "C++": SiCplusplus, Bash: SiGnubash,
  "React.js": SiReact, "Next.js": SiNextdotjs, "Vue.js": SiVuedotjs,
  "Node.js": SiNodedotjs, "Tailwind CSS": SiTailwindcss, Git: SiGit, Docker: SiDocker,
  PostgreSQL: SiPostgresql, MySQL: SiMysql, Figma: SiFigma, Canva: SiCanva,
  "Ibis Paint X": FaPaintBrush, Aseprite: SiAseprite, CapCut: FaVideo,
};
const TOOLKIT_SKILLS = SKILL_GROUPS.filter((group) => group.label !== "Spoken")
  .flatMap((group) => group.items);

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
          <h2 id="skills-heading" className="skills-title">Technical &amp; <em>Creative</em> Toolkit</h2>
        </Reveal>
        <Reveal variant="fade-up" className="toolkit-logo-grid">
          {TOOLKIT_SKILLS.map((skill) => {
            const Icon = SKILL_ICONS[skill] || FaPaintBrush;
            return (
              <span className="toolkit-logo" key={skill} aria-label={skill} title={skill}>
                <Icon aria-hidden="true" />
              </span>
            );
          })}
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
