import React, { useState, useEffect, useRef } from 'react';
import { Container } from '../common/Container';
import { NeuralBackground } from '../three/NeuralBackground';
import { FloatingDataOrb } from '../three/FloatingDataOrb';
import { Play, ArrowRight, Sparkles, Zap, Shield, TrendingUp } from 'lucide-react';

const useCountUp = (target: number, duration = 2000, suffix = '') => {
  const [value, setValue] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else setValue(target);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return `${value.toLocaleString()}${suffix}`;
};

const AnimatedBadge = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 rounded-full border border-[#FFC801]/30 bg-[#FFC801]/8 px-4 py-1.5 text-xs font-bold tracking-widest text-[#FFC801] uppercase font-[JetBrains_Mono] relative overflow-hidden group">
    <div className="absolute inset-0 bg-gradient-to-r from-[#FFC801]/0 via-[#FFC801]/10 to-[#FFC801]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
    <Sparkles className="h-3 w-3 animate-pulse" />
    {children}
  </div>
);

const LiveCounter = ({ value, label, icon: Icon, color }: { value: string; label: string; icon: any; color: string }) => (
  <div className="flex flex-col items-center gap-1 px-4 py-3 rounded-2xl border border-[#244655] bg-[#0d1a21]/60 backdrop-blur-sm hover:border-[#FFC801]/30 transition-all duration-300 group">
    <Icon className={`h-4 w-4 ${color} mb-0.5 group-hover:scale-110 transition-transform`} />
    <span className={`text-xl font-extrabold font-[JetBrains_Mono] ${color}`}>{value}</span>
    <span className="text-[9px] text-[#89a5ad] font-[JetBrains_Mono] uppercase tracking-wider">{label}</span>
  </div>
);

const TypewriterText = ({ texts }: { texts: string[] }) => {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 28);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIdx((i) => (i + 1) % texts.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx, texts]);

  return (
    <span className="text-[#FFC801] relative">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  );
};

export const Hero: React.FC = () => {
  const records = useCountUp(12480392, 2500);
  const uptime = '99.99%';
  const flows = useCountUp(1482, 2000);

  const typewriterTexts = [
    'Automated Intelligence.',
    'Real-Time Insights.',
    'Zero Manual Work.',
    'Enterprise Pipelines.',
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-[#0d1a21]">
      {/* Three.js Neural Background */}
      <div className="absolute inset-0 z-0">
        <NeuralBackground />
      </div>

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 bg-radial-glow opacity-60 z-1 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0d1a21] to-transparent z-1 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0d1a21] to-transparent z-1 pointer-events-none" />

      <Container className="relative z-10 pt-32 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT: Text + CTAs */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">

            <div className="flex justify-center lg:justify-start">
              <AnimatedBadge>AI-Powered Data Automation Platform</AnimatedBadge>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold tracking-tight text-[#F1F6F4] leading-[1.05] font-[JetBrains_Mono]">
              Turn Complex Data Into{' '}
              <br className="hidden sm:block" />
              <TypewriterText texts={typewriterTexts} />
            </h1>

            <p className="text-lg text-[#89a5ad] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Connect all your databases and SaaS systems, clean data with context-aware AI pipelines, and ship real-time reports — in minutes, not months.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('open-lead-modal', { detail: { intent: 'Waitlist' } }))}
                className="group glow-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FFC801] to-[#FF9932] px-8 py-4 text-base font-extrabold text-[#172B36] shadow-xl shadow-[#FFC801]/20 hover:shadow-[#FFC801]/40 hover:scale-105 active:scale-95 transition-all font-[JetBrains_Mono]"
              >
                Start Automating
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('open-lead-modal', { detail: { intent: 'Demo' } }))}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl border border-[#244655] bg-[#172B36]/60 hover:bg-[#1c333f] hover:border-[#FFC801]/30 px-8 py-4 text-base font-semibold text-[#D9E8E2] hover:text-white transition-all backdrop-blur-sm"
              >
                <Play className="h-4 w-4 fill-current text-[#FFC801]" />
                Watch Platform Demo
              </button>
            </div>

            {/* Live Counters */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-4">
              <LiveCounter value={records} label="Records Synced" icon={TrendingUp} color="text-[#FFC801]" />
              <LiveCounter value={`${flows}+`} label="Active Flows" icon={Zap} color="text-[#FF9932]" />
              <LiveCounter value={uptime} label="SLA Uptime" icon={Shield} color="text-[#D9E8E2]" />
            </div>

            {/* Trust strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-[11px] text-[#89a5ad] font-[JetBrains_Mono] pt-2 border-t border-[#244655]/60">
              {['No credit card required', 'Setup in minutes', 'SOC2 Compliant', 'Cancel anytime'].map(t => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFC801] animate-pulse" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT: 3D Orb + floating cards */}
          <div className="lg:col-span-5 relative h-[480px] flex items-center justify-center">
            {/* Central 3D Orb */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-72">
                <FloatingDataOrb color={0xffc801} size={3.8} speed={0.5} />
              </div>
            </div>

            {/* Floating UI cards orbiting the sphere */}
            <div className="absolute top-8 right-4 animate-float">
              <div className="bg-[#172B36]/90 border border-[#FFC801]/30 rounded-2xl p-4 backdrop-blur-md shadow-xl min-w-[160px]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-2 w-2 rounded-full bg-[#FFC801] animate-pulse" />
                  <span className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] uppercase">AI Engine</span>
                </div>
                <div className="text-lg font-extrabold text-[#F1F6F4] font-[JetBrains_Mono]">4,812</div>
                <div className="text-[10px] text-[#FF9932] font-[JetBrains_Mono]">records/sec ↑ 12%</div>
              </div>
            </div>

            <div className="absolute bottom-12 left-0 animate-float-delayed">
              <div className="bg-[#172B36]/90 border border-[#D9E8E2]/20 rounded-2xl p-4 backdrop-blur-md shadow-xl min-w-[148px]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-2 w-2 rounded-full bg-[#D9E8E2] animate-pulse" />
                  <span className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] uppercase">Accuracy</span>
                </div>
                <div className="text-lg font-extrabold text-[#D9E8E2] font-[JetBrains_Mono]">99.8%</div>
                <div className="text-[10px] text-[#89a5ad] font-[JetBrains_Mono]">AI parse precision</div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-2 -translate-y-1/2 animate-float" style={{ animationDelay: '1s' }}>
              <div className="bg-[#172B36]/90 border border-[#FF9932]/30 rounded-2xl p-3 backdrop-blur-md shadow-xl">
                <div className="text-[10px] font-[JetBrains_Mono] text-[#89a5ad] uppercase mb-1">Pipeline</div>
                <div className="flex items-center gap-1.5">
                  {['S3', 'AI', 'BQ'].map((s, i) => (
                    <React.Fragment key={s}>
                      <span className="text-[9px] font-bold font-[JetBrains_Mono] bg-[#FF9932]/10 border border-[#FF9932]/20 text-[#FF9932] px-1.5 py-0.5 rounded">{s}</span>
                      {i < 2 && <span className="text-[#FF9932] text-[10px]">→</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 right-8 animate-float-delayed" style={{ animationDelay: '0.5s' }}>
              <div className="bg-[#172B36]/90 border border-[#244655] rounded-xl px-3 py-2 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D9E8E2] animate-pulse" />
                  <span className="text-[10px] text-[#D9E8E2] font-[JetBrains_Mono] font-bold">All systems nominal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Scroll arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-60">
        <span className="text-[10px] text-[#89a5ad] font-[JetBrains_Mono] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#FFC801]/60 to-transparent animate-pulse" />
      </div>
    </section>
  );
};
