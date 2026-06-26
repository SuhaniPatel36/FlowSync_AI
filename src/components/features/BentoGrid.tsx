import React from "react";
import { Feature } from "../../data/features";
import { cn } from "../../utils/cn";
import { 
  Cpu, 
  GitMerge, 
  LineChart, 
  ShieldCheck, 
  FileSpreadsheet, 
  Terminal,
  ArrowRight,
  Workflow,
  Sparkles
} from "lucide-react";

// Icon mapping helper
export function getFeatureIcon(name: string, className: string = "h-6 w-6") {
  switch (name) {
    case "Cpu":
      return <Cpu className={className} />;
    case "GitMerge":
      return <GitMerge className={className} />;
    case "LineChart":
      return <LineChart className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "FileSpreadsheet":
      return <FileSpreadsheet className={className} />;
    case "Terminal":
      return <Terminal className={className} />;
    default:
      return <Cpu className={className} />;
  }
}

interface BentoGridProps {
  features: Feature[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({
  features,
  activeIndex,
  setActiveIndex
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, idx) => {
        const isActive = activeIndex === idx;
        const icon = getFeatureIcon(feature.iconName, "h-6 w-6 text-[#FFC801]");
        
        // Asymmetric visual grid sizes for premium Bento layout
        const colSpanClass = 
          idx === 0 
            ? "lg:col-span-2 lg:row-span-1" 
            : idx === 3
            ? "lg:col-span-2 lg:row-span-1"
            : "lg:col-span-1 lg:row-span-1";

        return (
          <div
            key={feature.id}
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex(idx)}
            tabIndex={0}
            role="button"
            aria-selected={isActive}
            className={cn(
              "premium-card flex flex-col justify-between p-6 cursor-pointer focus:outline-none transition-all duration-300 relative overflow-hidden group select-none bg-[#172B36]/60",
              colSpanClass,
              isActive 
                ? "border-[#FFC801]/50 bg-[#1c333f]/95 shadow-xl shadow-[#FFC801]/10 ring-1 ring-[#FFC801]/20 translate-y-[-4px]" 
                : "border-[#244655]/80 bg-[#0d1a21]/60"
            )}
          >
            {/* Background Glow Overlay for active card */}
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-tr transition-opacity duration-500 pointer-events-none -z-0",
                feature.accentColor,
                isActive ? "opacity-5" : "opacity-0"
              )}
            />

            {/* Top Row: Icon & Status Badge */}
            <div className="flex items-center justify-between gap-4 mb-6 relative z-10">
              <div className={cn(
                "p-3 rounded-xl border transition-colors",
                isActive 
                  ? "bg-[#FFC801]/10 border-[#FFC801]/30 text-[#FFC801]" 
                  : "bg-[#172B36] border-[#244655] text-[#89a5ad] group-hover:text-[#FFC801]"
              )}>
                {icon}
              </div>
              
              {feature.metric && (
                <span className="text-[10px] font-[JetBrains_Mono] font-bold bg-[#172B36] border border-[#244655] text-[#D9E8E2] px-2 py-1 rounded">
                  {feature.metric}
                </span>
              )}
            </div>

            {/* Core Text Info */}
            <div className="space-y-2 mb-6 relative z-10">
              <h3 className="text-xl font-bold text-[#F1F6F4] group-hover:text-[#FFC801] transition-colors font-[JetBrains_Mono]">
                {feature.title}
              </h3>
              <p className="text-sm text-[#89a5ad] leading-relaxed font-normal">
                {feature.description}
              </p>
            </div>

            {/* Interactive Feature Live Preview Area */}
            <div className="mt-auto pt-4 border-t border-[#244655]/60 h-32 flex flex-col justify-center relative z-10">
              {isActive ? (
                <div className="space-y-3 animate-fade-up">
                  <div className="flex items-center justify-between text-xs font-[JetBrains_Mono]">
                    <span className="text-[#89a5ad] uppercase tracking-wider">
                      {feature.previewData?.label || "SYSTEM_STATUS"}
                    </span>
                    <span className="text-[#FFC801] font-bold">
                      {feature.previewData?.value || "ONLINE"}
                    </span>
                  </div>

                  {/* Dynamic interactive preview widgets */}
                  {feature.previewData?.type === "bar" && (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-[10px] text-[#89a5ad] font-[JetBrains_Mono]">
                        <span>Event Stream</span>
                        <span>94% load</span>
                      </div>
                      <div className="w-full h-2 rounded bg-[#0d1a21] overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#FFC801] to-[#FF9932] rounded animate-pulse" style={{ width: "94%" }} />
                      </div>
                      <div className="flex gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D9E8E2]" />
                        <span className="text-[9px] font-[JetBrains_Mono] text-[#D9E8E2]">Stable ingest</span>
                      </div>
                    </div>
                  )}

                  {feature.previewData?.type === "workflow" && (
                    <div className="flex items-center gap-2 bg-[#0d1a21]/80 border border-[#244655]/80 rounded-lg p-2">
                      <Workflow className="h-4.5 w-4.5 text-[#FF9932] animate-pulse" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-[JetBrains_Mono] text-[#D9E8E2] truncate">S3_Upload_Trigger_V2</div>
                        <div className="text-[9px] font-[JetBrains_Mono] text-[#FF9932]">Branch execution success</div>
                      </div>
                    </div>
                  )}

                  {feature.previewData?.type === "connections" && (
                    <div className="grid grid-cols-4 gap-1 pt-1 text-center">
                      {["Postgres", "Slack", "S3", "Notion"].map((tag, tIdx) => (
                        <span key={tag} className={cn(
                          "text-[9px] font-[JetBrains_Mono] py-1 rounded border",
                          tIdx === 3 
                            ? "bg-[#FF9932]/10 border-[#FF9932]/20 text-[#FF9932]" 
                            : "bg-[#D9E8E2]/10 border-[#D9E8E2]/20 text-[#D9E8E2]"
                        )}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {feature.previewData?.type === "status" && (
                    <div className="flex items-center justify-between bg-[#0d1a21]/85 p-2 rounded-lg border border-[#244655]/85 text-[11px] font-[JetBrains_Mono]">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#D9E8E2] animate-pulse-glow" />
                        <span className="text-[#89a5ad]">Parsing Active</span>
                      </div>
                      <span className="text-[#D9E8E2]">100% Valid</span>
                    </div>
                  )}

                  {feature.previewData?.type === "report" && (
                    <div className="p-2 rounded bg-[#0d1a21] border border-[#244655] flex items-center justify-between text-[10px] font-[JetBrains_Mono]">
                      <div className="flex items-center gap-1.5 text-[#FF9932]">
                        <Sparkles className="h-3.5 w-3.5 animate-spin-slow" />
                        <span>AI Executive Summary Ready</span>
                      </div>
                      <span className="text-[#89a5ad]">Slack sent</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-xs font-[JetBrains_Mono] text-[#56757e] flex items-center gap-1.5 group-hover:text-[#89a5ad] transition-colors">
                  <span>Hover or focus to expand telemetry</span>
                  <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
