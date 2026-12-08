import { FaArrowRight, FaGithub } from "react-icons/fa";
import Reveal from "./Reveal";
import VerticalCarousel from "./VerticalCarousel";
import "./Portfolio.css";

const Portfolio = () => {
  return (
    <div className="portfolio-container">
      <Reveal variant="fade-up" className="editorial-section-head">
        <div>
          <span className="editorial-kicker">03 / Selected Works</span>
          <h2 className="editorial-title">
            Creative <em>Portfolio</em>
          </h2>
        </div>
        <p className="editorial-lead">
          Visual storytelling across motion editing, poster design, and ongoing software
          explorations.
        </p>
      </Reveal>

      {/* Poster Design Gallery */}
      <section className="portfolio-posters" aria-labelledby="poster-design-heading">
        <Reveal variant="fade-up" className="poster-subhead">
          <div>
            <span className="portfolio-meta-label">Graphic Craft · 06 Selected Posters</span>
            <h3 id="poster-design-heading" className="poster-heading">
              Poster Design Archive
            </h3>
          </div>
          <p className="poster-hint">
            Swipe or use controls to browse; click the active poster to inspect full scale.
          </p>
        </Reveal>

        <Reveal variant="fade-up" delay={100}>
          <VerticalCarousel />
        </Reveal>
      </section>

      {/* Authentic GitHub & Code Archive Link Row (No placeholder content) */}
      <Reveal variant="fade-up" className="code-archive-strip">
        <div className="code-archive-copy">
          <span className="portfolio-meta-label">Software &amp; Experiments</span>
          <h3>Code Repositories &amp; Technical Work</h3>
          <p>
            Web development exercises, coursework, and ongoing Computer Science explorations are
            documented openly on GitHub.
          </p>
        </div>

        <a
          href="https://github.com/dolisyyurni"
          target="_blank"
          rel="noopener noreferrer"
          className="code-archive-link"
        >
          <FaGithub aria-hidden="true" />
          <span>github.com/dolisyyurni</span>
          <FaArrowRight className="archive-arrow" aria-hidden="true" />
        </a>
      </Reveal>
    </div>
  );
};

export default Portfolio;
