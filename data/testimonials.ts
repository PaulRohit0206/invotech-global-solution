export type Testimonial = {
  id: string;
  client: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    client: "FinEdge Capital",
    role: "CTO",
    quote: "InvoTech Global Solution delivered a reliable platform on schedule and were proactive throughout the engagement."
  },
  {
    id: "t2",
    client: "NovaRetail",
    role: "Head of Digital",
    quote: "Their team understood both the technical and business sides, which made decision-making fast and effective."
  }
];
