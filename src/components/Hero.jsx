import { useState } from "react";
import { animated, useSpring } from "@react-spring/web";
import {
  FaArrowDown,
  FaArrowRight,
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import dolisyImage from "../assets/images/dofy.jpg";
import "./Hero.css";

const DISCIPLINES = [
  "Web Engineering",
  "Next.js & React",
  "UI & Visual Design",
  "Machine Learning",
  "Creative Problem Solving",
];

const Hero = () => {
  const [hovered, setHovered] = useState(false);

  const [tiltStyle, api] = useSpring(() => ({
    rotateX: 0,
    rotateY: 0,
    rotateZ: -1.6,
    scale: 1,
    config: { mass: 2, tension: 210, friction: 24 },
  }));

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    api.start({
      rotateX: -py * 8,
      rotateY: px * 8,
      rotateZ: 0,
      scale: 1.02,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    api.start({ rotateX: 0, rotateY: 0, rotateZ: -1.6, scale: 1 });
  };

  return (
    <div className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-meta-row hero-anim" style={{ "--delay": "60ms" }}>
            <span className="hero-status-dot" aria-hidden="true" />
            <span className="hero-kicker">IPB University · Computer Science</span>
          </div>

          <h1 className="hero-title hero-anim" style={{ "--delay": "140ms" }}>
            Designing &amp; building{" "}
            <em>thoughtful</em> web experiences.
          </h1>

          <p className="hero-copy hero-anim" style={{ "--delay": "220ms" }}>
            I&apos;m <strong>Dolisy Febriani Yurni</strong> — an undergraduate
            Computer Science student based in Bogor, Indonesia. I blend modern
            full-stack engineering with visual storytelling to turn ideas into
            warm, practical digital products.
          </p>

          <div className="hero-actions hero-anim" style={{ "--delay": "300ms" }}>
            <a href="#portfolio" className="hero-button hero-button--primary">
              <span>Explore Work</span>
              <FaArrowRight className="btn-arrow" aria-hidden="true" />
            </a>
            <a href="#leadership" className="hero-button hero-button--secondary">
              <span>Leadership Roles</span>
              <FaArrowDown className="btn-arrow-down" aria-hidden="true" />
            </a>
          </div>

          <div className="hero-socials hero-anim" style={{ "--delay": "380ms" }}>
            <a
              href="https://github.com/dolisyyurni"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub Profile"
            >
              <FaGithub aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/dolisy-febriani-yurni/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://instagram.com/dolisyuu"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="Instagram Profile"
            >
              <FaInstagram aria-hidden="true" />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        <div className="hero-visual hero-anim" style={{ "--delay": "200ms" }}>
          <div className="editorial-portrait-wrap">
            <div className="portrait-back-sheet" aria-hidden="true" />
            <animated.figure
              className={`portrait-card ${hovered ? "is-hovered" : ""}`}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: tiltStyle.rotateX.to(
                  (rx) =>
                    `perspective(960px) rotateX(${rx}deg) rotateY(${tiltStyle.rotateY.get()}deg) rotateZ(${tiltStyle.rotateZ.get()}deg) scale(${tiltStyle.scale.get()})`
                ),
              }}
            >
              <div className="portrait-image-frame">
                <img
                  src={dolisyImage}
                  alt="Portrait of Dolisy Febriani Yurni in IPB University blazer"
                  className="profile-photo"
                />
              </div>
              <figcaption className="portrait-caption">
                <div>
                  <span className="portrait-caption-name">Dolisy Yurni</span>
                  <span className="portrait-caption-sub">Bogor, Indonesia</span>
                </div>
                <span className="portrait-caption-badge">CS &apos;24</span>
              </figcaption>
            </animated.figure>
          </div>
        </div>
      </div>

      {/* Editorial Focus Strip */}
      <div className="hero-discipline-strip hero-anim" style={{ "--delay": "460ms" }}>
        <span className="discipline-label">Focus</span>
        <ul className="discipline-list">
          {DISCIPLINES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Hero;
