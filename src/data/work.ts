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
  verificationStatus: "verified-product" | "capability-showcase";
  placeholderNote?: string;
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
      "Built and operated as a flagship product of Invytra (`azhumathimayam.invytra.in`), designed to remove friction from exam revision with clean academic indexing and instant credit-weighted GPA calculators across Kerala universities.",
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
    verificationStatus: "capability-showcase",
    placeholderNote:
      "Verified Invytra Projects offering. Replace preview image with approved deployment screenshots and client attribution when published.",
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
    verificationStatus: "capability-showcase",
    placeholderNote:
      "Editable case study slot. Add verified client name, live URL, and production screenshots once cleared for portfolio display.",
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
    verificationStatus: "capability-showcase",
    placeholderNote:
      "Interactive studio preview. Replace with published host event screenshots and custom domain links with permission.",
    enquiryDivision: "events",
  },
];
