import React from "react";
import { Feature } from "../../data/features";
import { getFeatureIcon } from "./BentoGrid";
import { ChevronDown, Sparkles } from "lucide-react";
import { cn } from "../../utils/cn";

interface FeatureAccordionProps {
  features: Feature[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

export const FeatureAccordion: React.FC<FeatureAccordionProps> = ({
  features,
  activeIndex,
  setActiveIndex
}) => {
  return (
    <div className="space-y-4">
      {features.map((feature, idx) => {
        const isOpen = activeIndex === idx;
        const icon = getFeatureIcon(feature.iconName, "h-5 w-5 text-[#FFC801]");
        const panelId = `panel-${feature.id}`;
        const headerId = `header-${feature.id}`;

        return (
          <div
            key={feature.id}
            className={cn(
              "rounded-xl border transition-all duration-300 overflow-hidden bg-[#172B36]/40",
              isOpen
                ? "border-[#FFC801]/50 bg-[#1c333f]/80 shadow-md ring-1 ring-[#FFC801]/10"
                : "border-[#244655] bg-[#0d1a21]/40 hover:bg-[#0d1a21]/70"
            )}
          >
            {/* Header button with a large touch target */}
            <button
              id={headerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setActiveIndex(idx)}
              className="w-full flex items-center justify-between p-4.5 text-left focus:outline-none focus-visible:bg-[#1c333f] min-h-[48px] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-lg border",
                  isOpen 
                    ? "bg-[#FFC801]/10 border-[#FFC801]/30 text-[#FFC801]" 
                    : "bg-[#172B36] border-[#244655] text-[#89a5ad]"
                )}>
                  {icon}
                </div>
                <div className="space-y-0.5">
                  <span className="block text-sm font-bold text-[#F1F6F4] font-[JetBrains_Mono]">
                    {feature.title}
                  </span>
                  {feature.metric && (
                    <span className="inline-block text-[9px] font-[JetBrains_Mono] font-bold text-[#FFC801] bg-[#FFC801]/10 px-1.5 py-0.2 rounded border border-[#FFC801]/10">
                      {feature.metric}
                    </span>
                  )}
                </div>
              </div>

              {/* Chevron open/close indicator */}
              <ChevronDown
                className={cn(
                  "h-5 w-5 text-[#89a5ad] transition-transform duration-300",
                  isOpen ? "rotate-180 text-[#FFC801]" : ""
                )}
              />
            </button>

            {/* Accordion Content Panel */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              style={{
                display: "grid",
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                transition: "grid-template-rows 300ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms",
                opacity: isOpen ? 1 : 0
              }}
            >
              <div className="overflow-hidden">
                <div className="p-4.5 pt-0 text-sm text-[#89a5ad] leading-relaxed border-t border-[#244655]/40">
                  <p className="mb-4">{feature.description}</p>

                  {/* Context Micro-telemetry widget */}
                  <div className="bg-[#0d1a21]/60 rounded-lg p-3.5 border border-[#244655] space-y-2">
                    <div className="flex items-center justify-between text-xs font-[JetBrains_Mono]">
                      <span className="text-[#89a5ad] uppercase">
                        {feature.previewData?.label || "SYSTEM_STATUS"}
                      </span>
                      <span className="text-[#FFC801] font-bold">
                        {feature.previewData?.value || "ACTIVE"}
                      </span>
                    </div>

                    {feature.previewData?.type === "bar" && (
                      <div className="w-full h-1.5 rounded bg-[#172B36] overflow-hidden">
                        <div className="h-full bg-[#FFC801] rounded" style={{ width: "94%" }} />
                      </div>
                    )}
                    
                    {feature.previewData?.type === "workflow" && (
                      <div className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF9932] animate-pulse" />
                        <span>Connected to Slack & S3 Bucket</span>
                      </div>
                    )}

                    {feature.previewData?.type === "connections" && (
                      <div className="text-[10px] font-[JetBrains_Mono] text-[#D9E8E2] flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D9E8E2] animate-pulse" />
                        <span>All 8 Secure Bridges Online</span>
                      </div>
                    )}

                    {feature.previewData?.type === "status" && (
                      <div className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad]">
                        SLA Guaranteed Stream Processing Engine
                      </div>
                    )}

                    {feature.previewData?.type === "report" && (
                      <div className="text-[10px] font-[JetBrains_Mono] text-[#FF9932] flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        <span>Daily AI reporting distributed successfully</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
