// Work history, certificates and recommendations.
import type { Certification, Job, Testimonial } from "./types";

export const experience: Job[] = [
  {
    role: "AI Engineer",
    company: "Freelance",
    period: "Aug 2026 — Present",
    place: "Remote",
    points: [
      "Design and build agentic AI systems: LLM agents with tool calling, planning, memory and reasoning loops.",
      "Architect multi-agent systems where specialized agents hand off and orchestrate end-to-end workflows.",
      "Build RAG pipelines with vector databases, embeddings and semantic search over clients' private data.",
      "Ship evals (LLM-as-judge, benchmarks) and guardrails; optimize latency and cost with caching, batching and model selection.",
    ],
  },
  {
    role: "Senior Android Engineer",
    company: "VERO",
    period: "Jun 2024 — Aug 2026",
    place: "Austria · Remote",
    points: [
      "Scaled the Android app to 5M+ installs and reduced crash rates by 30%.",
      "Led the Jetpack Compose migration; Coroutines & Flow work gave a 40% improvement in interaction speed.",
      "Integrated on-device AI with ML Kit and mentored a junior Android developer.",
    ],
  },
  {
    role: "Back End Developer",
    company: "Algo Alliance",
    period: "Mar 2024 — Jun 2024",
    place: "Dubai · Remote, part-time",
    points: ["Designed RESTful APIs in NestJS for blockchain smart contract interaction."],
  },
  {
    role: "Senior Android Engineer",
    company: "Bertigo Consulting Corp",
    period: "May 2023 — May 2024",
    place: "New York · Remote",
    points: [
      "Migrated Android and iOS codebases to Kotlin Multiplatform, increasing feature delivery velocity by 30%.",
      "Refactored UI with Jetpack Compose (+20% efficiency) with full test coverage via JUnit and Turbine.",
    ],
  },
  {
    role: "Android Engineer",
    company: "DadeKavan",
    period: "Jun 2022 — May 2023",
    place: "Remote",
    points: [
      "Doubled feature delivery speed with Jetpack Compose; improved runtime performance 30% with Baseline Profiles.",
      "Built a crash detection system combining camera, GPS, Maps and sensors.",
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: "Generative AI for Software Development",
    issuer: "DeepLearning.AI",
    date: "Nov 23, 2026",
    kind: "Professional Certificate",
    detail: "3 courses · 31h 32m",
    url: "https://www.deeplearning.ai/certificates/8ac16b25-ec7a-4b16-bb90-1907c2e2ce3b",
  },
  {
    name: "Design, Develop, and Deploy Multi-Agent Systems with CrewAI",
    issuer: "DeepLearning.AI",
    date: "Nov 19, 2026",
    kind: "Course Certificate",
    detail: "13h 8m",
    url: "https://www.deeplearning.ai/certificates/bd4d6e60-9696-4aa7-a361-e43e5e9e5682",
  },
  {
    name: "Agentic AI",
    issuer: "DeepLearning.AI",
    date: "Nov 14, 2026",
    kind: "Course Certificate",
    detail: "9h 55m",
    url: "https://www.deeplearning.ai/certificates/aa297523-c521-400c-9556-a5a4c2712ff5",
  },
  { name: "Agile with Atlassian Jira", issuer: "Coursera", date: "Feb 2021" },
  { name: "Software Architecture", issuer: "Coursera", date: "Dec 2019" },
  { name: "Kotlin for Java Developers", issuer: "JetBrains", date: "Oct 2019" },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "You give him a feature and it ships clean, tested, and usually better thought out than the original spec. … He went from reading about LLMs to building a working RAG system … in a few weeks.",
    name: "Mohammad Hossein Tahmasebi",
    title: "AI Transformation Lead @ Technolife",
    relation: "Worked together on the Android team at VERO",
  },
  {
    quote:
      "He has exceptional coding skills and a deep understanding of both programming and design aspects, a great developer with very strong problem-solving skills.",
    name: "Mehdi Dorreh",
    title: "Android Engineer at Quandoo",
    relation: "Worked together at Machine Ventures and iamCalendar",
  },
  {
    quote:
      "Saeed is wonderful to work with. He is forward-thinking, supportive, and reliable, and he is the go-to person when you want to work in uncharted territory.",
    name: "Ehsan Hasani",
    title: "Software Engineer",
    relation: "Managed Saeed directly",
  },
];

/** Where visitors can read the full recommendations. */
export const recommendationsUrl = "https://www.linkedin.com/in/saeednoshadi/details/recommendations/";
