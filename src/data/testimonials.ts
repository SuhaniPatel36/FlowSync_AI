export interface Testimonial {
  name: string;
  role: string;
  company: string;
  feedback: string;
  initials: string;
  metric: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Jenkins",
    role: "VP of Operations",
    company: "CloudScale Systems",
    feedback: "FlowSync AI completely changed how we handle customer onboarding data. We replaced three separate brittle scripts with a single automated workflow. Our manual verification step is gone, saving our team 35+ hours every week.",
    initials: "SJ",
    metric: "Saved 35h/week"
  },
  {
    name: "Arjun Mehta",
    role: "Lead Analytics Architect",
    company: "Fintech Core",
    feedback: "The AI data cleaning capability is magic. It handles bad dates, malformed JSON, and currency fields with 99.8% precision automatically. We've connected PostgreSQL directly to Slack and our BI tools in less than an hour.",
    initials: "AM",
    metric: "99.8% precision"
  },
  {
    name: "Elena Rostova",
    role: "Chief Technology Officer",
    company: "DevFlow Inc",
    feedback: "In fintech, security is everything. FlowSync's SOC2 compliance and enterprise data isolated environments made it a no-brainer. We process over 15 million transactions monthly with absolutely zero downtime.",
    initials: "ER",
    metric: "15M+ txn/mo"
  }
];
