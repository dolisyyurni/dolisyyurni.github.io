import { useEffect, useState } from "react";
import { useScrollProgress } from "../hooks/useScrollReveal";
import "./Header.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "leadership", label: "Leadership" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection("contact");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll(".page-section");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { threshold: [0.15, 0.35, 0.6], rootMargin: "-72px 0px -28% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <a href="#home" className="brand-mark" aria-label="Dolisy Yurni Home">
            <span className="brand-dot" aria-hidden="true" />
            <span>Dolisy Yurni</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            <ul>
              {NAV_ITEMS.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`nav-link ${activeSection === id ? "is-active" : ""}`}
                    aria-current={activeSection === id ? "location" : undefined}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>

        <nav
          id="mobile-nav-drawer"
          className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
          aria-label="Mobile Navigation"
          aria-hidden={!menuOpen}
        >
          <ul>
            {NAV_ITEMS.map(({ id, label }, idx) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`mobile-nav-link ${activeSection === id ? "is-active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <span>{label}</span>
                  <span className="mobile-nav-index">0{idx + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;
