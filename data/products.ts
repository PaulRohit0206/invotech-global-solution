export type Product = {
  id: string;
  slug: string;
  name: string;
  category: "SaaS";
  tagline: string;
  features: string[];
  businessBenefits: string[];
  pricingModel: {
    plan: string;
    price: string;
    billing: "monthly" | "yearly";
    highlight: string;
  }[];
};

export const products: Product[] = [
  {
    id: "social-media-scheduler",
    slug: "social-media-scheduler",
    name: "Social Media Scheduler",
    category: "SaaS",
    tagline: "Plan, schedule, and analyze social content across platforms from a single dashboard.",
    features: [
      "Multi-channel scheduling and calendar view",
      "Team collaboration and approval flows",
      "Performance analytics and content recommendations"
    ],
    businessBenefits: [
      "Save marketing team hours every week.",
      "Maintain consistent cross-channel brand presence.",
      "Improve content ROI using performance insights."
    ],
    pricingModel: [
      { plan: "Starter", price: "$19", billing: "monthly", highlight: "Solo marketers and freelancers" },
      { plan: "Team", price: "$79", billing: "monthly", highlight: "Growing marketing teams" },
      { plan: "Enterprise", price: "Custom", billing: "yearly", highlight: "Large multi-brand organizations" }
    ]
  },
  {
    id: "ai-chatbot-platform",
    slug: "ai-chatbot-platform",
    name: "AI Chatbot Platform",
    category: "SaaS",
    tagline: "Intelligent chatbots for support, sales, and internal help desks.",
    features: [
      "Multi-channel support (web, WhatsApp, in-app)",
      "Knowledge base integration",
      "Analytics and conversation insights"
    ],
    businessBenefits: [
      "Reduce first-response time.",
      "Deflect repetitive queries from human agents.",
      "Provide 24/7 self-service support."
    ],
    pricingModel: [
      { plan: "Growth", price: "$149", billing: "monthly", highlight: "SMB support teams" },
      { plan: "Scale", price: "$399", billing: "monthly", highlight: "SaaS and marketplace platforms" },
      { plan: "Enterprise", price: "Custom", billing: "yearly", highlight: "Global support operations" }
    ]
  }
];
