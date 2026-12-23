/**
 * Portfolio Projects, Achievements & Toolkit Data (synced from CV)
 */

export const FEATURED_PROJECT = {
  id: "degan-check",
  badge: "Featured Web App",
  period: "2026",
  title: "Degan Check",
  subtitle: "Full-Stack E-Commerce Platform · Lampung, Indonesia",
  liveUrl: "https://degan-check.vercel.app/",
  displayHost: "degan-check.vercel.app",
  githubUrl: "https://github.com/dolisyyurni/degan_check",
  description:
    "A full-stack e-commerce website built to digitalize coconut sales in Lampung, Indonesia. Combines modern storefront UX with headless content management, authenticated customer accounts, and a streamlined QRIS payment verification pipeline.",
  highlights: [
    {
      label: "Authentication & CMS",
      detail:
        "Integrated Clerk for secure user authentication (20+ accounts) and Sanity as a headless CMS for flexible product content management.",
    },
    {
      label: "QRIS Checkout Flow",
      detail:
        "Displayed QRIS digital payments at checkout with payment receipts uploaded to Cloudinary and orders marked as awaiting verification in Sanity.",
    },
    {
      label: "Automated Admin Alerts",
      detail:
        "Dispatches order notifications directly to the configured WhatsApp admin number upon receipt submission.",
    },
  ],
  stack: [
    "Next.js",
    "TypeScript",
    "JavaScript",
    "CSS",
    "Clerk",
    "Sanity CMS",
    "Cloudinary",
    "WhatsApp API",
  ],
};

export const ADDITIONAL_PROJECTS = [
  {
    id: "nutriva",
    index: "02",
    status: "On Going",
    type: "Full-Stack Web App",
    title: "NutriVa",
    summary:
      "Nutrition management system developed to support dietitians at a private hospital in Indonesia by streamlining patient records, nutritional assessments, and dietary monitoring.",
    highlights: [
      "Engineered a full-stack web application with PostgreSQL relational database management and E2E testing.",
      "Digitalized conventional nutritional calculation formulas and centralized patient records for better workflow efficiency and accuracy.",
      "Implemented role-based access control enabling the Head Dietitian to oversee 50+ patient records across ~20+ nutritionists.",
    ],
    stack: ["Vue.js", "TypeScript", "HTML", "Golang", "PostgreSQL", "E2E Testing"],
  },
  {
    id: "midnight-rku",
    index: "03",
    status: "2026",
    type: "Game Dev · Group Project",
    title: "Midnight RKU 2.01",
    summary:
      "A fantasy game set in the FMIPA building at IPB University, where players play as a Computer Science student waking up in classroom RKU 2.01 in the middle of the night.",
    highlights: [
      "Designed game components and backgrounds from scratch using Ibis Paint X and Aseprite.",
      "Created walking, running, and idle character animations from three directional views (front, back, side).",
      "Selected for exhibition at IPB University's 2026 New Student Orientation event.",
    ],
    stack: ["GDScript", "Python", "Aseprite", "Ibis Paint X"],
  },
  {
    id: "gamitivity",
    index: "04",
    status: "2026",
    type: "Web App · Group Project",
    title: "Gamitivity",
    summary:
      "An educational web application leveraging gamification principles to support students in managing and improving their daily study routines.",
    highlights: [
      "Built responsive user interfaces translating design requirements into functional frontend code.",
      "Delivered in 1 month following structured 2-week sprints.",
    ],
    stack: ["JavaScript", "CSS", "HTML"],
  },
];

export const ACHIEVEMENTS = [
  {
    year: "2025",
    award: "1st Winner",
    title: "Design Poster, Sekolah FORCES Competition",
    highlight: true,
  },
  {
    year: "2025",
    award: "2nd Runner Up",
    title: "National Poster Competition, DINAMIKA Lampung University",
    highlight: false,
  },
  {
    year: "2025",
    award: "1st Winner",
    title: "PORSENI Painting Competition",
    highlight: true,
  },
  {
    year: "2024",
    award: "Best Project",
    title: "Hope in Action, Ecoprinting Totebag, SALAM Al Hurriyyah",
    highlight: true,
  },
  {
    year: "2023",
    award: "1st Winner",
    title: "Scout Olympiad, Metro 6 Senior High School",
    highlight: false,
  },
  {
    year: "2023",
    award: "1st Winner",
    title: "Science Olympiad, Metro 6 Senior High School",
    highlight: false,
  },
  {
    year: "2023",
    award: "1st Winner",
    title: "Poster Design GenRe Competition, Muhammadiyah Metro University",
    highlight: false,
  },
];

export const SKILL_GROUPS = [
  {
    label: "Programming Languages",
    items: ["TypeScript", "JavaScript", "Python", "Golang", "HTML", "CSS", "R", "C++", "Bash"],
  },
  {
    label: "Frameworks & Tools",
    items: ["React.js", "Next.js", "Vue.js", "Node.js", "Tailwind CSS", "Git", "Docker"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    label: "Design & Creative",
    items: ["Figma", "Canva", "Ibis Paint X", "Aseprite", "CapCut"],
  },
  {
    label: "Spoken Languages",
    items: ["Indonesian (Native)", "English (Intermediate)", "Spanish (Basic)"],
  },
];

export const HERO_HIGHLIGHTS = [
  { value: "3.46", label: "GPA / 4.00" },
  { value: "5+", label: "Leadership Roles" },
  { value: "7", label: "Competition Awards" },
  { value: "1M+", label: "MPKMB Store Reach" },
];
