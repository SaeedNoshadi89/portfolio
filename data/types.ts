// Shared content types. Every data file is checked against these, so a typo
// (for example an unknown icon name) is a compile error instead of a silent blank.

/** Logos and skill icons drawn by `components/ui/icons/TechIcon`. */
export type TechIconName =
  | "agents"
  | "langgraph"
  | "rag"
  | "evals"
  | "automation"
  | "mcp"
  | "fde"
  | "product"
  | "solution"
  | "rocket"
  | "team"
  | "mentor"
  | "python"
  | "fastapi"
  | "kotlin"
  | "java"
  | "mobile"
  | "ts"
  | "compose"
  | "kmp"
  | "prompt"
  | "next";

/** Small line icons used in the hero stats panel. */
export type StatIconName = "briefcase" | "code" | "badge" | "quote";

/** Illustrations drawn at the top of each project card. */
export type PreviewKind = "shield" | "graph" | "terminal" | "chat" | "calendar" | "rates" | "phone" | "drive";

export type SocialLink = { url: string; handle: string };

/** `number` is the international form used for tel: links, e.g. "+14245874014". */
export type PhoneNumber = { label: string; display: string; number: string };

export type Profile = {
  name: string;
  role: string;
  focus: string[];
  location: string;
  /** What kind of work I'm open to, shown as two groups in the hero. */
  availability: {
    /** e.g. Full-time, Part-time, Freelance */
    employment: string[];
    /** e.g. Remote, Open to relocation */
    workplace: string[];
  };
  /** Short introduction used in the hero and in the page description. */
  intro: string;
  /** Path to the portrait in /public, with its pixel size. */
  photo: { src: string; width: number; height: number };
  /** Path to a CV in /public (e.g. "/cv.pdf"). Empty hides the "Download CV" button. */
  cv: string;
  /** Public email. Empty hides the email links. */
  email: string;
  links: { linkedin: SocialLink; github: SocialLink; telegram: SocialLink };
  /** Where the main "Get In Touch" button goes. */
  contactLink: string;
  /** Shown as call links at the end of the page. Empty list hides them. */
  phones: PhoneNumber[];
};

export type Stat = { value: string; label: string; icon: StatIconName };

export type SkillLevel = "Expert" | "Advanced" | "Intermediate";

export type Skill = { name: string; sub: string; icon: TechIconName; level: SkillLevel; percent: number };

export type SkillRow = { title: string; lead?: boolean; skills: Skill[] };

export type SkillGroup = { title: string; blurb: string; skills: string[] };

export type ProjectCategory = "AI & Agents" | "Developer Tools" | "Mobile";

export type Project = {
  name: string;
  preview: PreviewKind;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  category: ProjectCategory;
  /** Source code link. */
  repo?: string;
  /** Live product or store link (used when there is no repo). */
  live?: string;
  /** Small note shown next to the title, e.g. "Private side project". */
  note?: string;
};

export type Job = { role: string; company: string; period: string; place: string; points: string[] };

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  kind?: string;
  detail?: string;
  /** Public verification link. Certificates with a link are shown as featured cards. */
  url?: string;
};

export type Testimonial = { quote: string; name: string; title: string; relation: string };

export type Language = { name: string; level: string };

export type JourneyStep = { year: string; title: string; text: string };

export type About = {
  paragraphs: string[];
  interests: string[];
  languages: Language[];
  journey: JourneyStep[];
};
