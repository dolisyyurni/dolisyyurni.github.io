import { useEffect, useState } from "react";
import {
  FaArrowRight,
  FaDesktop,
  FaExpand,
  FaExternalLinkAlt,
  FaGithub,
  FaMobileAlt,
  FaRedo,
  FaTimes,
} from "react-icons/fa";
import { ADDITIONAL_PROJECTS, FEATURED_PROJECT } from "../data/portfolioData";
import Reveal from "./Reveal";
import VerticalCarousel from "./VerticalCarousel";
import "./Portfolio.css";

const Portfolio = () => {
  const [viewportMode, setViewportMode] = useState("desktop");
  const [reloadSeed, setReloadSeed] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const handleReload = () => {
    setIframeLoaded(false);
    setReloadSeed((prev) => prev + 1);
  };

  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setFullscreenOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreenOpen]);

  return (
    <div className="portfolio-container">
      <Reveal variant="fade-up" className="editorial-section-head">
        <div>
          <span className="editorial-kicker">05 / Selected Works</span>
          <h2 className="editorial-title">
            Featured <em>Portfolio</em>
          </h2>
        </div>
        <p className="editorial-lead">
          Full-stack web systems, hospital software, game development, and visual
          design archives crafted through coursework, teams, and independent builds.
        </p>
      </Reveal>

      {/* Flagship Web Project: Degan Check */}
      <article className="project-showcase" aria-labelledby="degan-check-heading">
        <Reveal variant="fade-up" className="project-browser-column">
          <div className={`browser-window is-${viewportMode}`}>
            <div className="browser-chrome">
              <div className="browser-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="browser-address-bar"
                title="Open live site in a new tab"
              >
                <span className="live-indicator" aria-hidden="true" />
                <span className="address-text">{FEATURED_PROJECT.displayHost}</span>
                <FaExternalLinkAlt className="address-ext" aria-hidden="true" />
              </a>

              <div className="browser-actions">
                <button
                  type="button"
                  className={`chrome-btn ${viewportMode === "desktop" ? "is-active" : ""}`}
                  onClick={() => setViewportMode("desktop")}
                  aria-label="Desktop preview"
                  title="Desktop preview"
                >
                  <FaDesktop aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={`chrome-btn ${viewportMode === "mobile" ? "is-active" : ""}`}
                  onClick={() => setViewportMode("mobile")}
                  aria-label="Mobile preview"
                  title="Mobile preview"
                >
                  <FaMobileAlt aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="chrome-btn"
                  onClick={handleReload}
                  aria-label="Reload live preview"
                  title="Reload preview"
                >
                  <FaRedo aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="chrome-btn"
                  onClick={() => setFullscreenOpen(true)}
                  aria-label="Expand live preview"
                  title="Expand preview"
                >
                  <FaExpand aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="browser-stage">
              <div className={`browser-viewport-frame is-${viewportMode}`}>
                {!iframeLoaded && (
                  <div className="iframe-loading-overlay" aria-hidden="true">
                    <span className="iframe-spinner" />
                    <span className="iframe-loading-label">Loading live preview…</span>
                  </div>
                )}

                <iframe
                  key={reloadSeed}
                  src={FEATURED_PROJECT.liveUrl}
                  title="Degan Check live web application preview"
                  className="project-live-iframe"
                  loading="lazy"
                  onLoad={() => setIframeLoaded(true)}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                />
              </div>
            </div>

            <div className="browser-status-bar">
              <span>Live interactive preview · Hosted on Vercel</span>
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="browser-fallback-link"
              >
                Open directly <FaExternalLinkAlt aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal variant="fade-left" delay={90} className="project-info-column">
          <div className="project-meta-top">
            <span className="project-badge">{FEATURED_PROJECT.badge}</span>
            <span className="project-duration">01 · {FEATURED_PROJECT.period}</span>
          </div>

          <h3 id="degan-check-heading" className="project-title">
            {FEATURED_PROJECT.title}
          </h3>
          <p className="project-subtitle">{FEATURED_PROJECT.subtitle}</p>

          <p className="project-description">{FEATURED_PROJECT.description}</p>

          <div className="project-highlights">
            {FEATURED_PROJECT.highlights.map((item) => (
              <div key={item.label} className="project-highlight-row">
                <span className="highlight-label">{item.label}</span>
                <p className="highlight-detail">{item.detail}</p>
              </div>
            ))}
          </div>

          <ul className="project-stack-list" aria-label="Technology stack">
            {FEATURED_PROJECT.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <div className="project-cta-group">
            <a
              href={FEATURED_PROJECT.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn project-btn--primary"
            >
              <span>Visit Live Site</span>
              <FaExternalLinkAlt aria-hidden="true" />
            </a>
            <a
              href={FEATURED_PROJECT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn project-btn--secondary"
            >
              <FaGithub aria-hidden="true" />
              <span>View on GitHub</span>
            </a>
          </div>
        </Reveal>
      </article>

      {/* Additional CV Projects: NutriVa, Midnight RKU 2.01, Gamitivity */}
      <section className="more-projects-section" aria-labelledby="more-projects-heading">
        <Reveal variant="fade-up" className="poster-subhead">
          <div>
            <span className="portfolio-meta-label">Engineering &amp; Creative Builds · 03 Projects</span>
            <h3 id="more-projects-heading" className="poster-heading">
              More Selected Projects
            </h3>
          </div>
          <p className="poster-hint">
            Hospital nutrition software, exhibited campus fantasy game, and gamified
            learning web app.
          </p>
        </Reveal>

        <div className="more-projects-grid">
          {ADDITIONAL_PROJECTS.map((project, idx) => (
            <Reveal
              key={project.id}
              variant="fade-up"
              delay={idx * 80}
              className="project-card"
            >
              <div className="project-card-top">
                <span className="project-card-index">{project.index}</span>
                <span
                  className={`project-card-status ${
                    project.status === "On Going" ? "is-ongoing" : ""
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <span className="project-card-type">{project.type}</span>
              <h4 className="project-card-title">{project.title}</h4>
              <p className="project-card-summary">{project.summary}</p>

              <ul className="project-card-highlights">
                {project.highlights.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              <ul className="project-stack-list project-stack-list--compact">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Poster Design Gallery */}
      <section className="portfolio-posters" aria-labelledby="poster-design-heading">
        <Reveal variant="fade-up" className="poster-subhead">
          <div>
            <span className="portfolio-meta-label">Visual Craft · 06 Selected Posters</span>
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

      {/* GitHub Archive Strip */}
      <Reveal variant="fade-up" className="code-archive-strip">
        <div className="code-archive-copy">
          <span className="portfolio-meta-label">Open Source &amp; Experiments</span>
          <h3>More Code Repositories on GitHub</h3>
          <p>
            Explore additional web builds, coursework, and ongoing Computer Science
            projects documented openly.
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

      {/* Fullscreen Live Preview Modal */}
      {fullscreenOpen && (
        <div
          className="live-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Degan Check expanded live preview"
          onClick={() => setFullscreenOpen(false)}
        >
          <div className="live-modal-shell" onClick={(e) => e.stopPropagation()}>
            <div className="live-modal-bar">
              <div className="live-modal-title">
                <span className="live-indicator" aria-hidden="true" />
                <span>{FEATURED_PROJECT.displayHost}</span>
              </div>
              <div className="live-modal-actions">
                <a
                  href={FEATURED_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-ext-btn"
                >
                  <span>Open in New Tab</span>
                  <FaExternalLinkAlt aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setFullscreenOpen(false)}
                  aria-label="Close expanded preview"
                >
                  <FaTimes aria-hidden="true" />
                </button>
              </div>
            </div>
            <iframe
              src={FEATURED_PROJECT.liveUrl}
              title="Degan Check expanded live site preview"
              className="live-modal-iframe"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
