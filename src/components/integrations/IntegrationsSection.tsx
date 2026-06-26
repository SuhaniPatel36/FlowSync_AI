import React, { useState } from 'react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { InteractiveGlobe } from '../three/InteractiveGlobe';
import { FileSpreadsheet, MessageSquare, BookOpen, Users, Compass, Database, Server, Globe, Check, ArrowRight } from 'lucide-react';

const integrations = [
  { name: 'Google Sheets', category: 'Productivity', icon: FileSpreadsheet, color: 'text-[#D9E8E2] bg-[#D9E8E2]/10 border-[#D9E8E2]/20', desc: 'Sync rows bidirectionally in real-time.' },
  { name: 'Slack', category: 'Comms', icon: MessageSquare, color: 'text-[#FF9932] bg-[#FF9932]/10 border-[#FF9932]/20', desc: 'AI-summarized alerts & reports.' },
  { name: 'Notion', category: 'Knowledge', icon: BookOpen, color: 'text-[#F1F6F4] bg-[#172B36] border-[#244655]', desc: 'Push structured data to databases.' },
  { name: 'Salesforce', category: 'CRM', icon: Users, color: 'text-[#FFC801] bg-[#FFC801]/10 border-[#FFC801]/20', desc: 'Pipeline CRM events & lead scoring.' },
  { name: 'HubSpot', category: 'Marketing', icon: Compass, color: 'text-[#FF9932] bg-[#FF9932]/10 border-[#FF9932]/20', desc: 'Auto-enrich contacts & track campaigns.' },
  { name: 'PostgreSQL', category: 'Database', icon: Database, color: 'text-[#89a5ad] bg-[#114C5A] border-[#244655]', desc: 'CDC & transactional event streaming.' },
  { name: 'MongoDB', category: 'Database', icon: Server, color: 'text-[#D9E8E2] bg-[#D9E8E2]/10 border-[#D9E8E2]/20', desc: 'Schema-free document automation.' },
  { name: 'REST API', category: 'Developer', icon: Globe, color: 'text-[#FFC801] bg-[#FFC801]/10 border-[#FFC801]/20', desc: 'Any endpoint as a live data source.' },
];

export const IntegrationsSection: React.FC = () => {
  const [activeIntegration, setActiveIntegration] = useState<number | null>(null);

  return (
    <section id="integrations" className="py-28 bg-[#0d1a21] border-t border-[#244655] relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-[#FFC801]/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-[#FF9932]/5 blur-[100px] pointer-events-none" />

      <Container>
        <SectionHeading
          badge="120+ Connectors"
          title="Connect everything. Everywhere."
          description="FlowSync AI bridges every corner of your data stack. Drag, drop, configure — live in seconds."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-16">

          {/* LEFT: Integration Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {integrations.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeIntegration === idx;
              return (
                <button
                  key={idx}
                  onMouseEnter={() => setActiveIntegration(idx)}
                  onMouseLeave={() => setActiveIntegration(null)}
                  onClick={() => setActiveIntegration(isActive ? null : idx)}
                  className={`group text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden ${
                    isActive
                      ? 'border-[#FFC801]/50 bg-[#172B36] shadow-lg shadow-[#FFC801]/10 scale-105'
                      : 'border-[#244655] bg-[#0d1a21]/60 hover:border-[#2c515f] hover:bg-[#172B36]/40'
                  }`}
                >
                  {isActive && (
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFC801]/60 to-transparent" />
                  )}
                  <div className={`h-10 w-10 rounded-xl border flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-110 ${item.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className={`font-bold text-sm font-[JetBrains_Mono] transition-colors ${isActive ? 'text-[#FFC801]' : 'text-[#F1F6F4] group-hover:text-[#D9E8E2]'}`}>
                    {item.name}
                  </div>
                  <div className="text-[9px] font-[JetBrains_Mono] text-[#89a5ad] uppercase tracking-wider">{item.category}</div>

                  {isActive && (
                    <div className="mt-2 text-[11px] text-[#D9E8E2] leading-relaxed animate-fade-up">
                      {item.desc}
                      <div className="flex items-center gap-1 mt-1.5 text-[#FFC801] font-[JetBrains_Mono] font-bold text-[10px]">
                        <Check className="h-3 w-3" /> Connected
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* CENTER: Interactive 3D Globe */}
          <div className="lg:col-span-4 h-[420px] relative">
            <div className="absolute inset-0 rounded-3xl overflow-hidden border border-[#244655] bg-[#0d1a21]/80">
              <InteractiveGlobe />
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-[JetBrains_Mono] text-[#89a5ad] whitespace-nowrap bg-[#0d1a21]/80 px-3 py-1 rounded-full border border-[#244655]">
              🖱 Drag to rotate globe
            </div>
          </div>

          {/* RIGHT: Stats + CTA */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="bg-[#172B36]/60 rounded-2xl border border-[#244655] p-5 space-y-4">
              <h3 className="text-lg font-extrabold text-[#F1F6F4] font-[JetBrains_Mono]">Universal Bridge</h3>
              <p className="text-sm text-[#89a5ad] leading-relaxed">FlowSync manages auth, rate-limiting, schema mapping, and error-retry automatically.</p>

              <div className="space-y-2">
                {[
                  { label: 'OAuth 2.0 / API Key', ok: true },
                  { label: 'AES-256 Encrypted', ok: true },
                  { label: 'Auto Credential Rotation', ok: true },
                  { label: 'Custom Private APIs', ok: true },
                ].map(f => (
                  <div key={f.label} className="flex items-center gap-2 text-xs text-[#D9E8E2] font-[JetBrains_Mono]">
                    <Check className="h-3.5 w-3.5 text-[#FFC801] flex-shrink-0" />
                    {f.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FFC801]/10 to-[#FF9932]/10 rounded-2xl border border-[#FFC801]/20 p-5 text-center">
              <div className="text-3xl font-extrabold font-[JetBrains_Mono] text-[#FFC801] mb-1">120+</div>
              <div className="text-xs text-[#89a5ad] font-[JetBrains_Mono] uppercase tracking-wider mb-4">Supported Connectors</div>
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('open-lead-modal', { detail: { intent: 'Integrations' } }))}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#FFC801] to-[#FF9932] text-[#172B36] font-extrabold text-xs font-[JetBrains_Mono] py-2.5 rounded-xl hover:opacity-90 transition-all cursor-pointer"
              >
                Request Integration <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
