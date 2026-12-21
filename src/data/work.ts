export type WorkDivision = "Product" | "Projects" | "Events";

export interface WorkItem {
  slug: string;
  title: string;
  division: WorkDivision;
  category: string;
  summary: string;
  description: string;
  capabilities: string[];
  stackOrFormat: string[];
  imagePath: string;
  imageAlt: string;
  liveUrl?: string;
  verificationStatus: "verified-product" | "service-blueprint";
  enquiryDivision: "projects" | "events";
}

export const SELECTED_WORK: WorkItem[] = [
  {
    slug: "azhumathi-mayam-platform",
    title: "Azhumathi Mayam — University Study & GPA Platform",
    division: "Product",
    category: "Invytra Product // Educational Web Platform",
    summary:
      "An independent product built by Invytra giving university students structured study notes, syllabus PDFs, previous question papers, and SGPA/CGPA calculators.",
    description:
      "Built and operated as a flagship product of Invytra at azhumathimayam.invytra.in, designed to remove friction from exam revision with clean academic indexing and instant credit-weighted GPA calculators across Kerala universities.",
    capabilities: [
      "Organized notes, syllabus PDFs, and previous year question papers",
      "Instant SGPA & CGPA calculators (KTU, Calicut, MG, Kerala, Kannur, CUSAT)",
      "Fast, mobile-first student experience built and maintained by Invytra",
    ],
    stackOrFormat: ["Invytra Product", "Web Platform", "Academic Utilities"],
    imagePath: "/images/work-platform.jpg",
    imageAlt:
      "Minimal studio display showcasing the Azhumathi Mayam web platform built by Invytra",
    liveUrl: "https://azhumathimayam.invytra.in",
    verificationStatus: "verified-product",
    enquiryDivision: "projects",
  },
  {
    slug: "pikachu-arcade",
    title: "Pikachu Arcade — Two-Player Browser Games",
    division: "Product",
    category: "Invytra Product // Interactive Web Arcade",
    summary:
      "Twenty free browser games built for two players—chess, checkers, battleship, cards, quizzes and more—connected instantly via private five-letter room codes.",
    description:
      "Built and operated as an interactive consumer product of Invytra at pikachu.invytra.in. Designed for zero-friction two-player play across mobile and desktop browsers—open a private room, share a five-letter code, and play together with no downloads or accounts.",
    capabilities: [
      "Twenty classic two-player browser games including chess, checkers, battleship, cards, and quizzes",
      "Instant five-letter private room codes with zero sign-up or installation required",
      "Fast, mobile-first browser responsiveness engineered for two-player sessions anywhere",
    ],
    stackOrFormat: ["Invytra Product", "Real-Time Web Arcade", "20 Browser Games"],
    imagePath: "/images/work-arcade.jpg",
    imageAlt:
      "Warm travertine stone and tactile two-player strategy game pieces representing Pikachu Arcade by Invytra",
    liveUrl: "https://pikachu.invytra.in",
    verificationStatus: "verified-product",
    enquiryDivision: "projects",
  },
  {
    slug: "smart-attendance-recognition",
    title: "Smart Attendance & Facial Recognition System",
    division: "Projects",
    category: "Computer Vision & Web Engineering",
    summary:
      "Biometric recognition pipeline paired with an administrative analytics dashboard, exportable attendance logs, and a student records portal.",
    description:
      "A structured full-stack and computer-vision architecture engineered under Invytra Projects—demonstrating how automated classroom or institutional attendance can remain transparent, auditable, and easy to defend.",
    capabilities: [
      "Real-time facial detection and identity matching workflow",
      "Role-aware dashboard with attendance summaries and CSV exports",
      "Full system architecture diagram and viva walkthrough documentation",
    ],
    stackOrFormat: ["Python", "Computer Vision", "Next.js", "PostgreSQL"],
    imagePath: "/images/division-projects.jpg",
    imageAlt:
      "Editorial engineering desk representing Invytra Projects software builds",
    verificationStatus: "service-blueprint",
    enquiryDivision: "projects",
  },
  {
    slug: "custom-saas-capstone-architecture",
    title: "Custom SaaS MVP & Web Platform Architecture",
    division: "Projects",
    category: "Full-Stack Product Development",
    summary:
      "Modular Next.js, Node.js, and PostgreSQL web application foundation built for founders, businesses, and final-year software engineering builds.",
    description:
      "Designed to carry ideas from early specifications to maintainable production codebases—combining authentication, relational data modeling, responsive UI systems, and deployment readiness.",
    capabilities: [
      "Responsive multi-role web interface with clean API boundaries",
      "Relational schema design, validation, and environment isolation",
      "Setup guide, repository handover, and technical walkthrough",
    ],
    stackOrFormat: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    imagePath: "/images/hero-editorial.jpg",
    imageAlt:
      "Architectural stone and burnt-orange sculpture representing Invytra structural product engineering",
    verificationStatus: "service-blueprint",
    enquiryDivision: "projects",
  },
  {
    slug: "cinematic-wedding-rsvp-hub",
    title: "Bespoke Digital Invitation & Guest RSVP Hub",
    division: "Events",
    category: "Invytra Events // Digital Celebration Site",
    summary:
      "Custom celebration website combining editorial storytelling, multi-ceremony schedules, venue navigation, and live guest RSVP tracking.",
    description:
      "Built under Invytra Events to replace static PDFs and forwarded images with a refined, mobile-first invitation hub—giving guests instant timings, directions, and one-tap RSVPs via WhatsApp.",
    capabilities: [
      "Multi-event itinerary timeline with venue map links",
      "Real-time guest RSVP confirmation and headcount tracking",
      "Mobile-first photo gallery and custom shareable celebration link",
    ],
    stackOrFormat: ["Custom Event Website", "Interactive RSVP", "Mobile-First"],
    imagePath: "/images/division-events.jpg",
    imageAlt:
      "Tactile invitation stationery, burnt orange silk ribbon, and smartphone invitation preview",
    verificationStatus: "service-blueprint",
    enquiryDivision: "events",
  },
];
