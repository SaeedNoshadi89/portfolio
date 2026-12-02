// Skills: headline tiles (with self-assessed levels) and the full grouped list.
import type { SkillGroup, SkillRow } from "./types";

export const skillRows: SkillRow[] = [
  {
    title: "AI Engineering",
    lead: true,
    skills: [
      { name: "LLM Agents & Tool Calling", sub: "Planning · memory · reasoning loops", icon: "agents", level: "Advanced", percent: 90 },
      { name: "Multi-Agent Systems", sub: "LangGraph · CrewAI", icon: "langgraph", level: "Advanced", percent: 85 },
      { name: "RAG & Vector Search", sub: "Embeddings · semantic search", icon: "rag", level: "Advanced", percent: 90 },
      { name: "Evals & Guardrails", sub: "LLM-as-judge · benchmarks", icon: "evals", level: "Advanced", percent: 85 },
      { name: "Agentic Workflow Automation", sub: "AI-driven business processes", icon: "automation", level: "Advanced", percent: 85 },
      { name: "MCP & LLM APIs", sub: "Claude · OpenAI · open models", icon: "mcp", level: "Advanced", percent: 85 },
    ],
  },
  {
    title: "Product & Client Delivery",
    skills: [
      { name: "Forward Deployed Engineering", sub: "Embedded with clients, idea → production", icon: "fde", level: "Advanced", percent: 90 },
      { name: "Product Thinking", sub: "Turning user needs into features", icon: "product", level: "Advanced", percent: 85 },
      { name: "Solution Design", sub: "Business requirements → AI architecture", icon: "solution", level: "Advanced", percent: 85 },
      { name: "Proof of Concept → Production", sub: "Prototype fast, ship reliably", icon: "rocket", level: "Advanced", percent: 85 },
      { name: "Cross-functional Collaboration", sub: "Product · design · stakeholders", icon: "team", level: "Advanced", percent: 90 },
      { name: "Mentoring & Code Review", sub: "Pairing · technical guidance", icon: "mentor", level: "Advanced", percent: 85 },
    ],
  },
  {
    title: "Software & Mobile Engineering",
    skills: [
      { name: "Python", sub: "Agents · libraries · CLIs", icon: "python", level: "Advanced", percent: 90 },
      { name: "FastAPI", sub: "AI backends · REST APIs", icon: "fastapi", level: "Advanced", percent: 80 },
      { name: "Kotlin", sub: "Mobile · server-side", icon: "kotlin", level: "Expert", percent: 95 },
      { name: "Java", sub: "Mobile · backend", icon: "java", level: "Advanced", percent: 85 },
      { name: "Mobile Engineering", sub: "Android · iOS · Kotlin Multiplatform", icon: "mobile", level: "Expert", percent: 95 },
      { name: "TypeScript & NestJS", sub: "REST APIs · backends", icon: "ts", level: "Intermediate", percent: 75 },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Agents & Orchestration",
    blurb: "Autonomous agents and the workflows that coordinate them.",
    skills: ["LLM Agents", "Tool Calling", "Planning & Memory", "Reasoning Loops", "Multi-Agent Systems", "Agent Handoffs", "Agentic Workflow Automation", "LangGraph", "CrewAI", "LangChain", "MCP"],
  },
  {
    title: "Retrieval, Evals & LLM Ops",
    blurb: "Grounding models in data and proving they work.",
    skills: ["RAG", "Vector Databases", "Embeddings", "Semantic Search", "Prompt Engineering", "Structured Outputs", "Evals & LLM-as-judge", "Benchmarks", "Guardrails", "Caching & Batching", "Model Selection", "Cost & Latency Optimization"],
  },
  {
    title: "Models & AI Platforms",
    blurb: "The models and APIs I build on.",
    skills: ["Claude API", "OpenAI API", "Open-Source LLMs", "Hugging Face", "Gemini & AICore", "On-device AI (ML Kit)", "Android AppFunctions"],
  },
  {
    title: "Product & Client Delivery",
    blurb: "Working directly with clients and teams to ship what matters.",
    skills: ["Forward Deployed Engineering", "Client Discovery", "Requirements → Solutions", "Solution Architecture", "Proof of Concept → Production", "Product Thinking", "Privacy-first Features", "Cross-functional Collaboration", "Stakeholder Communication", "Technical Mentoring", "Code Review"],
  },
  {
    title: "Mobile Engineering",
    blurb: "Native and cross-platform apps, built for scale.",
    skills: ["Android", "iOS (via KMP)", "Kotlin Multiplatform", "Kotlin", "Java", "Coroutines & Flow", "Mobile Performance", "Baseline Profiles", "On-device ML", "Room", "JUnit & Turbine", "Clean Architecture"],
  },
  {
    title: "Backend, Web & Tooling",
    blurb: "APIs, web front ends, and how the work gets shipped.",
    skills: ["Python", "FastAPI", "TypeScript", "NestJS", "REST APIs", "Next.js", "React", "Git", "Claude Code", "Codex", "Jira & Agile"],
  },
];
