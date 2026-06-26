import React, { useState, useRef } from 'react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { features } from '../../data/features';
import { FloatingDataOrb } from '../three/FloatingDataOrb';
import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';
import { FeatureAccordion } from './FeatureAccordion';
import { Cpu, GitMerge, LineChart, ShieldCheck, FileSpreadsheet, Terminal } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="h-8 w-8" />,
  GitMerge: <GitMerge className="h-8 w-8" />,
  LineChart: <LineChart className="h-8 w-8" />,
  ShieldCheck: <ShieldCheck className="h-8 w-8" />,
  FileSpreadsheet: <FileSpreadsheet className="h-8 w-8" />,
  Terminal: <Terminal className="h-8 w-8" />,
};

const orbColors = [0xffc801, 0xff9932, 0xd9e8e2, 0x114c5a, 0xff9932, 0xffc801];

export const FeatureShowcase: React.FC = () => {
  const { isMobile } = useResponsiveLayout();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });

  const active = features[activeIndex];

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setGlowPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  if (isMobile) {
    return (
      <section id="features" className="py-20 relative overflow-hidden bg-[#0d1a21] bg-dot-pattern">
        <Container>
          <SectionHeading badge="Platform Capabilities" title="Automate everything." description="A full suite of AI-powered data processing tools built for modern teams." />
          <FeatureAccordion features={features} activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
        </Container>
      </section>
    );
  }

  return (
    <section id="features" className="py-28 relative overflow-hidden bg-[#0d1a21]">
      {/* Animated dot background */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40" />
      {/* Section glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#FFC801]/4 blur-[120px] pointer-events-none" />

      <Container>
        <SectionHeading
          badge="Platform Capabilities"
          title="Automate everything. Clean up anything."
          description="A full suite of AI-powered data processing tools that turn raw, chaotic inputs into actionable intelligence — all in one platform."
        />

        {/* DESKTOP Interactive Layout */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative grid grid-cols-12 gap-6 min-h-[560px]"
        >
          {/* Cursor glow follower */}
          <div
            className="absolute pointer-events-none rounded-full blur-[80px] bg-[#FFC801]/8 w-64 h-64 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-0"
            style={{ left: glowPos.x, top: glowPos.y }}
          />

          {/* LEFT: Feature Nav Pills */}
          <div className="col-span-4 flex flex-col gap-3 z-10">
            {features.map((f, i) => {
              const isActive = activeIndex === i;
              const isHovered = hoveredIndex === i;
              return (
                <button
                  key={f.id}
                  onMouseEnter={() => { setHoveredIndex(i); setActiveIndex(i); }}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setActiveIndex(i)}
                  className={`group relative text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                    isActive
                      ? 'border-[#FFC801]/50 bg-[#172B36] shadow-lg shadow-[#FFC801]/8'
                      : 'border-[#244655] bg-[#0d1a21]/60 hover:border-[#244655] hover:bg-[#172B36]/40'
                  }`}
                >
                  {/* Active left accent bar */}
                  <div className={`absolute left-0 top-3 bottom-3 w-0.5 rounded-full bg-gradient-to-b from-[#FFC801] to-[#FF9932] transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`} />

                  {/* Shimmer on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-[#FFC801]/0 via-[#FFC801]/5 to-[#FFC801]/0 transition-opacity duration-300 ${isHovered || isActive ? 'opacity-100' : 'opacity-0'}`} />

                  <div className="relative flex items-center gap-3">
                    <div className={`p-2 rounded-xl border transition-all duration-300 ${isActive ? 'bg-[#FFC801]/15 border-[#FFC801]/30 text-[#FFC801]' : 'bg-[#172B36] border-[#244655] text-[#89a5ad] group-hover:text-[#FFC801]/70'}`}>
                      {iconMap[f.iconName]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`font-bold text-sm font-[JetBrains_Mono] transition-colors ${isActive ? 'text-[#F1F6F4]' : 'text-[#89a5ad] group-hover:text-[#D9E8E2]'}`}>
                        {f.title}
                      </div>
                      {f.metric && (
                        <div className={`text-[10px] font-[JetBrains_Mono] mt-0.5 transition-colors ${isActive ? 'text-[#FFC801]' : 'text-[#56757e]'}`}>
                          {f.metric}
                        </div>
                      )}
                    </div>
                    <div className={`h-2 w-2 rounded-full flex-shrink-0 transition-all duration-300 ${isActive ? 'bg-[#FFC801] animate-pulse' : 'bg-[#244655]'}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Active Feature Detail */}
          <div className="col-span-8 z-10">
            <div className="h-full rounded-3xl border border-[#244655] bg-[#172B36]/60 backdrop-blur-sm overflow-hidden relative" key={active.id}>
              {/* Top gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFC801]/60 to-transparent" />

              {/* Inner content */}
              <div className="p-8 h-full flex flex-col">
                {/* Header row */}
                <div className="flex items-start justify-between gap-6 mb-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-3 rounded-2xl bg-[#FFC801]/10 border border-[#FFC801]/20 text-[#FFC801]">
                        {iconMap[active.iconName]}
                      </div>
                      {active.metric && (
                        <span className="text-xs font-[JetBrains_Mono] font-bold bg-[#FFC801]/10 border border-[#FFC801]/20 text-[#FFC801] px-3 py-1 rounded-full">
                          {active.metric}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#F1F6F4] font-[JetBrains_Mono] mb-3">{active.title}</h3>
                    <p className="text-[#89a5ad] leading-relaxed max-w-lg">{active.description}</p>
                  </div>

                  {/* 3D Orb for active feature */}
                  <div className="w-32 h-32 flex-shrink-0 hidden xl:block">
                    <FloatingDataOrb color={orbColors[activeIndex]} size={2.2} speed={0.6} />
                  </div>
                </div>

                {/* Live telemetry strip */}
                <div className="mt-auto grid grid-cols-3 gap-4">
                  <div className="bg-[#0d1a21]/80 rounded-2xl p-4 border border-[#244655]">
                    <div className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] uppercase mb-2">{active.previewData?.label ?? 'Status'}</div>
                    <div className="text-base font-bold font-[JetBrains_Mono] text-[#FFC801]">{active.previewData?.value ?? 'ONLINE'}</div>
                    {active.previewData?.type === 'bar' && (
                      <div className="mt-2 h-1.5 bg-[#172B36] rounded overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#FFC801] to-[#FF9932] rounded animate-pulse" style={{ width: '94%' }} />
                      </div>
                    )}
                  </div>
                  <div className="bg-[#0d1a21]/80 rounded-2xl p-4 border border-[#244655]">
                    <div className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] uppercase mb-2">Engine SLA</div>
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#D9E8E2] animate-pulse" />
                      <span className="text-base font-bold font-[JetBrains_Mono] text-[#D9E8E2]">99.99%</span>
                    </div>
                    <div className="text-[10px] text-[#89a5ad] font-[JetBrains_Mono] mt-1">All systems operational</div>
                  </div>
                  <div className="bg-[#0d1a21]/80 rounded-2xl p-4 border border-[#244655]">
                    <div className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] uppercase mb-2">Connected</div>
                    <div className="flex gap-1.5 flex-wrap mt-1">
                      {['DB', 'API', 'S3', 'AI'].map(tag => (
                        <span key={tag} className="text-[9px] font-[JetBrains_Mono] font-bold bg-[#FF9932]/10 border border-[#FF9932]/20 text-[#FF9932] px-1.5 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="text-[10px] text-[#89a5ad] font-[JetBrains_Mono] mt-1.5">4 bridges active</div>
                  </div>
                </div>

                {/* Mini animated chart bars */}
                <div className="mt-4 flex items-end gap-1.5 h-12">
                  {Array.from({ length: 20 }).map((_, i) => {
                    const h = 30 + Math.sin((i + activeIndex * 2) * 0.8) * 25 + Math.random() * 10;
                    return (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-[#FFC801]/60 to-[#FF9932]/30 transition-all duration-500"
                        style={{ height: `${Math.max(h, 10)}%`, animationDelay: `${i * 60}ms` }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
