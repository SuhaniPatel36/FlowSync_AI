import React, { useState, useEffect, useRef } from 'react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { ParticleField } from '../three/ParticleField';
import { Sparkles, CheckCircle, TrendingUp, Clock, Zap, ShieldCheck } from 'lucide-react';

const useAnimatedValue = (target: number, delay = 0) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const timeout = setTimeout(() => {
      const start = performance.now();
      const duration = 1800;
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(Math.floor(eased * target));
        if (p < 1) requestAnimationFrame(tick);
        else setVal(target);
      };
      requestAnimationFrame(tick);
    }, delay);
    return () => clearTimeout(timeout);
  }, [target, delay]);
  return val;
};

const generateChartData = (seed: number) =>
  Array.from({ length: 24 }, (_, i) => {
    const base = 40 + Math.sin((i + seed) * 0.5) * 20;
    return Math.max(10, Math.min(100, base + (Math.sin(i * seed * 0.3) * 15)));
  });

const MiniKpi = ({ icon: Icon, value, label, color }: { icon: any; value: string; label: string; color: string }) => (
  <div className="group flex flex-col p-4 rounded-2xl border border-[#244655] bg-[#0d1a21]/80 hover:border-[#FFC801]/30 hover:bg-[#172B36]/60 transition-all duration-300 hover:-translate-y-1 cursor-default">
    <Icon className={`h-5 w-5 ${color} mb-2 group-hover:scale-110 transition-transform`} />
    <div className={`text-2xl font-extrabold font-[JetBrains_Mono] ${color} mb-0.5`}>{value}</div>
    <div className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] uppercase tracking-wider">{label}</div>
  </div>
);

export const AnalyticsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'throughput' | 'latency' | 'errors'>('throughput');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [chartData, setChartData] = useState(generateChartData(1));
  const animId = useRef<ReturnType<typeof setInterval> | null>(null);

  const uptime = useAnimatedValue(99998, 0);
  const saved = useAnimatedValue(148, 300);
  const workflows = useAnimatedValue(1482, 600);
  const accuracy = useAnimatedValue(998, 900);

  // Live chart animation
  useEffect(() => {
    animId.current = setInterval(() => {
      setChartData(prev => {
        const next = [...prev.slice(1)];
        const last = prev[prev.length - 1];
        const jitter = (Math.random() - 0.48) * 12;
        next.push(Math.max(10, Math.min(100, last + jitter)));
        return next;
      });
    }, 600);
    return () => { if (animId.current) clearInterval(animId.current); };
  }, []);

  const tabSeeds: Record<typeof activeTab, number> = { throughput: 1, latency: 3, errors: 5 };
  const tabColors: Record<typeof activeTab, string> = {
    throughput: '#FFC801',
    latency: '#FF9932',
    errors: '#D9E8E2',
  };

  const recommendations = [
    { title: 'Consolidate S3 Pipelines', impact: 'Saves 4.2M queries/month', type: 'optimization', desc: '3 identical webhooks firing simultaneously. Suggest merging into a single conditional branch.' },
    { title: 'Auto-format ISO dates', impact: 'Resolves 98% of parse warnings', type: 'cleaning', desc: 'Salesforce returning malformed timestamps. A parser correction has been auto-drafted.' },
  ];

  return (
    <section id="analytics" className="py-28 bg-[#0d1a21] relative overflow-hidden">
      {/* 3D Particle Field background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-30 pointer-events-none">
        <ParticleField color={0xffc801} count={60} />
      </div>
      <div className="absolute bottom-0 left-0 w-96 h-96 opacity-20 pointer-events-none">
        <ParticleField color={0xff9932} count={40} />
      </div>

      <Container>
        <SectionHeading
          badge="Live Performance"
          title="Watch your automation impact in real-time"
          description="A live dashboard that tracks every record, every pipeline, and every AI-generated suggestion."
        />

        {/* Top KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 mt-16">
          <MiniKpi icon={TrendingUp} value={`${(uptime / 1000).toFixed(3)}%`} label="SLA Uptime" color="text-[#D9E8E2]" />
          <MiniKpi icon={Clock} value={`${saved}h`} label="Est. Time Saved" color="text-[#FFC801]" />
          <MiniKpi icon={Zap} value={`${workflows}`} label="Active Workflows" color="text-[#FF9932]" />
          <MiniKpi icon={ShieldCheck} value={`${(accuracy / 10).toFixed(1)}%`} label="AI Accuracy" color="text-[#D9E8E2]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* MAIN LIVE CHART */}
          <div className="lg:col-span-8 bg-[#0d1a21]/80 border border-[#244655] rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFC801]/30 to-transparent" />

            {/* Chart header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-lg font-bold text-[#F1F6F4] font-[JetBrains_Mono]">Live System Activity</h3>
                <p className="text-[11px] text-[#89a5ad] font-[JetBrains_Mono] flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFC801] animate-pulse" />
                  Streaming every 600ms
                </p>
              </div>
              <div className="flex gap-1 p-1 bg-[#172B36] rounded-xl border border-[#244655]">
                {(['throughput', 'latency', 'errors'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => { setActiveTab(tab); setChartData(generateChartData(tabSeeds[tab])); }}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold font-[JetBrains_Mono] capitalize transition-all cursor-pointer ${
                      activeTab === tab
                        ? 'text-[#172B36] shadow'
                        : 'text-[#89a5ad] hover:text-[#D9E8E2]'
                    }`}
                    style={activeTab === tab ? { background: tabColors[tab] } : {}}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Animated bar chart */}
            <div className="relative h-52">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[9px] font-[JetBrains_Mono] text-[#56757e] pr-2">
                <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
              </div>

              {/* Grid lines */}
              <div className="absolute left-6 right-0 top-0 bottom-6 flex flex-col justify-between pointer-events-none">
                {[0, 1, 2, 3, 4].map(i => (
                  <div key={i} className="border-b border-[#244655]/50 border-dashed" />
                ))}
              </div>

              {/* Bars */}
              <div className="absolute left-6 right-0 top-0 bottom-6 flex items-end gap-0.5">
                {chartData.map((v, i) => (
                  <div
                    key={i}
                    onMouseEnter={() => setHoveredBar(i)}
                    onMouseLeave={() => setHoveredBar(null)}
                    className="flex-1 relative group cursor-crosshair"
                    style={{ height: '100%', display: 'flex', alignItems: 'flex-end' }}
                  >
                    <div
                      className="w-full rounded-t transition-all duration-500"
                      style={{
                        height: `${v}%`,
                        background: hoveredBar === i
                          ? `linear-gradient(to top, ${tabColors[activeTab]}, ${tabColors[activeTab]}99)`
                          : `linear-gradient(to top, ${tabColors[activeTab]}88, ${tabColors[activeTab]}33)`,
                        boxShadow: hoveredBar === i ? `0 0 12px ${tabColors[activeTab]}60` : 'none',
                      }}
                    />
                    {hoveredBar === i && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#172B36] border border-[#FFC801]/30 rounded px-2 py-1 text-[9px] font-[JetBrains_Mono] text-[#F1F6F4] whitespace-nowrap z-10 pointer-events-none">
                        {Math.round(v)}{activeTab === 'throughput' ? 'k EPS' : activeTab === 'latency' ? 'ms' : ' err'}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* X-axis */}
              <div className="absolute left-6 right-0 bottom-0 flex justify-between text-[9px] font-[JetBrains_Mono] text-[#56757e]">
                <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>Now</span>
              </div>
            </div>

            {/* Live SVG sparkline overlay */}
            <div className="mt-4 pt-4 border-t border-[#244655]/50">
              <svg className="w-full h-8" viewBox="0 0 400 32" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="spark-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={tabColors[activeTab]} stopOpacity="0.3" />
                    <stop offset="100%" stopColor={tabColors[activeTab]} stopOpacity="1" />
                  </linearGradient>
                </defs>
                <polyline
                  points={chartData.map((v, i) => `${(i / (chartData.length - 1)) * 400},${32 - (v / 100) * 28}`).join(' ')}
                  fill="none"
                  stroke="url(#spark-grad)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* RIGHT: AI Advisor */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex-1 bg-[#0d1a21]/80 border border-[#244655] rounded-3xl p-5 flex flex-col">
              <div className="flex items-center gap-2 mb-5">
                <div className="p-2 rounded-xl bg-[#FFC801]/10 border border-[#FFC801]/20">
                  <Sparkles className="h-5 w-5 text-[#FFC801] animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-[#F1F6F4] font-[JetBrains_Mono]">AI Advisor</h3>
                  <p className="text-[10px] text-[#89a5ad] font-[JetBrains_Mono]">2 new recommendations</p>
                </div>
              </div>

              <div className="space-y-3 flex-1">
                {recommendations.map(rec => (
                  <div key={rec.title} className="group p-4 rounded-2xl bg-[#172B36]/60 border border-[#244655] hover:border-[#FFC801]/20 transition-all duration-300 cursor-pointer">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-[#F1F6F4] font-[JetBrains_Mono] leading-snug">{rec.title}</span>
                      <span className="text-[9px] font-bold font-[JetBrains_Mono] bg-[#FFC801]/10 border border-[#FFC801]/20 text-[#FFC801] px-1.5 py-0.5 rounded uppercase flex-shrink-0">{rec.type}</span>
                    </div>
                    <p className="text-[11px] text-[#89a5ad] leading-relaxed mb-2">{rec.desc}</p>
                    <div className="flex items-center gap-1.5 text-[10px] font-[JetBrains_Mono] font-bold text-[#D9E8E2]">
                      <CheckCircle className="h-3 w-3 text-[#D9E8E2]" />
                      {rec.impact}
                    </div>
                  </div>
                ))}
              </div>

              <button className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-[#FFC801] to-[#FF9932] text-[#172B36] font-extrabold text-xs font-[JetBrains_Mono] hover:opacity-90 transition-all cursor-pointer">
                Apply All AI Suggestions
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
