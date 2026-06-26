export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
  metric?: string;
  accentColor: string;
  previewData?: {
    type: "bar" | "workflow" | "status" | "connections" | "report";
    label?: string;
    value?: string;
  };
}

export const features: Feature[] = [
  {
    id: "ai-processing",
    title: "AI Data Processing",
    description: "Intelligently clean, structure, and enrich messy, unstructured data sources using context-aware LLMs with zero-shot learning.",
    iconName: "Cpu",
    metric: "99.8% Accuracy",
    accentColor: "from-[#FFC801] to-[#FF9932]",
    previewData: {
      type: "status",
      label: "AI Parse Rate",
      value: "4.8k recs/sec"
    }
  },
  {
    id: "workflow-automation",
    title: "Intelligent Workflows",
    description: "Design multi-step pipelines with logic branches, error-recovery, and AI decision nodes that run reliably on every event.",
    iconName: "GitMerge",
    metric: "< 15ms Latency",
    accentColor: "from-[#FF9932] to-[#FFC801]",
    previewData: {
      type: "workflow",
      label: "Active Pipelines",
      value: "14.2k runs/hr"
    }
  },
  {
    id: "real-time-analytics",
    title: "Real-Time Insights",
    description: "Process streams of events with ultra-low latency and generate instant operational dashboards with zero performance hit.",
    iconName: "LineChart",
    metric: "Sub-second Query",
    accentColor: "from-[#D9E8E2] to-[#89a5ad]",
    previewData: {
      type: "bar",
      label: "Throughput",
      value: "124,800 EPS"
    }
  },
  {
    id: "secure-integrations",
    title: "Secure Integrations",
    description: "Connect to databases, message queues, and cloud files with military-grade AES-256 encryption and isolated network environments.",
    iconName: "ShieldCheck",
    metric: "SOC2 Type II",
    accentColor: "from-[#114C5A] to-[#244655]",
    previewData: {
      type: "connections",
      label: "Active Bridges",
      value: "8 Secure API Links"
    }
  },
  {
    id: "smart-reporting",
    title: "Smart Report Engine",
    description: "Auto-generate executive briefings, audit logs, and anomaly reports, and distribute them dynamically via Slack, Teams, or email.",
    iconName: "FileSpreadsheet",
    metric: "Auto-Generated",
    accentColor: "from-[#FF9932] to-[#FFC801]",
    previewData: {
      type: "report",
      label: "Daily Briefings",
      value: "100% Automated"
    }
  },
  {
    id: "api-connectivity",
    title: "API Connectivity",
    description: "Deploy any automated flow as a highly available webhook, REST, or GraphQL endpoint with auto-generated OpenAPI definitions.",
    iconName: "Terminal",
    metric: "99.99% Uptime",
    accentColor: "from-[#114C5A] to-[#244655]",
    previewData: {
      type: "status",
      label: "Endpoint SLA",
      value: "99.999% Guaranteed"
    }
  }
];
