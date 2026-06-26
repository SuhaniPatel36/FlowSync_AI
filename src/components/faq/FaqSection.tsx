import React, { useState } from "react";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { faqItems } from "../../data/faq";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "../../utils/cn";

export const FaqSection: React.FC = () => {
  // Track open state for FAQ items individually
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section 
      id="faq"
      className="py-20 md:py-28 bg-[#0d1a21]/20 border-t border-[#244655] relative"
    >
      <Container>
        <SectionHeading
          badge="Support & Help"
          title="Frequently Asked Questions"
          description="Have questions about security, workflows, integrations, or rate limits? We have answers."
        />

        {/* FAQ Accordion List */}
        <div className="max-w-3xl mx-auto space-y-4 mt-16">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `faq-btn-${idx}`;
            const panelId = `faq-panel-${idx}`;

            return (
              <div 
                key={idx}
                className={cn(
                  "rounded-2xl border transition-all duration-300 overflow-hidden",
                  isOpen
                    ? "border-[#FFC801]/30 bg-[#172B36]/60 shadow-lg ring-1 ring-[#FFC801]/5"
                    : "border-[#244655] bg-[#0d1a21]/40 hover:bg-[#0d1a21]/65"
                )}
              >
                {/* Header button with proper ARIA attributes */}
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none focus-visible:bg-[#172B36] min-h-[48px] cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <HelpCircle className={cn(
                      "h-5 w-5 shrink-0 transition-colors",
                      isOpen ? "text-[#FFC801]" : "text-[#89a5ad]"
                    )} />
                    <span className="text-base font-bold text-[#F1F6F4] leading-snug font-[JetBrains_Mono]">
                      {item.question}
                    </span>
                  </div>
                  
                  <ChevronDown className={cn(
                    "h-5 w-5 text-[#89a5ad] transition-transform duration-300 shrink-0",
                    isOpen ? "rotate-180 text-[#FFC801]" : ""
                  )} />
                </button>

                {/* Transition panel */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  style={{
                    display: "grid",
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    transition: "grid-template-rows 300ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms",
                    opacity: isOpen ? 1 : 0
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 md:px-6 md:pb-6 pt-0 text-sm text-[#89a5ad] leading-relaxed font-normal border-t border-[#244655]/50">
                      {item.answer}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
