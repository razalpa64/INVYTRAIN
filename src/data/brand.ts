export const BRAND = {
  name: "INVYTRA",
  tagline: "BUILD A BRIGHTER TOMORROW",
  motto: "LEARN · CREATE · CELEBRATE",
  mottoTitleCase: "Learn · Create · Celebrate",
  domain: "https://www.invytra.in",
  region: "Kerala, India · Remote Worldwide",
  email: "invytra@gmail.com",
  phoneDisplay: "+91 86061 59002",
  phoneHref: "tel:+918606159002",
  whatsappHref:
    "https://wa.me/918606159002?text=Hello%20Invytra%2C%20I%20would%20like%20to%20discuss%20an%20enquiry.",
  instagramHandle: "@invytra",
  instagramHref: "https://www.instagram.com/invytra",
  logoPath: "/brand/invytra-logo.jpg",
  markPath: "/brand/invytra-mark.png",
} as const;

export interface NavLinkItem {
  label: string;
  href: string;
  divisionCode?: string;
}

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "Learning", href: "/learning", divisionCode: "01" },
  { label: "Projects", href: "/projects", divisionCode: "02" },
  { label: "Events", href: "/events", divisionCode: "03" },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
];

export interface DivisionSummary {
  id: "learning" | "projects" | "events";
  code: string;
  pillar: "Learn" | "Create" | "Celebrate";
  domainLabel: string;
  name: string;
  shortTitle: string;
  tagline: string;
  description: string;
  href: string;
  imagePath: string;
  imageAlt: string;
  highlights: string[];
}

export const DIVISIONS: DivisionSummary[] = [
  {
    id: "learning",
    code: "01",
    pillar: "Learn",
    domainLabel: "1:1 Online Education",
    name: "Invytra Learning",
    shortTitle: "Learning",
    tagline: "Making education genuinely personal.",
    description:
      "Live one-to-one online tutoring and personalized academic mentorship tailored around each learner's pace, school syllabus, and understanding.",
    href: "/learning",
    imagePath: "/images/division-learning.jpg",
    imageAlt:
      "Calm warm-toned study desk representing personalized one-to-one online tutoring",
    highlights: [
      "1:1 Live Online Tutoring",
      "Personalized Pace & Study Plans",
      "STEM, School & Coding Mentorship",
    ],
  },
  {
    id: "projects",
    code: "02",
    pillar: "Create",
    domainLabel: "Software & Products",
    name: "Invytra Projects",
    shortTitle: "Projects",
    tagline: "Turning ideas into digital products.",
    description:
      "Custom websites, full-stack applications, digital products, and structured software builds engineered with clean architecture, documentation, and hands-on walkthroughs.",
    href: "/projects",
    imagePath: "/images/division-projects.jpg",
    imageAlt:
      "Minimalist workspace showing Invytra software engineering and digital product craft",
    highlights: [
      "Custom Websites & Digital Products",
      "Full-Stack Web & Mobile Applications",
      "Academic Capstones & Viva Walkthroughs",
    ],
  },
  {
    id: "events",
    code: "03",
    pillar: "Celebrate",
    domainLabel: "Digital Invitations",
    name: "Invytra Events",
    shortTitle: "Events",
    tagline: "Creating memorable digital experiences.",
    description:
      "Bespoke digital invitations and cinematic celebration websites featuring multi-ceremony timelines, live guest RSVP tracking, and curated photo galleries.",
    href: "/events",
    imagePath: "/images/division-events.jpg",
    imageAlt:
      "Warm ivory stationery, burnt orange silk ribbon, and smartphone invitation preview for Invytra Events",
    highlights: [
      "Bespoke Digital Invitations",
      "Real-Time Guest RSVP Tracking",
      "Interactive Event Hubs & Galleries",
    ],
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    summary: "Clarify the real goal before touching tools.",
    detail:
      "Every engagement begins with a focused conversation—whether understanding a student's learning needs, scoping a software product, or mapping out a celebration.",
  },
  {
    step: "02",
    title: "Plan",
    summary: "Define structure, milestones, and honest scope.",
    detail:
      "We set clear deliverables, timelines, and expectations in writing up front so there is zero guesswork once work begins.",
  },
  {
    step: "03",
    title: "Create",
    summary: "Craft with deliberate structure and restraint.",
    detail:
      "Mentors, engineers, and designers build thoughtfully—prioritizing clarity, reliability, and usability over unnecessary noise.",
  },
  {
    step: "04",
    title: "Deliver",
    summary: "Handover backed by genuine understanding.",
    detail:
      "From ongoing study checkpoints to code walkthroughs and live celebration links, we stay present through launch.",
  },
];

export interface PhilosophyPillar {
  index: string;
  title: string;
  body: string;
}

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    index: "01",
    title: "Substance over spectacle.",
    body: "Good digital work should feel effortless to use. We strip away visual noise so the lesson, the product, or the occasion takes center stage.",
  },
  {
    index: "02",
    title: "Ownership by design.",
    body: "Whether guiding a student, delivering source code to a founder, or launching a celebration hub for a host, we build things people genuinely understand and own.",
  },
  {
    index: "03",
    title: "Personal attention at every stage.",
    body: "Education, software, and celebrations fail when treated like assembly lines. Every engagement is shaped directly around the people using it.",
  },
];
