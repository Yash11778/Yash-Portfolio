import { BarChart3, Binary, Boxes, BrainCircuit, Cloud, Cpu, Database, GitPullRequest, Infinity as InfinityIcon, Leaf, PieChart, ShieldCheck, Terminal, type LucideIcon } from "lucide-react";

export type Certification = {
  title: string;
  sub: string;
  icon: LucideIcon;
  badge?: string;
  type: "ip" | "certification";
  // Shown on the homepage; everything is listed on /certifications.
  featured?: boolean;
};

// Hackathon results and papers belong in the achievements section, not here.
export const certifications: Certification[] = [
  { type: "ip", featured: true, title: "QuantLabs — Govt. of India Copyright", sub: "NLP Backtesting Engine & Portfolio Rebalancer · SW-2026023193", icon: ShieldCheck, badge: "Govt. IP" },
  { type: "ip", featured: true, title: "SkillPilot — Govt. of India Copyright", sub: "AI-Powered Career Guidance Platform · LD-20260180802", icon: ShieldCheck, badge: "Govt. IP" },
  { type: "ip", featured: true, title: "GraphRAG — Govt. of India Copyright", sub: "Optimized GraphRAG for Financial Document QA · Diary No. LD-37071/2026-CO", icon: ShieldCheck, badge: "Filed" },
  { type: "certification", featured: true, title: "Google Cloud Arcade Champion", sub: "108K+ pts · 97 Skill Badges · 416 Labs · 28 Games", icon: Cloud, badge: "Champion" },
  { type: "certification", title: "Data Mining", sub: "NPTEL · IIT Kharagpur · 2026", icon: Database, badge: "Elite" },
  { type: "certification", title: "The Joy of Computing Using Python", sub: "NPTEL · IIT Madras · 2024", icon: Terminal, badge: "Elite" },
  { type: "certification", title: "Summer Analytics 2025", sub: "IIT Guwahati · 6-week Data Science & ML program", icon: BarChart3 },
  { type: "certification", title: "Green Skills & Artificial Intelligence", sub: "AICTE · Shell · Edunet Foundation · 2026", icon: Leaf },
  { type: "certification", title: "Hacktoberfest 2026 Completionist", sub: "Open source · MLH, DEV & DigitalOcean", icon: GitPullRequest },
  { type: "certification", title: "Explainable AI", sub: "Codecademy · 2025", icon: BrainCircuit },
  { type: "certification", title: "DevOps Fundamentals", sub: "Alison · CPD certified", icon: InfinityIcon },
  { type: "certification", title: "Operating Systems", sub: "Scaler Topics · 2025", icon: Cpu },
  { type: "certification", title: "Software Engineering & ALM", sub: "Infosys Springboard · 2024", icon: Boxes },
  { type: "certification", title: "Microsoft Power BI", sub: "Infosys Springboard · 2024", icon: PieChart },
  { type: "certification", title: "Data Structures in C", sub: "Great Learning Academy", icon: Binary },
];
