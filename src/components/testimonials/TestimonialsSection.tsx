import React, { useState } from 'react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { testimonials } from '../../data/testimonials';
import { Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [active, setActive] = useState(0);

  const prev = () => setActive(i => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive(i => (i + 1) % testimonials.length);

  const test = testimonials[active];

  return (
    <section id="testimonials" className="py-28 bg-[#0d1a21] bg-dot-pattern relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[#FFC801]/5 blur-[120px] pointer-events-none" />
      <Container>
        <SectionHeading badge="Customer Stories" title="Loved by operators." description="Real teams. Real results. No fluff." />

        <div className="max-w-4xl mx-auto mt-16">
          {/* Featured large testimonial */}
          <div className="relative rounded-3xl border border-[#244655] bg-[#172B36]/60 p-8 md:p-12 overflow-hidden mb-8" key={active}>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFC801]/40 to-transparent" />
            <div className="absolute top-6 right-6 text-[#244655]/60">
              <Quote className="h-16 w-16 stroke-1" />
            </div>

            <div className="flex items-center gap-1.5 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-[#FFC801] text-[#FFC801]" />)}
              <span className="ml-2 text-[11px] font-bold font-[JetBrains_Mono] text-[#FFC801] bg-[#FFC801]/10 border border-[#FFC801]/20 px-2.5 py-0.5 rounded-full">
                {test.metric}
              </span>
            </div>

            <p className="text-lg md:text-xl text-[#D9E8E2] leading-relaxed mb-8 max-w-2xl font-normal">
              "{test.feedback}"
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-[#FFC801] to-[#FF9932] flex items-center justify-center font-extrabold text-sm text-[#172B36] uppercase tracking-wider shadow-lg shadow-[#FFC801]/15 font-[JetBrains_Mono]">
                  {test.initials}
                </div>
                <div>
                  <div className="font-bold text-[#F1F6F4] font-[JetBrains_Mono]">{test.name}</div>
                  <div className="text-sm text-[#89a5ad]">{test.role} · <span className="text-[#D9E8E2] font-medium">{test.company}</span></div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-3">
                <button onClick={prev} className="h-10 w-10 rounded-xl border border-[#244655] bg-[#0d1a21]/60 hover:border-[#FFC801]/40 hover:bg-[#172B36] flex items-center justify-center text-[#89a5ad] hover:text-[#FFC801] transition-all cursor-pointer">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <button key={i} onClick={() => setActive(i)} className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${i === active ? 'w-6 bg-[#FFC801]' : 'w-1.5 bg-[#244655] hover:bg-[#2c515f]'}`} />
                  ))}
                </div>
                <button onClick={next} className="h-10 w-10 rounded-xl border border-[#244655] bg-[#0d1a21]/60 hover:border-[#FFC801]/40 hover:bg-[#172B36] flex items-center justify-center text-[#89a5ad] hover:text-[#FFC801] transition-all cursor-pointer">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mini cards grid */}
          <div className="grid grid-cols-3 gap-3">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  i === active ? 'border-[#FFC801]/40 bg-[#172B36]' : 'border-[#244655] bg-[#0d1a21]/40 hover:border-[#2c515f]'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-7 w-7 rounded-xl bg-gradient-to-tr from-[#FFC801] to-[#FF9932] flex items-center justify-center font-bold text-[9px] text-[#172B36] font-[JetBrains_Mono]">
                    {t.initials}
                  </div>
                  <div className="text-xs font-bold text-[#F1F6F4] font-[JetBrains_Mono] truncate">{t.name}</div>
                </div>
                <div className="text-[10px] font-bold font-[JetBrains_Mono] text-[#FFC801]">{t.metric}</div>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
