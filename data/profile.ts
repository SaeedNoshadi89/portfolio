// Who I am: identity, links and headline numbers.
// Sourced from my LinkedIn profile and public GitHub.
import type { Profile, Stat } from "./types";

export const profile: Profile = {
  name: "Saeed Noshadi",
  role: "Senior Software Engineer | AI Engineering",
  focus: ["LLM Agents", "RAG", "Evaluation", "Multi-Agent Systems", "Mobile", "Full-Stack"],
  location: "Dubai, United Arab Emirates",
  availability: {
    employment: ["Full-time", "Part-time", "Freelance"],
    workplace: ["Remote", "Open to relocation"],
  },
  intro:
    "I build agentic AI systems that hold up in production: LLM agents, RAG and the evals that make them safe to ship, backed by 8+ years of shipping mobile apps used by millions.",
  photo: { src: "/saeed.webp", width: 1086, height: 1448 },
  cv: "",
  email: "saeednoshadi89@gmail.com",
  links: {
    linkedin: { url: "https://www.linkedin.com/in/saeednoshadi/", handle: "in/saeednoshadi" },
    github: { url: "https://github.com/SaeedNoshadi89", handle: "SaeedNoshadi89" },
    telegram: { url: "https://t.me/sa8998", handle: "@sa8998" },
  },
  contactLink: "https://t.me/sa8998",
  phones: [
    { label: "Phone · US (Google Voice)", display: "+1 (424) 587-4014", number: "+14245874014" },
    { label: "Phone · Iran", display: "+98 917 343 4072", number: "+989173434072" },
  ],
};

export const stats: Stat[] = [
  { value: "8+", label: "Years Experience", icon: "briefcase" },
  { value: "5", label: "Open-Source AI Tools", icon: "code" },
  { value: "6", label: "Certifications", icon: "badge" },
  { value: "3", label: "Recommendations", icon: "quote" },
];
