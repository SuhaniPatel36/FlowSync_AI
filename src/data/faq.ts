export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "What is AI data automation?",
    answer: "AI data automation refers to using machine learning models and large language models (LLMs) to automatically ingest, clean, structure, validate, and move data between different systems. Unlike traditional rule-based ETL software which breaks when formats change, FlowSync AI adapts to schemas, resolves data inconsistencies, and writes natural summaries of complex data automatically."
  },
  {
    question: "Can FlowSync AI connect to our existing tools?",
    answer: "Yes, FlowSync AI supports over 120 standard connectors out of the box, including databases (PostgreSQL, MySQL, MongoDB), cloud storage (S3, GCS), productivity apps (Google Sheets, Notion, Airtable, Slack), CRM software (Salesforce, HubSpot), and custom secure REST/GraphQL APIs."
  },
  {
    question: "Is my business data secure?",
    answer: "Absolutely. FlowSync AI is SOC 2 Type II compliant. All transit data is protected by TLS 1.3 and stored assets use AES-256 military-grade encryption. We offer isolated database bridges, automated credential rotation, and detailed audit trails. For enterprise users, we also offer zero-retention data policies where data is processed in-memory and never cached."
  },
  {
    question: "Can non-technical users build workflows?",
    answer: "Yes, we designed our visual editor specifically for cross-functional collaboration. Operations specialists and analysts can assemble multi-step workflows, configure AI processing steps in plain English, and set up alerts without writing code. For developers, we also offer custom JS/Python blocks and REST API triggers."
  },
  {
    question: "What happens when I exceed my plan limits?",
    answer: "We will never block your active production pipelines without notice. If you exceed your monthly run or record limits, we'll send immediate alerts to administrators. You can configure automatic top-ups, or we can assist you in upgrading to the next tier. Standard overages are billed at a nominal rate per 1,000 records."
  },
  {
    question: "Can enterprise teams request private integrations?",
    answer: "Yes, our Enterprise tier includes a dedicated Solutions Engineer who can build custom internal connectors, connect to legacy on-premise mainframes, or set up secure virtual private networks (VPNs) and VPC peering for your workflows."
  }
];
