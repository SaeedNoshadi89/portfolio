// Projects, in display order. The first `sections.projects.initialCount` are shown before "View All".
import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "Toolbound",
    preview: "shield",
    tagline: "Safer, production-ready tools for AI agents",
    description:
      "An open-source Python library for defining agent tools contract-first and secure by default, so agents can use real APIs and Python functions without getting too much power.",
    highlights: [
      "Validates every model-generated tool call",
      "Enforces authorization and network rules (SSRF-hardened)",
      "Human approval for destructive actions",
      "Shapes and token-budgets tool output",
    ],
    tech: ["Python", "AI Agents", "Security", "REST"],
    category: "AI & Agents",
    repo: "https://github.com/SaeedNoshadi89/toolbound",
  },
  {
    name: "FlowLens",
    preview: "graph",
    tagline: "Turn a codebase into an interactive architecture map",
    description:
      "Static analysis that maps frontend → API → backend paths, module dependencies, database and external calls, and AI agent workflows, including LangGraph routing.",
    highlights: [
      "Every edge labeled Observed, Inferred or Unresolved",
      "Source-level evidence with file and line references",
      "Fully local: never executes analyzed code",
      "CLI plus Claude Code and Codex plugins",
    ],
    tech: ["JavaScript", "Static Analysis", "LangGraph", "CLI"],
    category: "Developer Tools",
    repo: "https://github.com/SaeedNoshadi89/flowlens",
  },
  {
    name: "AgentMeter",
    preview: "terminal",
    tagline: "All your AI coding agents' usage in one place",
    description:
      "A dependency-free, single-file Python tool that tracks Claude Code and Codex 5-hour and weekly limits, and OpenCode provider budgets.",
    highlights: [
      "Auto-detects installed coding agents",
      "Multiple Claude accounts at once",
      "Status-line integration and JSON output",
      "brew install SaeedNoshadi89/tap/agentmeter",
    ],
    tech: ["Python", "CLI", "Homebrew"],
    category: "Developer Tools",
    repo: "https://github.com/SaeedNoshadi89/agentmeter",
  },
  {
    name: "VERO",
    preview: "phone",
    tagline: "Social app · 5M+ downloads on Google Play",
    description:
      "Senior Android engineer on VERO: led the Jetpack Compose migration, cut crashes by 30% and shipped privacy-first content sharing with on-device ML.",
    highlights: ["Jetpack Compose migration", "+40% interaction speed with Coroutines & Flow", "On-device AI with ML Kit"],
    tech: ["Kotlin", "Coroutines & Flow", "ML Kit", "Mobile"],
    category: "Mobile",
    live: "https://play.google.com/store/apps/details?id=co.vero.app",
    note: "Senior engineer · 2024–2026",
  },
  {
    name: "Gizo",
    preview: "drive",
    tagline: "Driving assistant with crash detection",
    description:
      "Android engineer at DadeKavan on Gizo by Artificient Mobility Intelligence: an app that records the road ahead, gives real-time driving assistance and detects accidents.",
    highlights: [
      "Crash detection with camera, GPS, Maps and sensors",
      "2× faster feature delivery with Jetpack Compose",
      "30% faster runtime with Baseline Profiles",
    ],
    tech: ["Kotlin", "Camera & Sensors", "Maps"],
    category: "Mobile",
    live: "https://play.google.com/store/apps/details?id=de.artificient.gizo",
    note: "Android engineer · 2022–2023",
  },
  {
    name: "AI Coach",
    preview: "chat",
    tagline: "RAG-based coaching assistant",
    description:
      "A side project built with a former VERO teammate: a working RAG system with careful prompt testing and API cost control.",
    highlights: ["Retrieval-augmented generation", "Multi-step flows with LangGraph", "Prompt evaluation and cost tuning"],
    tech: ["Python", "LangChain", "LangGraph", "OpenAI", "Claude"],
    category: "AI & Agents",
    note: "Private side project",
  },
  {
    name: "Jalali Calendar MCP",
    preview: "calendar",
    tagline: "MCP server for a lawyer's case calendar",
    description:
      "A read-only MCP server that exposes deadlines, hearings and tasks to AI assistants, with both Jalali and Gregorian dates.",
    highlights: ["Model Context Protocol server", "Jalali ⇄ Gregorian dates", "Read-only by design"],
    tech: ["Python", "MCP"],
    category: "AI & Agents",
    repo: "https://github.com/SaeedNoshadi89/jalali-calendar-mcp",
  },
  {
    name: "TGJU Rates MCP",
    preview: "rates",
    tagline: "Live exchange rates for agents",
    description:
      "An MCP server and Python library for current Iranian free-market exchange rates in Rial (IRR) from tgju.org.",
    highlights: ["MCP server and importable library", "Current free-market rates"],
    tech: ["Python", "MCP", "Web data"],
    category: "AI & Agents",
    repo: "https://github.com/SaeedNoshadi89/tgju-rates-mcp",
  },
];
