export interface CurrencyConfig {
  symbol: string;
  rate: number;
  regionalTariff: number;
  locale: string;
}

export interface PlanConfig {
  id: string;
  name: string;
  tagline: string;
  baseMonthlyUSD: number;
  popular?: boolean;
  features: string[];
}

export const pricingMatrix = {
  plans: {
    starter: {
      id: "starter",
      name: "Starter",
      tagline: "Essential automation for growing teams",
      baseMonthlyUSD: 19,
      features: [
        "5 automated workflows",
        "10,000 records per month",
        "Basic real-time analytics",
        "Standard email support",
        "Community integrations",
        "1 team member slot"
      ]
    } as PlanConfig,
    professional: {
      id: "professional",
      name: "Professional",
      tagline: "Complete toolkit for active operations",
      baseMonthlyUSD: 49,
      popular: true,
      features: [
        "Unlimited workflows",
        "100,000 records per month",
        "Advanced flow analytics",
        "Team collaboration & RBAC",
        "Priority 2hr support",
        "All Standard & Custom integrations",
        "Up to 10 team members"
      ]
    } as PlanConfig,
    enterprise: {
      id: "enterprise",
      name: "Enterprise",
      tagline: "Uncompromised power and compliance",
      baseMonthlyUSD: 99,
      features: [
        "Custom automation limits",
        "Private internal integrations",
        "SSO, SAML & advanced audit logs",
        "Dedicated Solutions Engineer",
        "Custom SLA guarantees",
        "Unlimited historical data retention",
        "Custom dedicated hardware options"
      ]
    } as PlanConfig
  },

  currencies: {
    USD: {
      symbol: "$",
      rate: 1,
      regionalTariff: 1,
      locale: "en-US"
    } as CurrencyConfig,
    INR: {
      symbol: "₹",
      rate: 83,
      regionalTariff: 0.72,
      locale: "en-IN"
    } as CurrencyConfig,
    EUR: {
      symbol: "€",
      rate: 0.92,
      regionalTariff: 1.05,
      locale: "de-DE"
    } as CurrencyConfig
  },

  billing: {
    monthly: {
      id: "monthly",
      name: "Monthly",
      months: 1,
      discount: 1
    },
    annual: {
      id: "annual",
      name: "Annual",
      months: 12,
      discount: 0.8 // 20% discount
    }
  }
};
