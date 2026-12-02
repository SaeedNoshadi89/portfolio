// About me: story, interests, languages and learning path.
import type { About } from "./types";

export const about: About = {
  paragraphs: [
    "I'm a software engineer who moved from mobile into AI engineering. Today I work as a freelance AI engineer, designing autonomous agents, multi-agent workflows and retrieval pipelines for clients, and taking them from proof of concept to production.",
    "My background is in mobile engineering: Android and iOS apps with Kotlin, Java and Kotlin Multiplatform, and performance work on apps at real scale. That shaped how I build AI systems — measured, tested, and treated as production software rather than demos.",
  ],
  interests: [
    "Safety and control for tool-calling agents",
    "Developer tools for AI-assisted coding",
    "Evaluation: LLM-as-judge, benchmarks, guardrails",
    "On-device AI and agent-ready Android apps",
    "Open source and writing practical guides",
  ],
  languages: [{ name: "English", level: "B2 · Upper-intermediate" }],
  journey: [
    { year: "2019", title: "Foundations", text: "Kotlin for Java Developers (JetBrains) and Software Architecture (Coursera); early Android work at Machine Ventures and iamCalendar." },
    { year: "2022", title: "Android Engineer", text: "Compose-first delivery at DadeKavan; Baseline Profiles and a sensor-driven crash detection system." },
    { year: "2023", title: "Going multiplatform", text: "Migrated Android and iOS codebases to Kotlin Multiplatform at Bertigo Consulting." },
    { year: "2024", title: "Backend & scale", text: "NestJS APIs for blockchain contracts, then Senior Android at VERO, scaling to 5M+ installs." },
    { year: "2026", title: "AI Engineer", text: "Agents, RAG and evals full-time; DeepLearning.AI certificates in Agentic AI, multi-agent systems with CrewAI, and Generative AI for Software Development." },
  ],
};
