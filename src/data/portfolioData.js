/**
 * Portfolio Projects & Toolkit Data (synced from CV, concise copy)
 */

export const LIVE_PROJECTS = [
  {
    id: "degan-check",
    index: "01",
    badge: "E-Commerce Web App",
    period: "2026",
    title: "Degan Check",
    subtitle: "Fresh Coconut Digital Storefront · Lampung",
    liveUrl: "https://degan-check.vercel.app/",
    displayHost: "degan-check.vercel.app",
    githubUrl: "https://github.com/dolisyyurni/degan_check",
    description:
      "Full-stack e-commerce platform digitalizing coconut sales in Lampung with Clerk auth, Sanity headless CMS, and QRIS receipt verification.",
    highlights: [
      {
        label: "Auth & CMS",
        detail: "Clerk authentication (20+ accounts) paired with Sanity CMS catalog control.",
      },
      {
        label: "QRIS + WhatsApp",
        detail: "Cloudinary receipt upload with automated WhatsApp order alerts to admin.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Sanity", "Clerk", "Cloudinary"],
    reverse: false,
  },
  {
    id: "midnight-rku",
    index: "02",
    badge: "Game Dev · Exhibited",
    period: "2026",
    title: "Midnight RKU 2.01",
    subtitle: "IPB FMIPA Fantasy Game · Group Project",
    liveUrl: "https://rku201.vercel.app/",
    displayHost: "rku201.vercel.app",
    githubUrl: "",
    description:
      "Fantasy game set inside IPB's FMIPA building where a CS student wakes up in RKU 2.01 at midnight. Exhibited at IPB 2026 New Student Orientation.",
    highlights: [
      {
        label: "Custom Pixel Art",
        detail: "Components and backgrounds crafted from scratch in Ibis Paint X & Aseprite.",
      },
      {
        label: "Directional Sprites",
        detail: "Idle, walking & running animations across front, back, and side perspectives.",
      },
    ],
    stack: ["GDScript", "Python", "Aseprite", "Ibis Paint X"],
    reverse: true,
  },
];

export const NUTRIVA_PROJECT = {
  id: "nutriva",
  index: "03",
  status: "On Going",
  title: "NutriVa",
  subtitle: "Hospital Nutrition Management System",
  summary:
    "Full-stack web app streamlining patient records, nutritional assessments, and dietary monitoring for hospital dietitians.",
  metrics: [
    "50+ patient records",
    "20+ nutritionists",
    "Role-based access & E2E tests",
  ],
  stack: ["Vue.js", "TypeScript", "Golang", "PostgreSQL"],
};

export const SKILL_GROUPS = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Golang", "HTML", "CSS", "R", "C++", "Bash"],
  },
  {
    label: "Frameworks",
    items: ["React.js", "Next.js", "Vue.js", "Node.js", "Tailwind CSS", "Git", "Docker"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    label: "Design",
    items: ["Figma", "Canva", "Ibis Paint X", "Aseprite", "CapCut"],
  },
  {
    label: "Spoken",
    items: ["Indonesian (Native)", "English (Intermediate)", "Spanish (Basic)"],
  },
];

export const HERO_HIGHLIGHTS = [
  { value: "3.46", label: "GPA / 4.00" },
  { value: "5+", label: "Leadership Roles" },
  { value: "1M+", label: "MPKMB Store Reach" },
  { value: "3+", label: "Shipped Projects" },
];
