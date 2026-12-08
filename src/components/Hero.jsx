import { useState } from "react";
import { animated, useSpring } from "@react-spring/web";
import { FaArrowRight, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import dolisyImage from "./img/dolisyy.png";
import "./Hero.css";

const Hero = () => {
  const [hovered, setHovered] = useState(false);

  const [tiltStyle, api] = useSpring(() => ({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    config: { mass: 2, tension: 210, friction: 22 },
  }));

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    api.start({
      rotateX: -py * 14,
      rotateY: px * 14,
      scale: 1.03,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    api.start({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  return (
    <div className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-kicker hero-anim" style={{ "--delay": "80ms" }}>
            IPB University · Bogor, Indonesia
          </p>

          <h1 className="hero-title hero-anim" style={{ "--delay": "160ms" }}>
            <span className="hero-greeting">Hello, I&apos;m</span>
            <span className="hero-name">Dolisy Yurni</span>
          </h1>

          <p className="hero-role hero-anim" style={{ "--delay": "240ms" }}>
            Computer Science Student — Web Development, Cybersecurity &amp; AI
          </p>

          <div className="hero-copy hero-anim" style={{ "--delay": "320ms" }}>
            <p>
              I am an undergraduate student at IPB University, Indonesia, pursuing a degree in
              Computer Science. Passionate in several key areas of technology, including web
              development, cybersecurity, and machine learning or artificial intelligence.
            </p>
            <p>
              Exploring new opportunities and pushing my boundaries led me to pursue higher
              education in one of the most innovative fields today—technology.
            </p>
          </div>

          <div className="hero-actions hero-anim" style={{ "--delay": "400ms" }}>
            <a href="#aboutme" className="hero-button hero-button--primary">
              <span>Learn More</span>
              <FaArrowRight className="btn-arrow" aria-hidden="true" />
            </a>
            <a href="#portfolio" className="hero-button hero-button--secondary">
              <span>My Projects</span>
            </a>
          </div>

          <div className="hero-inline-socials hero-anim" style={{ "--delay": "480ms" }}>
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
              href="https://ipb.link/linkedin-dolisy"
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

        <div className="hero-visual hero-anim" style={{ "--delay": "220ms" }}>
          <div className="portrait-float-wrap">
            <animated.div
              className={`portrait-stage ${hovered ? "is-hovered" : ""}`}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: tiltStyle.rotateX.to(
                  (rx) =>
                    `perspective(900px) rotateX(${rx}deg) rotateY(${tiltStyle.rotateY.get()}deg) scale(${tiltStyle.scale.get()})`
                ),
              }}
            >
              <div className="portrait-glow" aria-hidden="true" />
              <div className="portrait-ring portrait-ring--outer" aria-hidden="true" />
              <div className="portrait-ring portrait-ring--inner" aria-hidden="true" />

              <div className="portrait-frame">
                <img src={dolisyImage} alt="Portrait of Dolisy Yurni" className="profile-photo" />
              </div>
            </animated.div>
          </div>
        </div>
      </div>

      {/* Minimal vertical edge social rail on wide desktop */}
      <aside className="social-links" aria-label="Social Media Links">
        <a
          href="https://github.com/dolisyyurni"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="https://ipb.link/linkedin-dolisy"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://instagram.com/dolisyuu"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
      </aside>
    </div>
  );
};

export default Hero;
