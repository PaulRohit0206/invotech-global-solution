export type ProjectLevel = "Starter" | "Intermediate" | "Advanced";

export type Project = {
  id: string;
  slug: string;
  name: string;
  level: ProjectLevel;
  client: string;
  description: string;
  problem: string;
  solution: string;
  stack: string[];
  beforeImpact: string;
  afterImpact: string;
};

export const projects: Project[] = [
  {
    id: "business-website",
    slug: "business-website",
    name: "Global Business Website",
    level: "Starter",
    client: "Regional B2B Services Company",
    description: "Corporate website redesign with a focus on inbound leads and global-ready branding.",
    problem: "The client had an outdated, non-responsive site that generated very few leads.",
    solution: "We rebuilt the site with a modern Next.js stack, lead funnels, and analytics to track conversions.",
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    beforeImpact: "Low mobile usability, poor SEO, unclear CTA.",
    afterImpact: "30% increase in lead submissions within the first 90 days."
  },
  {
    id: "ai-chatbot",
    slug: "ai-chatbot",
    name: "AI Support Chatbot",
    level: "Advanced",
    client: "SaaS Productivity Platform",
    description: "AI-driven support assistant trained on product documentation and ticket history.",
    problem: "Support team was overwhelmed with repetitive queries and slow resolution times.",
    solution: "We implemented an AI chatbot integrated with their help center, routing complex issues to human agents.",
    stack: ["Node.js", "LLM APIs", "Vector Database", "Next.js"],
    beforeImpact: "High support backlog and delayed first response.",
    afterImpact: "40% reduction in support volume and faster resolutions for remaining tickets."
  }
];
