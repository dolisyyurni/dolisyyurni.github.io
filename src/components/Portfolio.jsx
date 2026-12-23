import { useEffect, useState } from "react";
import PropTypes from "prop-types";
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
import { LIVE_PROJECTS, NUTRIVA_PROJECT } from "../data/portfolioData";
import Reveal from "./Reveal";
import VerticalCarousel from "./VerticalCarousel";
import "./Portfolio.css";

const LiveProjectRow = ({ project, onExpand }) => {
  const [viewportMode, setViewportMode] = useState("desktop");
  const [reloadSeed, setReloadSeed] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const handleReload = () => {
    setIframeLoaded(false);
    setReloadSeed((prev) => prev + 1);
  };

  return (
    <article
      className={`project-showcase ${project.reverse ? "is-reversed" : ""}`}
      aria-labelledby={`${project.id}-heading`}
    >
      <Reveal variant="fade-up" className="project-browser-column">
        <div className={`browser-window is-${viewportMode}`}>
          <div className="browser-chrome">
            <div className="browser-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="browser-address-bar"
              title={`Open ${project.displayHost} in a new tab`}
            >
              <span className="live-indicator" aria-hidden="true" />
              <span className="address-text">{project.displayHost}</span>
              <FaExternalLinkAlt className="address-ext" aria-hidden="true" />
            </a>

            <div className="browser-actions">
              <button
                type="button"
                className={`chrome-btn ${viewportMode === "desktop" ? "is-active" : ""}`}
                onClick={() => setViewportMode("desktop")}
                aria-label={`Desktop preview of ${project.title}`}
                title="Desktop preview"
              >
                <FaDesktop aria-hidden="true" />
              </button>
              <button
                type="button"
                className={`chrome-btn ${viewportMode === "mobile" ? "is-active" : ""}`}
                onClick={() => setViewportMode("mobile")}
                aria-label={`Mobile preview of ${project.title}`}
                title="Mobile preview"
              >
                <FaMobileAlt aria-hidden="true" />
              </button>
              <button
                type="button"
                className="chrome-btn"
                onClick={handleReload}
                aria-label={`Reload ${project.title} preview`}
                title="Reload preview"
              >
                <FaRedo aria-hidden="true" />
              </button>
              <button
                type="button"
                className="chrome-btn"
                onClick={() => onExpand(project)}
                aria-label={`Expand ${project.title} preview`}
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
                src={project.liveUrl}
                title={`${project.title} live web preview`}
                className="project-live-iframe"
                loading="lazy"
                onLoad={() => setIframeLoaded(true)}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
          </div>

          <div className="browser-status-bar">
            <span>Live preview · {project.displayHost}</span>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="browser-fallback-link"
            >
              Open directly <FaExternalLinkAlt aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal
        variant={project.reverse ? "fade-right" : "fade-left"}
        delay={80}
        className="project-info-column"
      >
        <div className="project-meta-top">
          <span className="project-badge">{project.badge}</span>
          <span className="project-duration">
            {project.index} · {project.period}
          </span>
        </div>

        <h3 id={`${project.id}-heading`} className="project-title">
          {project.title}
        </h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>

        <div className="project-highlights">
          {project.highlights.map((item) => (
            <div key={item.label} className="project-highlight-row">
              <span className="highlight-label">{item.label}</span>
              <p className="highlight-detail">{item.detail}</p>
            </div>
          ))}
        </div>

        <ul className="project-stack-list" aria-label={`${project.title} tech stack`}>
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-cta-group">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn project-btn--primary"
          >
            <span>Visit Live Site</span>
            <FaExternalLinkAlt aria-hidden="true" />
          </a>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn project-btn--secondary"
            >
              <FaGithub aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
};

LiveProjectRow.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    index: PropTypes.string.isRequired,
    badge: PropTypes.string.isRequired,
    period: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired,
    liveUrl: PropTypes.string.isRequired,
    displayHost: PropTypes.string.isRequired,
    githubUrl: PropTypes.string,
    description: PropTypes.string.isRequired,
    highlights: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        detail: PropTypes.string.isRequired,
      })
    ).isRequired,
    stack: PropTypes.arrayOf(PropTypes.string).isRequired,
    reverse: PropTypes.bool,
  }).isRequired,
  onExpand: PropTypes.func.isRequired,
};

const Portfolio = () => {
  const [activeModalProject, setActiveModalProject] = useState(null);

  useEffect(() => {
    if (!activeModalProject) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveModalProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeModalProject]);

  return (
    <div className="portfolio-container">
      <Reveal variant="fade-up" className="editorial-section-head">
        <div>
          <span className="editorial-kicker">04 / Selected Works</span>
          <h2 className="editorial-title">
            Featured <em>Portfolio</em>
          </h2>
        </div>
        <p className="editorial-lead">
          Live web products, exhibited game art, and curated visual design work.
        </p>
      </Reveal>

      {/* Live Preview Projects: Degan Check & Midnight RKU 2.01 */}
      <div className="live-projects-stack">
        {LIVE_PROJECTS.map((project) => (
          <LiveProjectRow
            key={project.id}
            project={project}
            onExpand={setActiveModalProject}
          />
        ))}
      </div>

      {/* Compact Horizontal Strip: NutriVa */}
      <Reveal variant="fade-up" className="nutriva-strip" aria-labelledby="nutriva-heading">
        <div className="nutriva-main">
          <div className="nutriva-meta">
            <span className="project-card-index">{NUTRIVA_PROJECT.index}</span>
            <span className="project-card-status is-ongoing">
              {NUTRIVA_PROJECT.status}
            </span>
          </div>
          <h3 id="nutriva-heading" className="nutriva-title">
            {NUTRIVA_PROJECT.title}
          </h3>
          <span className="nutriva-subtitle">{NUTRIVA_PROJECT.subtitle}</span>
        </div>

        <div className="nutriva-center">
          <p className="nutriva-summary">{NUTRIVA_PROJECT.summary}</p>
          <ul className="nutriva-metrics">
            {NUTRIVA_PROJECT.metrics.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>

        <ul className="project-stack-list nutriva-stack" aria-label="NutriVa tech stack">
          {NUTRIVA_PROJECT.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </Reveal>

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
          <h3>More Repositories on GitHub</h3>
          <p>Coursework, web builds, and ongoing CS explorations.</p>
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
      {activeModalProject && (
        <div
          className="live-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeModalProject.title} expanded live preview`}
          onClick={() => setActiveModalProject(null)}
        >
          <div className="live-modal-shell" onClick={(e) => e.stopPropagation()}>
            <div className="live-modal-bar">
              <div className="live-modal-title">
                <span className="live-indicator" aria-hidden="true" />
                <span>{activeModalProject.displayHost}</span>
              </div>
              <div className="live-modal-actions">
                <a
                  href={activeModalProject.liveUrl}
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
                  onClick={() => setActiveModalProject(null)}
                  aria-label="Close expanded preview"
                >
                  <FaTimes aria-hidden="true" />
                </button>
              </div>
            </div>
            <iframe
              src={activeModalProject.liveUrl}
              title={`${activeModalProject.title} expanded live site preview`}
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
