import React, { useState, useEffect } from "react";
import { Cpu, CheckCircle2, RefreshCw, Zap, Server, FileText, Database } from "lucide-react";

export const AutomationVisual: React.FC = () => {
  const [recordsProcessed, setRecordsProcessed] = useState(12480392);
  const [activeWorkflows, setActiveWorkflows] = useState(1482);
  const [successRate, setSuccessRate] = useState(99.98);

  // Fetch real stats from the backend on mount
  useEffect(() => {
    fetch('/api/stats')
      .then((res) => res.json())
      .then((data) => {
        if (data.activeWorkflows) setActiveWorkflows(data.activeWorkflows);
      })
      .catch((err) => console.error("Failed to fetch API stats:", err));
  }, []);

  // Increment records slowly to look like a live data-processing platform
  useEffect(() => {
    const recordInterval = setInterval(() => {
      setRecordsProcessed((prev) => prev + Math.floor(Math.random() * 4) + 1);
    }, 1800);

    const workflowInterval = setInterval(() => {
      setActiveWorkflows((prev) => {
        const delta = Math.floor(Math.random() * 3) - 1;
        const nextVal = prev + delta;
        return nextVal > 1475 && nextVal < 1495 ? nextVal : prev;
      });
    }, 4000);

    const successInterval = setInterval(() => {
      setSuccessRate(() => {
        const jitter = Number((Math.random() * 0.04 - 0.02).toFixed(2));
        const nextVal = Number((99.98 + jitter).toFixed(2));
        return nextVal >= 99.92 && nextVal <= 100 ? nextVal : 99.98;
      });
    }, 6000);

    return () => {
      clearInterval(recordInterval);
      clearInterval(workflowInterval);
      clearInterval(successInterval);
    };
  }, []);

  return (
    <div className="relative w-full aspect-[4/3] max-w-[620px] mx-auto rounded-2xl border border-[#244655] bg-[#0d1a21]/95 shadow-2xl p-6 overflow-hidden bg-dot-pattern">
      {/* Visual background glow - Forsythia yellow */}
      <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-[#FFC801]/10 blur-[80px]" />
      <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-[#FF9932]/8 blur-[80px]" />

      {/* Control Bar */}
      <div className="flex items-center justify-between border-b border-[#244655]/80 pb-4 mb-6">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-2 text-xs font-bold font-[JetBrains_Mono] text-[#89a5ad] tracking-wider uppercase">
            live_pipeline_monitor
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#FFC801] animate-pulse-glow" />
          <span className="text-xs font-[JetBrains_Mono] font-bold text-[#FFC801] uppercase tracking-wide">
            engine online
          </span>
        </div>
      </div>

      {/* Grid Dashboard Visual */}
      <div className="grid grid-cols-3 gap-4 h-[calc(100%-80px)] relative">
        
        {/* Left Column: Data Sources */}
        <div className="flex flex-col justify-around gap-4 z-10">
          <span className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] uppercase tracking-widest text-center">
            data_sources
          </span>

          {/* Database Node */}
          <div className="flex items-center gap-3 p-2.5 rounded-xl border border-[#244655]/80 bg-[#172B36]/60 shadow-md transform hover:-translate-y-0.5 transition-transform">
            <div className="p-2 rounded-lg bg-[#D9E8E2]/10 text-[#D9E8E2]">
              <Database className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold text-[#F1F6F4] font-[JetBrains_Mono] truncate">PostgreSQL</div>
              <div className="text-[9px] text-[#89a5ad] font-[JetBrains_Mono] flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9E8E2] animate-pulse" />
                Listening
              </div>
            </div>
          </div>

          {/* File Storage Node */}
          <div className="flex items-center gap-3 p-2.5 rounded-xl border border-[#244655]/80 bg-[#172B36]/60 shadow-md transform hover:-translate-y-0.5 transition-transform">
            <div className="p-2 rounded-lg bg-[#FF9932]/10 text-[#FF9932]">
              <FileText className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold text-[#F1F6F4] font-[JetBrains_Mono] truncate">S3 Buckets</div>
              <div className="text-[9px] text-[#89a5ad] font-[JetBrains_Mono] flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF9932] animate-pulse" />
                Webhook Sync
              </div>
            </div>
          </div>

          {/* API Server Node */}
          <div className="flex items-center gap-3 p-2.5 rounded-xl border border-[#244655]/80 bg-[#172B36]/60 shadow-md transform hover:-translate-y-0.5 transition-transform">
            <div className="p-2 rounded-lg bg-[#FFC801]/10 text-[#FFC801]">
              <Server className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold text-[#F1F6F4] font-[JetBrains_Mono] truncate">REST Endpoint</div>
              <div className="text-[9px] text-[#89a5ad] font-[JetBrains_Mono] flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFC801] animate-pulse" />
                200 OK
              </div>
            </div>
          </div>
        </div>

        {/* Center Column: Central AI Engine */}
        <div className="flex flex-col justify-center items-center z-10 relative">
          {/* Animated central ring */}
          <div className="absolute w-28 h-28 rounded-full border border-[#FFC801]/30 animate-spin-slow" />
          <div className="absolute w-24 h-24 rounded-full border border-[#FF9932]/20 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "10s" }} />
          
          <div className="relative flex flex-col items-center justify-center w-20 h-20 rounded-full border-2 border-[#FFC801] bg-[#172B36] shadow-xl shadow-[#FFC801]/10 z-20">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#FFC801] to-[#FF9932] opacity-20 blur-sm animate-pulse-glow" />
            <Cpu className="h-8 w-8 text-[#FFC801] animate-pulse" />
            <span className="absolute -bottom-6 text-[9px] font-bold text-[#89a5ad] tracking-wider font-[JetBrains_Mono]">
              FS_CORE_V2
            </span>
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full bg-[#FFC801]/5 blur-lg pointer-events-none" />
        </div>

        {/* Right Column: Automated Actions */}
        <div className="flex flex-col justify-around gap-4 z-10">
          <span className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] uppercase tracking-widest text-center">
            destinations
          </span>

          {/* Slack Alert Node */}
          <div className="flex items-center gap-3 p-2.5 rounded-xl border border-[#244655]/80 bg-[#172B36]/60 shadow-md transform hover:-translate-y-0.5 transition-transform">
            <div className="p-2 rounded-lg bg-[#FF9932]/10 text-[#FF9932]">
              <span className="font-bold text-xs">SL</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold text-[#F1F6F4] font-[JetBrains_Mono] truncate">Slack Channels</div>
              <div className="text-[9px] text-[#89a5ad] font-[JetBrains_Mono] bg-[#FF9932]/10 px-1 py-0.5 rounded border border-[#FF9932]/20 truncate">
                AI Summarized
              </div>
            </div>
          </div>

          {/* BI Analytics Node */}
          <div className="flex items-center gap-3 p-2.5 rounded-xl border border-[#244655]/80 bg-[#172B36]/60 shadow-md transform hover:-translate-y-0.5 transition-transform">
            <div className="p-2 rounded-lg bg-[#D9E8E2]/10 text-[#D9E8E2]">
              <Zap className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold text-[#F1F6F4] font-[JetBrains_Mono] truncate">BI Dashboard</div>
              <div className="text-[9px] text-[#89a5ad] font-[JetBrains_Mono] flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-[#D9E8E2]" />
                Live Syncing
              </div>
            </div>
          </div>

          {/* S3 warehouse Node */}
          <div className="flex items-center gap-3 p-2.5 rounded-xl border border-[#244655]/80 bg-[#172B36]/60 shadow-md transform hover:-translate-y-0.5 transition-transform">
            <div className="p-2 rounded-lg bg-[#114C5A] text-[#FFC801]">
              <RefreshCw className="h-4.5 w-4.5 animate-spin" style={{ animationDuration: "6s" }} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold text-[#F1F6F4] font-[JetBrains_Mono] truncate">BigQuery</div>
              <div className="text-[9px] text-[#89a5ad] font-[JetBrains_Mono]">Structured</div>
            </div>
          </div>
        </div>

        {/* Connection Lines (SVG background) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
          {/* Left inputs to center core */}
          <path d="M 120 70 Q 150 70 170 145" fill="none" stroke="rgba(255, 200, 1, 0.25)" strokeWidth="1.5" />
          <path d="M 120 70 Q 150 70 170 145" fill="none" stroke="#FFC801" strokeWidth="2" className="animate-workflow-line" />

          <path d="M 120 160 H 180" fill="none" stroke="rgba(255, 200, 1, 0.25)" strokeWidth="1.5" />
          <path d="M 120 160 H 180" fill="none" stroke="#FFC801" strokeWidth="2" className="animate-workflow-line" style={{ animationDelay: "0.5s" }} />

          <path d="M 120 250 Q 150 250 170 175" fill="none" stroke="rgba(255, 200, 1, 0.25)" strokeWidth="1.5" />
          <path d="M 120 250 Q 150 250 170 175" fill="none" stroke="#FFC801" strokeWidth="2" className="animate-workflow-line" style={{ animationDelay: "1s" }} />

          {/* Center core to right outputs */}
          <path d="M 230 145 Q 250 70 280 70" fill="none" stroke="rgba(255, 153, 50, 0.25)" strokeWidth="1.5" />
          <path d="M 230 145 Q 250 70 280 70" fill="none" stroke="#FF9932" strokeWidth="2" className="animate-workflow-line" style={{ animationDelay: "0.2s" }} />

          <path d="M 230 160 H 280" fill="none" stroke="rgba(255, 153, 50, 0.25)" strokeWidth="1.5" />
          <path d="M 230 160 H 280" fill="none" stroke="#FF9932" strokeWidth="2" className="animate-workflow-line" style={{ animationDelay: "0.7s" }} />

          <path d="M 220 175 Q 250 250 280 250" fill="none" stroke="rgba(255, 153, 50, 0.25)" strokeWidth="1.5" />
          <path d="M 220 175 Q 250 250 280 250" fill="none" stroke="#FF9932" strokeWidth="2" className="animate-workflow-line" style={{ animationDelay: "1.2s" }} />
        </svg>

      </div>

      {/* Dynamic Metrics Footer overlay inside visualization */}
      <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 bg-[#172B36]/95 border border-[#244655]/80 rounded-xl p-3 z-20">
        <div>
          <span className="block text-[8px] font-[JetBrains_Mono] text-[#89a5ad] uppercase">processed_records</span>
          <span className="text-xs font-[JetBrains_Mono] font-bold text-[#F1F6F4]">
            {recordsProcessed.toLocaleString()}
          </span>
        </div>
        <div>
          <span className="block text-[8px] font-[JetBrains_Mono] text-[#89a5ad] uppercase">active_workflows</span>
          <span className="text-xs font-[JetBrains_Mono] font-bold text-[#FFC801]">
            {activeWorkflows}
          </span>
        </div>
        <div>
          <span className="block text-[8px] font-[JetBrains_Mono] text-[#89a5ad] uppercase">uptime_sla</span>
          <span className="text-xs font-[JetBrains_Mono] font-bold text-[#D9E8E2]">
            {successRate}%
          </span>
        </div>
      </div>
    </div>
  );
};
