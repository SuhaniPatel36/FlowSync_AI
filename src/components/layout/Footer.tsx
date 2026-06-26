import React from "react";
import { Container } from "../common/Container";
import { Layers, Sparkles } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: "Features", href: "#features" },
      { label: "Pricing Plans", href: "#pricing" },
      { label: "Integrations", href: "#integrations" },
      { label: "Live Analytics", href: "#analytics" }
    ],
    company: [
      { label: "About Us", href: "#" },
      { label: "Customers", href: "#testimonials" },
      { label: "Security Trust", href: "#" },
      { label: "Careers", href: "#" }
    ],
    resources: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "System Status", href: "#" },
      { label: "Help Desk", href: "#faq" }
    ],
    legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "SLA Agreement", href: "#" },
      { label: "GDPR Trust", href: "#" }
    ]
  };

  return (
    <footer className="bg-brand-bg border-t border-[#244655] pt-16 pb-8 relative z-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-[#244655]/80">
          
          {/* Logo & Pitch Info */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#"
              className="flex items-center gap-2.5 text-xl font-bold text-[#F1F6F4] tracking-tight group font-[JetBrains_Mono]"
              aria-label="FlowSync AI Home"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#FFC801] to-[#FF9932] shadow shadow-[#FFC801]/10">
                <Layers className="h-5.5 w-5.5 text-[#172B36]" />
              </div>
              <span className="bg-gradient-to-r from-[#F1F6F4] to-[#D9E8E2] bg-clip-text text-transparent">
                FlowSync <span className="text-[#FFC801] font-extrabold">AI</span>
              </span>
            </a>
            
            <p className="text-sm text-[#89a5ad] leading-relaxed max-w-sm">
              FlowSync AI is the leading automated intelligence platform designed to connect complex databases, clean unstructured events, and deliver auto-reports effortlessly.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="h-9 w-9 rounded-lg border border-[#244655] bg-[#172B36]/30 flex items-center justify-center text-[#89a5ad] hover:text-[#F1F6F4] hover:border-[#2c515f] transition-colors"
                aria-label="Twitter Account"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 7.56 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.09L1.42 2.25h6.81l4.661 6.16 5.353-6.16zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                </svg>
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-lg border border-[#244655] bg-[#172B36]/30 flex items-center justify-center text-[#89a5ad] hover:text-[#F1F6F4] hover:border-[#2c515f] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-lg border border-[#244655] bg-[#172B36]/30 flex items-center justify-center text-[#89a5ad] hover:text-[#F1F6F4] hover:border-[#2c515f] transition-colors"
                aria-label="Github Repository"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 3.513 1.305 4.372.997.107-.775.181-1.305.288-1.603-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav Links columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xs font-[JetBrains_Mono] font-bold text-[#89a5ad] uppercase tracking-widest mb-4">
                Product
              </h4>
              <ul className="space-y-2.5" role="list">
                {footerLinks.product.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-[#89a5ad] hover:text-[#FFC801] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-[JetBrains_Mono] font-bold text-[#89a5ad] uppercase tracking-widest mb-4">
                Company
              </h4>
              <ul className="space-y-2.5" role="list">
                {footerLinks.company.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-[#89a5ad] hover:text-[#FFC801] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-[JetBrains_Mono] font-bold text-[#89a5ad] uppercase tracking-widest mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5" role="list">
                {footerLinks.resources.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-[#89a5ad] hover:text-[#FFC801] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-[JetBrains_Mono] font-bold text-[#89a5ad] uppercase tracking-widest mb-4">
                Legal
              </h4>
              <ul className="space-y-2.5" role="list">
                {footerLinks.legal.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-[#89a5ad] hover:text-[#FFC801] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-[#89a5ad] font-[JetBrains_Mono]">
          <p>© {currentYear} FlowSync AI Technologies Inc. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#FFC801]" />
            <span>Built for Enterprise Operations</span>
          </p>
        </div>

      </Container>
    </footer>
  );
};
