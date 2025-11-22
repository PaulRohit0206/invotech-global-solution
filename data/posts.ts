export type BlogCategory = "Technology" | "IT Trends" | "Cloud" | "AI & ML" | "Software Development" | "Business Scaling";

export type Post = {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  body: string;
  publishedAt: string;
};

export const posts: Post[] = [
  {
    slug: "modernizing-it-operations-with-cloud-native-architectures",
    title: "Modernizing IT Operations with Cloud-Native Architectures",
    category: "Cloud",
    excerpt: "How global enterprises are using cloud-native design to improve reliability, speed, and cost efficiency.",
    body: "Cloud-native architectures help enterprises move away from monolithic systems and into flexible, scalable platforms. At InvoTech Global Solution, we help teams adopt microservices, containerization, and managed cloud services in a pragmatic way...",
    publishedAt: "2025-10-01"
  },
  {
    slug: "using-ai-to-scale-customer-support",
    title: "Using AI to Scale Customer Support Without Losing Quality",
    category: "AI & ML",
    excerpt: "AI chatbots and virtual assistants can transform support operations when implemented with the right domain knowledge.",
    body: "AI is not about replacing human agents. Instead, it handles repetitive, well-defined questions so your team can focus on high-value interactions. We have deployed AI assistants for SaaS and retail companies that reduced their ticket volume dramatically...",
    publishedAt: "2025-10-15"
  }
];
