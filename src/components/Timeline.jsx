import { useEffect, useRef, useState } from "react";
import {
  FaAward,
  FaExternalLinkAlt,
  FaMedal,
  FaSchool,
  FaTrophy,
  FaUniversity,
} from "react-icons/fa";
import Reveal from "./Reveal";
import "./Timeline.css";

const TIMELINE_DATA = [
  {
    id: "jhs",
    period: "2018 to 2021",
    yearBadge: "2018",
    level: "Junior High School",
    title: "Sugar Group Junior High School",
    summary:
      "Built strong analytical foundations through national and international mathematics and science olympiads.",
    Icon: FaSchool,
    achievements: [
      {
        text: "American Mathematic Olympiad 2018 Participation",
        link: "https://drive.google.com/file/d/1Tda8wlb5kJdXHE6AKRFh5tCQ8OddxqhL/view?usp=drive_link",
        highlight: false,
      },
      {
        text: "Mathematic Olympiad 2020 Participation",
        link: "https://drive.google.com/file/d/1FmHHLNa0zN3qFW-vG6uBclpmJnH3Xqzz/view?usp=drive_link",
        highlight: false,
      },
      {
        text: "Indonesian Numeracy and Literacy Olympiad 2021 Participation",
        link: "https://drive.google.com/file/d/1-ihFlrRTt1NkzyqKSJuZ48vslNkKwkFn/view?usp=drive_link",
        highlight: false,
      },
      {
        text: "Indonesian Science Competition 2021 Participation",
        link: "https://drive.google.com/file/d/1fmQjL-I6KedwYBlf6hcqQwDXPSM24Z6n/view?usp=drive_link",
        highlight: false,
      },
    ],
  },
  {
    id: "shs",
    period: "2021 to 2024",
    yearBadge: "2021",
    level: "Senior High School",
    title: "Kibang 1 Senior High School",
    summary:
      "Expanded into competitive science, scouting leadership, and visual design, earning multiple 1st place titles.",
    Icon: FaAward,
    achievements: [
      {
        text: "First Place in Science Olympiad 2022",
        link: "https://drive.google.com/file/d/1lQgbbMole330kAHEsiLR_ug8_IQdjnUu/view?usp=drive_link",
        highlight: true,
        tag: "1st Place",
      },
      {
        text: "First Place in Scouting Olympiad 2023",
        link: "https://drive.google.com/file/d/1lMzAwpDN-Fn4FH5wzMuy3xJsQvNpHx0B/view?usp=drive_link",
        highlight: true,
        tag: "1st Place",
      },
      {
        text: "First Place in Design Poster GenRe Competition 2023",
        link: "https://drive.google.com/file/d/1lMfsHtSWrEi4MspVtw5rUVgzgRVncvem/view?usp=drive_link",
        highlight: true,
        tag: "1st Place",
      },
      {
        text: "Olimpiade Update Mini Competition 2021 Participation",
        link: "https://drive.google.com/file/d/1Ul8QddT_MLvpgeGJ9GPtTcGag_U6qdGd/view?usp=drive_link",
        highlight: false,
      },
      {
        text: "Jenius Science Olympiad 2022 Participation",
        link: "https://drive.google.com/file/d/1aqsgTaaDykEhRR8Rg174aBFfV1v02FEN/view?usp=drive_link",
        highlight: false,
      },
      {
        text: "Bima Science Competition 2022 Participation",
        link: "https://drive.google.com/file/d/1N6UnYbDG0tMYsCbusHoRI1K-7Qqpu4XQ/view?usp=drive_link",
        highlight: false,
      },
    ],
  },
  {
    id: "uni",
    period: "2024 to Present",
    yearBadge: "2024",
    level: "Undergraduate · Computer Science",
    title: "IPB University",
    summary:
      "Pursuing Computer Science while contributing to impactful student initiatives and technology projects.",
    Icon: FaUniversity,
    achievements: [
      {
        text: "Best 'Hope in Action' Project Salam Al-Hurriyyah 2024",
        link: "https://drive.google.com/file/d/1mJvyF58NFiY25KYCxh5t9yqyiy3FtEuV/view?usp=drive_link",
        highlight: true,
        tag: "Best Project",
      },
    ],
  },
];

const Timeline = () => {
  const [selectedEra, setSelectedEra] = useState("all");
  const [spineProgress, setSpineProgress] = useState(0);
  const trackRef = useRef(null);

  const visibleItems =
    selectedEra === "all"
      ? TIMELINE_DATA
      : TIMELINE_DATA.filter((item) => item.id === selectedEra);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const el = trackRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.65;
      const raw = (viewportMid - rect.top) / Math.max(rect.height, 1);
      setSpineProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [selectedEra]);

  return (
    <div className="timeline-wrapper">
      <Reveal variant="fade-up" className="editorial-section-head">
        <div>
          <span className="editorial-kicker">01 / Academic Record</span>
          <h2 className="editorial-title">
            Education <em>Timeline</em>
          </h2>
        </div>
        <p className="editorial-lead">
          From olympiad foundations to Computer Science at IPB University. Select any period or
          certificate below to inspect verified records.
        </p>
      </Reveal>

      <Reveal
        variant="fade-up"
        delay={80}
        className="timeline-filter-bar"
        role="tablist"
        aria-label="Filter education milestones"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedEra === "all"}
          className={`timeline-filter-btn ${selectedEra === "all" ? "is-active" : ""}`}
          onClick={() => setSelectedEra("all")}
        >
          All Periods
        </button>
        {TIMELINE_DATA.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selectedEra === item.id}
            className={`timeline-filter-btn ${selectedEra === item.id ? "is-active" : ""}`}
            onClick={() => setSelectedEra(item.id)}
          >
            <span className="filter-year">{item.yearBadge}</span>
            <span>
              {item.id === "jhs" ? "Junior High" : item.id === "shs" ? "Senior High" : "IPB Univ"}
            </span>
          </button>
        ))}
      </Reveal>

      <div
        className={`new-timeline ${selectedEra !== "all" ? "is-single" : ""}`}
        ref={trackRef}
      >
        <div className="timeline-spine-track" aria-hidden="true">
          <div
            className="timeline-spine-fill"
            style={{ transform: `scaleY(${spineProgress})` }}
          />
        </div>

        {visibleItems.map((item, index) => {
          const IconComponent = item.Icon;
          const isEven = index % 2 === 1;
          const cardVariant =
            selectedEra !== "all" ? "fade-up" : isEven ? "fade-left" : "fade-right";

          return (
            <article
              key={item.id}
              className={`timeline-row ${isEven ? "is-right" : "is-left"}`}
            >
              <div className="timeline-node" aria-hidden="true">
                <div className="timeline-node-core">
                  <IconComponent />
                </div>
              </div>

              <Reveal
                variant={cardVariant}
                delay={index * 90}
                className="timeline-card"
              >
                <div className="timeline-card-meta">
                  <span className="timeline-period">{item.period}</span>
                  <span aria-hidden="true">·</span>
                  <span className="timeline-level">{item.level}</span>
                </div>

                <h3 className="timeline-card-title">{item.title}</h3>
                <p className="timeline-card-summary">{item.summary}</p>

                <div className="timeline-achievements-header">
                  <span>Verified Achievements</span>
                  <span>{String(item.achievements.length).padStart(2, "0")}</span>
                </div>

                <ul className="timeline-achievements">
                  {item.achievements.map((ach, i) => (
                    <li key={i}>
                      <a
                        href={ach.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`achievement-link ${ach.highlight ? "is-highlight" : ""}`}
                      >
                        <span className="achievement-icon" aria-hidden="true">
                          {ach.highlight ? <FaTrophy /> : <FaMedal />}
                        </span>
                        <span className="achievement-text">
                          <span>{ach.text}</span>
                          {ach.tag && <span className="achievement-tag">{ach.tag}</span>}
                        </span>
                        <FaExternalLinkAlt className="achievement-ext" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
