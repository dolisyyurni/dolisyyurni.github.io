import { useCallback, useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaExpand, FaTimes } from "react-icons/fa";
import poster1 from "../assets/posters/poster2.png";
import poster2 from "../assets/posters/poster3.png";
import poster3 from "../assets/posters/poster4.jpg";
import poster4 from "../assets/posters/poster5.png";
import poster5 from "../assets/posters/poster6.png";
import poster6 from "../assets/posters/poster7.png";
import "./VerticalCarousel.css";

const POSTERS = [
  { id: 1, src: poster1, alt: "Poster Design 01" },
  { id: 2, src: poster2, alt: "Poster Design 02" },
  { id: 3, src: poster3, alt: "Poster Design 03" },
  { id: 4, src: poster4, alt: "Poster Design 04" },
  { id: 5, src: poster5, alt: "Poster Design 05" },
  { id: 6, src: poster6, alt: "Poster Design 06" },
];

const getCircularOffset = (index, currentIndex, length) => {
  let diff = index - currentIndex;
  const half = length / 2;
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
};

const VerticalCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(2);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + POSTERS.length) % POSTERS.length);
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % POSTERS.length);
  }, []);

  useEffect(() => {
    if (isPaused || lightboxOpen) return;
    const timer = setInterval(handleNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, lightboxOpen, handleNext]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowLeft") handlePrev();
      if (event.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, handlePrev, handleNext]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) handlePrev();
      else handleNext();
    }
  };

  const activePoster = POSTERS[currentIndex];

  return (
    <div
      className="carousel-shell"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="carousel-container"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label="Poster Design Gallery"
      >
        <button
          type="button"
          className="carousel-nav prev"
          onClick={handlePrev}
          aria-label="Previous poster"
        >
          <FaChevronLeft />
        </button>

        <div className="carousel-stage">
          {POSTERS.map((poster, index) => {
            const offset = getCircularOffset(index, currentIndex, POSTERS.length);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const isVisible = absOffset <= 2;

            const translateXPercent = offset * 56;
            const scale = isActive ? 1 : absOffset === 1 ? 0.82 : 0.66;
            const rotateY = offset * -12;
            const opacity = !isVisible ? 0 : isActive ? 1 : absOffset === 1 ? 0.68 : 0.32;
            const zIndex = 10 - absOffset;

            return (
              <button
                type="button"
                key={poster.id}
                className={`carousel-item ${isActive ? "is-active" : ""}`}
                style={{
                  transform: `translate3d(${translateXPercent}%, 0, 0) scale(${scale}) perspective(1000px) rotateY(${rotateY}deg)`,
                  zIndex,
                  opacity,
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                onClick={() => {
                  if (isActive) setLightboxOpen(true);
                  else setCurrentIndex(index);
                }}
                aria-label={isActive ? `Inspect ${poster.alt}` : `Select ${poster.alt}`}
              >
                <img
                  src={poster.src}
                  alt={poster.alt}
                  className="carousel-image"
                  loading="lazy"
                />
                {isActive && (
                  <span className="carousel-expand-hint" aria-hidden="true">
                    <FaExpand />
                    <span>Inspect</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="carousel-nav next"
          onClick={handleNext}
          aria-label="Next poster"
        >
          <FaChevronRight />
        </button>
      </div>

      <div className="carousel-controls">
        <div className="carousel-dots" role="tablist" aria-label="Choose poster slide">
          {POSTERS.map((poster, index) => (
            <button
              key={poster.id}
              type="button"
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`Slide ${index + 1} of ${POSTERS.length}`}
              className={`carousel-dot ${index === currentIndex ? "is-active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
        <span className="carousel-counter">
          {String(currentIndex + 1).padStart(2, "0")} / {String(POSTERS.length).padStart(2, "0")}
        </span>
      </div>

      {lightboxOpen && (
        <div
          className="poster-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePoster.alt}
          onClick={() => setLightboxOpen(false)}
        >
          <div className="poster-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close preview"
            >
              <FaTimes />
            </button>

            <button
              type="button"
              className="lightbox-arrow lightbox-arrow--prev"
              onClick={handlePrev}
              aria-label="Previous poster"
            >
              <FaChevronLeft />
            </button>

            <img src={activePoster.src} alt={activePoster.alt} className="lightbox-image" />

            <button
              type="button"
              className="lightbox-arrow lightbox-arrow--next"
              onClick={handleNext}
              aria-label="Next poster"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerticalCarousel;
