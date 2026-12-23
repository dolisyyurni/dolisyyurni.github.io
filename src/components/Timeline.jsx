import { useCallback, useEffect, useRef, useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCamera,
  FaExternalLinkAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { LEADERSHIP_ROLES } from "../data/leadershipRoles";
import Reveal from "./Reveal";
import "./Timeline.css";

const Timeline = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackViewportRef = useRef(null);
  const cardRefs = useRef([]);
  const pointerStartX = useRef(null);

  const total = LEADERSHIP_ROLES.length;

  const scrollToCard = useCallback((index) => {
    const clamped = Math.max(0, Math.min(total - 1, index));
    setActiveIndex(clamped);

    const viewport = trackViewportRef.current;
    const targetCard = cardRefs.current[clamped];
    if (!viewport || !targetCard) return;

    const targetLeft =
      targetCard.offsetLeft - viewport.offsetLeft - (viewport.clientWidth - targetCard.clientWidth) / 2;

    viewport.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [total]);

  const handlePrev = useCallback(() => {
    scrollToCard(activeIndex === 0 ? total - 1 : activeIndex - 1);
  }, [activeIndex, total, scrollToCard]);

  const handleNext = useCallback(() => {
    scrollToCard(activeIndex === total - 1 ? 0 : activeIndex + 1);
  }, [activeIndex, total, scrollToCard]);

  // Keep activeIndex synced when user scrolls/swipes the horizontal track manually
  useEffect(() => {
    const viewport = trackViewportRef.current;
    if (!viewport) return;

    let rafId = null;

    const syncActive = () => {
      rafId = null;
      const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Infinity;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft - viewport.offsetLeft + card.clientWidth / 2;
        const dist = Math.abs(cardCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(syncActive);
      }
    };

    viewport.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      viewport.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  const handlePointerDown = (event) => {
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event) => {
    if (pointerStartX.current === null) return;
    const delta = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta < 0 && activeIndex < total - 1) scrollToCard(activeIndex + 1);
      else if (delta > 0 && activeIndex > 0) scrollToCard(activeIndex - 1);
    }
  };

  const progressRatio = total > 1 ? activeIndex / (total - 1) : 1;

  return (
    <div
      className="leadership-timeline"
      onKeyDown={handleKeyDown}
      aria-labelledby="leadership-heading"
    >
      <Reveal variant="fade-up" className="editorial-section-head">
        <div>
          <span className="editorial-kicker">01 / Leadership &amp; Volunteer</span>
          <h2 id="leadership-heading" className="editorial-title">
            Leadership <em>Roles</em>
          </h2>
        </div>

        <div className="lt-head-right">
          <p className="editorial-lead">
            Key campus, creative, and community roles — slide sideways to browse.
          </p>

          <div className="lt-controls" aria-label="Timeline navigation controls">
            <span className="lt-counter">
              <strong>{String(activeIndex + 1).padStart(2, "0")}</strong> /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <div className="lt-arrow-group">
              <button
                type="button"
                className="lt-arrow-btn"
                onClick={handlePrev}
                aria-label="Previous leadership role"
              >
                <FaArrowLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="lt-arrow-btn"
                onClick={handleNext}
                aria-label="Next leadership role"
              >
                <FaArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Animated Horizontal Spine Rail */}
      <Reveal variant="fade-left" delay={60} className="lt-rail-wrap">
        <div className="lt-rail" role="tablist" aria-label="Leadership timeline periods">
          <div className="lt-rail-line" aria-hidden="true">
            <div
              className="lt-rail-progress"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>

          {LEADERSHIP_ROLES.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isPassed = idx <= activeIndex;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`lt-rail-step ${isActive ? "is-active" : ""} ${
                  isPassed ? "is-passed" : ""
                }`}
                onClick={() => scrollToCard(idx)}
              >
                <span className="lt-rail-year">{item.year}</span>
                <span className="lt-rail-dot" aria-hidden="true" />
                <span className="lt-rail-label">{item.category}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Horizontal Sliding Card Track */}
      <Reveal variant="fade-left" delay={140} className="lt-track-outer">
        <div
          ref={trackViewportRef}
          className="lt-track-viewport"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          tabIndex={0}
          aria-label="Leadership role cards — swipe or use arrow keys to browse"
        >
          <div className="lt-track">
            {LEADERSHIP_ROLES.map((item, idx) => {
              const isActive = idx === activeIndex;

              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`lt-card ${isActive ? "is-active" : ""}`}
                  style={{ "--slide-delay": `${idx * 75}ms` }}
                  onClick={() => {
                    if (!isActive) scrollToCard(idx);
                  }}
                >
                  {/* Photo Slot / Editorial Frame */}
                  <div className={`lt-photo-frame ${item.photo ? "has-photo" : "is-placeholder"}`}>
                    {item.photo ? (
                      <img
                        src={item.photo}
                        alt={item.photoAlt || `${item.role} at ${item.organization}`}
                        className="lt-photo-img"
                        style={
                          item.photoPosition
                            ? { objectPosition: item.photoPosition }
                            : undefined
                        }
                        loading="lazy"
                      />
                    ) : (
                      <div className="lt-photo-placeholder">
                        <span className="lt-placeholder-icon" aria-hidden="true">
                          <FaCamera />
                        </span>
                        <span className="lt-placeholder-title">Role Photo Slot</span>
                        <span className="lt-placeholder-path">{item.photoHint}</span>
                      </div>
                    )}

                    <span className="lt-photo-index">{item.index}</span>
                    <span className="lt-photo-period">{item.period}</span>
                  </div>

                  {/* Role Details */}
                  <div className="lt-card-body">
                    <div className="lt-card-meta">
                      <span className="lt-category-tag">{item.category}</span>
                      {item.location && (
                        <span className="lt-location">
                          <FaMapMarkerAlt aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="lt-role-title">{item.role}</h3>
                    <p className="lt-org-name">{item.organization}</p>
                    <p className="lt-summary">{item.summary}</p>

                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="lt-highlights">
                        {item.highlights.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    )}

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lt-card-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{item.linkLabel || "View Documentation"}</span>
                        <FaExternalLinkAlt aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="lt-footer-hint">
        <span>Drag, swipe, or click the years above to move along the timeline.</span>
      </div>
    </div>
  );
};

export default Timeline;
