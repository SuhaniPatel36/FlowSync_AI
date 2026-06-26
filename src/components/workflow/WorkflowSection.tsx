import React, { useState } from 'react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { FloatingDataOrb } from '../three/FloatingDataOrb';
import { Database, GitFork, Cpu, BarChart3, CheckCircle, ArrowRight } from 'lucide-react';

const steps = [
  {
    stepNumber: '01',
    title: 'Connect Data',
    description: 'Link PostgreSQL, S3, Slack, REST APIs, or any SaaS tool in seconds. OAuth, API keys, or private tunnels — FlowSync handles all auth.',
    icon: Database,
    color: 0xffc801,
    accentClass: 'text-[#FFC801] bg-[#FFC801]/10 border-[#FFC801]/20',
    details: ['120+ native connectors', 'Auto schema detection', 'Real-time CDC support', 'VPN/private tunnels'],
  },
  {
    stepNumber: '02',
    title: 'Build Automation',
    description: 'Design branching pipelines visually. Set event triggers, cron schedules, webhook listeners, and complex conditional logic — no code required.',
    icon: GitFork,
    color: 0xff9932,
    accentClass: 'text-[#FF9932] bg-[#FF9932]/10 border-[#FF9932]/20',
    details: ['Drag & drop builder', 'Conditional branches', 'Retry logic built-in', 'Version control'],
  },
  {
    stepNumber: '03',
    title: 'Let AI Process',
    description: 'Inject AI blocks to clean schemas, translate formats, enrich records, detect anomalies, and generate executive summaries — all at 99.8% precision.',
    icon: Cpu,
    color: 0xd9e8e2,
    accentClass: 'text-[#D9E8E2] bg-[#D9E8E2]/10 border-[#D9E8E2]/20',
    details: ['GPT-4 powered parsing', 'Anomaly detection', 'Auto schema mapping', 'Contextual enrichment'],
  },
  {
    stepNumber: '04',
    title: 'Monitor & Deliver',
    description: 'Watch pipelines live. Auto-compile executive PDFs. Push to Slack, BigQuery, warehouses, or any custom endpoint — on your schedule.',
    icon: BarChart3,
    color: 0xffc801,
    accentClass: 'text-[#FFC801] bg-[#FFC801]/10 border-[#FFC801]/20',
    details: ['Live telemetry view', 'Auto executive reports', 'Multi-channel delivery', 'SLA alerting'],
  },
];

export const WorkflowSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const active = steps[activeStep];
  const Icon = active.icon;

  return (
    <section id="how-it-works" className="py-28 bg-[#0d1a21] bg-dot-pattern relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[#FFC801]/5 blur-[120px] pointer-events-none" />

      <Container>
        <SectionHeading
          badge="Simple Deployment"
          title="Live in 4 steps. Automated forever."
          description="From raw messy data to fully automated intelligence pipelines — in under 30 minutes."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-16">

          {/* LEFT: Step tabs */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {steps.map((step, i) => {
              const SIcon = step.icon;
              const isActive = activeStep === i;
              const isPast = i < activeStep;
              return (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`group relative text-left p-5 rounded-2xl border transition-all duration-400 cursor-pointer overflow-hidden ${
                    isActive
                      ? 'border-[#FFC801]/50 bg-[#172B36] shadow-xl shadow-[#FFC801]/10'
                      : 'border-[#244655] bg-[#0d1a21]/60 hover:border-[#2c515f] hover:bg-[#172B36]/40'
                  }`}
                >
                  {isActive && <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFC801]/60 to-transparent" />}
                  <div className="flex items-center gap-4">
                    <div className={`h-12 w-12 rounded-xl border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isPast ? 'bg-[#FFC801]/20 border-[#FFC801]/40 text-[#FFC801]' : step.accentClass
                    } ${isActive ? 'scale-110' : ''}`}>
                      {isPast ? <CheckCircle className="h-6 w-6" /> : <SIcon className="h-6 w-6" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] font-[JetBrains_Mono] font-bold transition-colors ${isActive ? 'text-[#FFC801]' : 'text-[#56757e]'}`}>
                          STEP {step.stepNumber}
                        </span>
                        {isPast && <span className="text-[9px] font-[JetBrains_Mono] text-[#FFC801] bg-[#FFC801]/10 px-1.5 rounded">DONE</span>}
                      </div>
                      <div className={`font-bold font-[JetBrains_Mono] transition-colors ${isActive ? 'text-[#F1F6F4]' : 'text-[#89a5ad] group-hover:text-[#D9E8E2]'}`}>
                        {step.title}
                      </div>
                    </div>
                    <ArrowRight className={`h-4 w-4 flex-shrink-0 transition-all duration-300 ${isActive ? 'text-[#FFC801] translate-x-0' : 'text-[#56757e] -translate-x-1'}`} />
                  </div>

                  {/* Progress connector */}
                  {i < steps.length - 1 && (
                    <div className={`absolute bottom-0 left-11 w-0.5 h-3 transition-colors duration-300 ${i < activeStep ? 'bg-[#FFC801]/50' : 'bg-[#244655]'}`}
                      style={{ bottom: '-12px' }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT: Active step detail */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-[#244655] bg-[#172B36]/50 overflow-hidden relative h-full min-h-[420px]" key={active.title}>
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFC801]/50 to-transparent" />

              <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                {/* Text side */}
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-3 rounded-2xl border ${active.accentClass}`}>
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="text-xs font-[JetBrains_Mono] font-bold text-[#89a5ad] uppercase tracking-widest">Step {active.stepNumber}</span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#F1F6F4] font-[JetBrains_Mono] mb-4">{active.title}</h3>
                    <p className="text-[#89a5ad] leading-relaxed text-sm mb-6">{active.description}</p>
                    <ul className="space-y-2.5">
                      {active.details.map((d, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-sm text-[#D9E8E2]">
                          <CheckCircle className="h-4 w-4 text-[#FFC801] flex-shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => setActiveStep(i => Math.min(i + 1, steps.length - 1))}
                    disabled={activeStep === steps.length - 1}
                    className="mt-6 flex items-center gap-2 text-sm font-bold font-[JetBrains_Mono] text-[#FFC801] hover:text-[#FF9932] transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {activeStep === steps.length - 1 ? 'All Steps Complete ✓' : 'Next Step'}
                    {activeStep < steps.length - 1 && <ArrowRight className="h-4 w-4" />}
                  </button>
                </div>

                {/* 3D Orb side */}
                <div className="relative bg-[#0d1a21]/60 flex items-center justify-center p-8 border-l border-[#244655]">
                  <div className="w-full h-56">
                    <FloatingDataOrb color={active.color} size={3.2} speed={0.55} />
                  </div>
                  {/* Step counter badge */}
                  <div className="absolute top-4 right-4 text-5xl font-extrabold font-[JetBrains_Mono] text-[#244655] select-none">
                    {active.stepNumber}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
