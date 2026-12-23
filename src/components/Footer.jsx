import { FaArrowUp, FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      {/* Subtle dark-ink walking cat along the top hairline */}
      <div className="footer-cat-track" aria-hidden="true">
        <div className="footer-cat-walker">
          <svg
            className="footer-cat-svg"
            viewBox="0 0 48 32"
            width="38"
            height="26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className="cat-tail"
              d="M11 18 C6 17, 3 12, 5 7 C6 5, 8 6, 7.5 8.5 C6.5 11.5, 8.5 14.5, 12 15.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              className="cat-leg cat-leg--back-far"
              x1="14"
              y1="20"
              x2="12"
              y2="30"
              stroke="currentColor"
              strokeOpacity="0.6"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              className="cat-leg cat-leg--front-far"
              x1="28"
              y1="20"
              x2="30"
              y2="30"
              stroke="currentColor"
              strokeOpacity="0.6"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <g className="cat-body-group">
              <ellipse cx="21" cy="18" rx="10" ry="5.5" fill="currentColor" />
              <circle cx="32.5" cy="12" r="5.3" fill="currentColor" />
              <polygon points="28.5,8.5 29.8,3.2 33,7.3" fill="currentColor" />
              <polygon points="32.5,7.2 35.8,3.2 36.8,8.5" fill="currentColor" />
              <circle cx="34.8" cy="11.3" r="0.95" fill="#f7f3ec" />
            </g>
            <line
              className="cat-leg cat-leg--back-near"
              x1="15.5"
              y1="20"
              x2="17"
              y2="30"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <line
              className="cat-leg cat-leg--front-near"
              x1="27"
              y1="20"
              x2="25.5"
              y2="30"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className="footer-content">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">
              <span className="brand-dot" aria-hidden="true" />
              Dolisy Yurni
            </span>
            <p className="footer-description">
              Computer Science student at IPB University crafting clean web
              applications and expressive visual work. Always open to thoughtful
              collaboration.
            </p>
          </div>

          <div className="footer-actions">
            <div className="footer-socials">
              <a
                href="mailto:yurnidolisy@gmail.com"
                aria-label="Email Dolisy Yurni"
              >
                <FaEnvelope />
              </a>
              <a
                href="https://github.com/dolisyyurni"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/dolisy-febriani-yurni/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://instagram.com/dolisyuu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            </div>

            <button type="button" className="back-to-top" onClick={scrollToTop}>
              <span>Back to top</span>
              <FaArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-text">
            &copy; {year} Dolisy Febriani Yurni &middot; Bogor, Indonesia
          </p>
          <nav className="footer-nav" aria-label="Footer Navigation">
            <a href="#home">Home</a>
            <a href="#leadership">Leadership</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
