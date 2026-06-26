import React, { useState, useEffect, useRef } from 'react';
import { Container } from '../common/Container';
import { Cpu, Server, Network, Database, Layers } from 'lucide-react';

const useCountUp = (target: number, duration = 1800) => {
  const [val, setVal] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.floor(eased * target));
            if (p < 1) requestAnimationFrame(tick);
            else setVal(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { val, ref };
};

const MetricCard = ({ value, suffix, label, sublabel }: { value: number; suffix: string; label: string; sublabel: string }) => {
  const { val, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center p-6 rounded-2xl border border-[#244655] bg-[#0d1a21]/60 hover:border-[#FFC801]/30 hover:bg-[#172B36]/40 transition-all duration-300 group">
      <div className="text-4xl sm:text-5xl font-extrabold font-[JetBrains_Mono] bg-gradient-to-r from-[#FFC801] to-[#FF9932] bg-clip-text text-transparent group-hover:scale-105 transition-transform inline-block">
        {val.toLocaleString()}{suffix}
      </div>
      <div className="text-sm font-bold text-[#D9E8E2] font-[JetBrains_Mono] mt-2">{label}</div>
      <div className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] mt-1 uppercase tracking-wider">{sublabel}</div>
    </div>
  );
};

const logos = [
  { name: 'ApexCloud', icon: Server },
  { name: 'Invenio Data', icon: Database },
  { name: 'SaaSify', icon: Layers },
  { name: 'NetCore', icon: Network },
  { name: 'Synthetix AI', icon: Cpu },
];

export const SocialProof: React.FC = () => (
  <section id="social-proof" className="py-16 border-y border-[#244655] bg-[#0d1a21]/60 relative overflow-hidden">
    <div className="absolute inset-0 bg-dot-pattern opacity-30" />
    <Container className="relative z-10">
      <div className="space-y-12">
        <div className="text-center space-y-6">
          <p className="text-xs font-bold text-[#89a5ad] uppercase tracking-[0.25em] font-[JetBrains_Mono]">
            Trusted by world-class data teams
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {logos.map((logo, i) => {
              const Icon = logo.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-2.5 text-[#89a5ad] hover:text-[#FFC801] transition-all duration-300 group cursor-default"
                  aria-label={`Logo of ${logo.name}`}
                >
                  <div className="p-1.5 rounded-lg border border-[#244655] bg-[#172B36]/50 group-hover:border-[#FFC801]/30 transition-all">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-bold text-sm tracking-tight font-[JetBrains_Mono]">{logo.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard value={10} suffix="M+" label="Records Processed Daily" sublabel="Platform wide" />
          <MetricCard value={40} suffix="%" label="Faster Operations" sublabel="Avg. team benchmark" />
          <MetricCard value={120} suffix="+" label="Integrations" sublabel="No-code connectors" />
          <MetricCard value={9999} suffix="%" label="SLA Uptime" sublabel="Rolling 12-month" />
        </div>
      </div>
    </Container>
  </section>
);
