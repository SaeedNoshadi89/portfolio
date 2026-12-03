// Page structure and interface copy: navigation, section headings and button labels.
// Change wording here; components only lay it out.

/** Sections in page order. Used by the top navigation and the footer. */
export const navSections = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navSections)[number]["id"];

export const sections = {
  hero: {
    availableLabel: "Available for work",
    employmentLabel: "Employment",
    workplaceLabel: "Work",
    greeting: "Hi, I'm",
    primaryCta: "View My Work",
    cvCta: "Download CV",
    linkedinCta: "View LinkedIn",
    scrollHint: "Scroll down",
  },
  skills: {
    chip: "My expertise",
    title: "Skills & Technologies",
    leadBadge: "Primary focus",
    more: "View All Skills",
    less: "Show Less",
  },
  projects: {
    chip: "Featured work",
    title: "Selected Projects",
    more: "View All Projects",
    less: "Show Less",
    /** How many projects show before "View All". */
    initialCount: 4,
  },
  about: {
    chip: "About me",
    title: "From Android at scale",
    titleAccent: "to AI agents",
    labels: {
      interests: "What I'm into",
      languages: "Languages",
      journey: "Learning path",
      experience: "Experience",
      certifications: "Certifications",
      testimonials: "What colleagues say",
      readOnLinkedIn: "Read on LinkedIn",
      verify: "Verify certificate",
    },
  },
  contact: {
    kicker: "Let's build something",
    title: "Amazing together",
    emoji: "👋",
    text: "I'm available for full-time, part-time and freelance work, remote or with relocation for the right team: AI agents, agentic AI and multi-agent systems, RAG systems, AI workflow automation, or bringing AI into a mobile product.",
    cta: "Get In Touch",
    navCta: "Let's Talk",
  },
  footer: {
    rights: "All rights reserved.",
    backToTop: "Back to Top",
  },
} as const;
