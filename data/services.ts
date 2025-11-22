export type ServiceTier = "Basic" | "Mid-Level" | "Enterprise";

export type Service = {
  id: string;
  slug: string;
  name: string;
  tier: ServiceTier;
  overview: string;
  problems: string[];
  features: string[];
  technologies: string[];
  whyUs: string[];
  pricing: {
    plan: string;
    priceFrom: string;
    highlight: string;
  }[];
};

export const services: Service[] = [
  {
    id: "website-development",
    slug: "website-development",
    name: "Website Development",
    tier: "Basic",
    overview: "Responsive, fast, and SEO-optimized corporate websites tailored for global audiences.",
    problems: [
      "Outdated or non-responsive websites that lose mobile users.",
      "Slow loading pages impacting SEO and conversions.",
      "Hard-to-edit sites that require developers for every change."
    ],
    features: [
      "Next.js, React, and Tailwind-based builds",
      "SEO-first architecture and clean HTML structure",
      "Global CDN-friendly deployment patterns",
      "Contact and lead capture flows"
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Vercel", "Node.js"],
    whyUs: [
      "Experience shipping high-performing sites for international businesses.",
      "Design and engineering teams collaborate for UX + performance.",
      "Optimized for Core Web Vitals out of the box."
    ],
    pricing: [
      { plan: "Starter", priceFrom: "$999", highlight: "Single marketing website" },
      { plan: "Growth", priceFrom: "$2,499", highlight: "Multi-page corporate site with blog" },
      { plan: "Enterprise", priceFrom: "Custom", highlight: "Multi-region and localization support" }
    ]
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    name: "AI & Automation",
    tier: "Enterprise",
    overview: "End-to-end AI and workflow automation for operations, support, and decision-making.",
    problems: [
      "Manual, repetitive workflows that slow teams down.",
      "Scattered data sources with no intelligent insights.",
      "High support volumes with limited agent capacity."
    ],
    features: [
      "AI-powered chatbots and virtual assistants",
      "Automated ticket triage and routing",
      "Workflow automation across CRM, ERP, and communication tools",
      "Analytics and monitoring dashboards"
    ],
    technologies: ["Node.js", "Python", "LLM APIs", "RPA tools", "Cloud Functions"],
    whyUs: [
      "Domain understanding across finance, retail, logistics, and SaaS.",
      "Secure handling of sensitive customer and business data.",
      "Iterative approach with measurable ROI milestones."
    ],
    pricing: [
      { plan: "Pilot", priceFrom: "$4,999", highlight: "Single process or chatbot automation" },
      { plan: "Scale", priceFrom: "$14,999", highlight: "Multiple workflows + reporting" },
      { plan: "Enterprise", priceFrom: "Custom", highlight: "Organization-wide automation program" }
    ]
  }
  // TODO: add remaining services as needed
];
