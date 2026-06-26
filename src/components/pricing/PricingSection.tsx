import React, { useState, useMemo } from "react";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { pricingMatrix, PlanConfig } from "../../data/pricing";
import { calculatePrice } from "../../utils/calculatePrice";
import { formatCurrency } from "../../utils/formatCurrency";
import { Check, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { cn } from "../../utils/cn";

// Isolated child card component to keep rendering optimal
const PricingCard: React.FC<{
  plan: PlanConfig;
  currencyCode: "USD" | "INR" | "EUR";
  billingCycleId: "monthly" | "annual";
  priceData: { monthlyEquivalent: number; totalBilled: number; currencySymbol: string; locale: string };
}> = React.memo(({ plan, currencyCode, billingCycleId, priceData }) => {
  const isPopular = plan.popular;

  // Format equivalent monthly rate
  const formattedMonthlyPrice = useMemo(() => {
    return formatCurrency(priceData.monthlyEquivalent, currencyCode, priceData.locale);
  }, [priceData.monthlyEquivalent, currencyCode, priceData.locale]);

  // Format total billed price for the cycle
  const formattedBilledPrice = useMemo(() => {
    return formatCurrency(priceData.totalBilled, currencyCode, priceData.locale);
  }, [priceData.totalBilled, currencyCode, priceData.locale]);

  return (
    <div
      className={cn(
        "relative rounded-2xl p-6.5 flex flex-col justify-between transition-all duration-300 border",
        isPopular
          ? "bg-[#172B36]/95 border-[#FFC801]/50 shadow-xl shadow-[#FFC801]/10 ring-1 ring-[#FFC801]/10 scale-102 lg:-translate-y-2 z-10"
          : "bg-[#0d1a21]/60 border-[#244655]/80 hover:border-[#2c515f]/80"
      )}
    >
      {/* Decorative Popular Top Glow */}
      {isPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-px bg-gradient-to-r from-transparent via-[#FFC801] to-transparent" />
      )}

      <div>
        {/* Popular Tag */}
        <div className="flex items-center justify-between gap-4 mb-4 min-h-[28px]">
          {isPopular ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFC801]/15 border border-[#FFC801]/30 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFC801] font-[JetBrains_Mono]">
              <Sparkles className="h-3 w-3 animate-pulse" />
              Most Popular
            </span>
          ) : (
            <span />
          )}
        </div>

        {/* Plan Header */}
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-[#F1F6F4] font-[JetBrains_Mono]">{plan.name}</h3>
          <p className="text-xs text-[#89a5ad] font-medium leading-relaxed">{plan.tagline}</p>
        </div>

        {/* Pricing Figures */}
        <div className="mt-6 mb-6 min-h-[82px] flex flex-col justify-center">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl sm:text-5xl font-extrabold font-[JetBrains_Mono] text-[#F1F6F4] tracking-tight">
              {formattedMonthlyPrice}
            </span>
            <span className="text-xs text-[#89a5ad] font-medium">/month</span>
          </div>
          
          <div className="mt-1.5 h-4">
            {billingCycleId === "annual" ? (
              <p className="text-[11px] font-[JetBrains_Mono] text-[#FFC801]/90">
                Billed {formattedBilledPrice} annually (Save 20%)
              </p>
            ) : (
              <p className="text-[11px] font-[JetBrains_Mono] text-[#89a5ad]">
                Billed monthly
              </p>
            )}
          </div>
        </div>

        {/* Action Call Button */}
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('open-lead-modal', { detail: { intent: plan.name } }))}
          className={cn(
            "w-full text-center py-3 rounded-xl font-extrabold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer font-[JetBrains_Mono]",
            isPopular
              ? "bg-gradient-to-r from-[#FFC801] to-[#FF9932] text-[#172B36] shadow-lg shadow-[#FFC801]/15 hover:shadow-[#FFC801]/25 hover:opacity-95"
              : "bg-[#172B36] border border-[#244655] text-[#D9E8E2] hover:text-white hover:bg-[#1c333f]"
          )}
        >
          {isPopular ? "Upgrade to Pro" : "Get Started Now"}
          <ArrowRight className="h-4 w-4" />
        </button>

        {/* Divider */}
        <div className="h-px bg-[#244655]/60 my-6" />

        {/* Features Checklist */}
        <div className="space-y-3.5">
          <p className="text-xs font-[JetBrains_Mono] font-bold text-[#89a5ad] uppercase tracking-widest">
            FEATURES INCLUDED:
          </p>
          <ul className="space-y-3" role="list">
            {plan.features.map((feat, fIdx) => (
              <li key={fIdx} className="flex items-start gap-2.5 text-xs text-[#D9E8E2] leading-normal">
                <Check className="h-4 w-4 text-[#FFC801] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
});

PricingCard.displayName = "PricingCard";

export const PricingSection: React.FC = () => {
  // ISO-compliant currency state: USD, INR, EUR
  const [currency, setCurrency] = useState<"USD" | "INR" | "EUR">("USD");
  // Billing duration state: monthly, annual
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  // Multi-dimensional price calculations
  const prices = useMemo(() => {
    return {
      starter: calculatePrice("starter", currency, billingCycle),
      professional: calculatePrice("professional", currency, billingCycle),
      enterprise: calculatePrice("enterprise", currency, billingCycle)
    };
  }, [currency, billingCycle]);

  return (
    <section 
      id="pricing"
      className="py-20 md:py-28 bg-[#0d1a21]/20 border-t border-[#244655] relative"
    >
      <Container>
        <SectionHeading
          badge="Predictable Rates"
          title="Transparent pricing for any scale"
          description="Select your optimal currency and billing interval. Compute regional tariffs and discounts instantly in our matrix."
        />

        {/* Controls block (isolated within PricingSection scope) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          
          {/* Currency Switcher */}
          <div className="flex flex-col items-center sm:items-start gap-1.5">
            <span className="text-[10px] font-[JetBrains_Mono] font-bold text-[#89a5ad] uppercase tracking-widest">
              SELECT CURRENCY
            </span>
            <div className="flex p-1 rounded-xl bg-[#172B36] border border-[#244655]" role="group" aria-label="Currency Selector">
              {(["USD", "INR", "EUR"] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-lg text-xs font-bold font-[JetBrains_Mono] tracking-wide transition-all cursor-pointer",
                    currency === curr
                      ? "bg-[#244655] text-white shadow-sm border border-[#2c515f]/50"
                      : "text-[#89a5ad] hover:text-[#D9E8E2]"
                  )}
                  aria-pressed={currency === curr}
                >
                  {curr} ({pricingMatrix.currencies[curr].symbol})
                </button>
              ))}
            </div>
          </div>

          {/* Billing Cycle Switcher */}
          <div className="flex flex-col items-center sm:items-start gap-1.5">
            <span className="text-[10px] font-[JetBrains_Mono] font-bold text-[#89a5ad] uppercase tracking-widest">
              BILLING DURATION
            </span>
            <div className="flex p-1 rounded-xl bg-[#172B36] border border-[#244655] items-center" role="group" aria-label="Billing Interval">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer font-[JetBrains_Mono]",
                  billingCycle === "monthly"
                    ? "bg-[#244655] text-white shadow-sm border border-[#2c515f]/50"
                    : "text-[#89a5ad] hover:text-[#D9E8E2]"
                )}
                aria-pressed={billingCycle === "monthly"}
              >
                Monthly
              </button>
              
              <button
                type="button"
                onClick={() => setBillingCycle("annual")}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer font-[JetBrains_Mono]",
                  billingCycle === "annual"
                    ? "bg-[#244655] text-white shadow-sm border border-[#2c515f]/50"
                    : "text-[#89a5ad] hover:text-[#D9E8E2]"
                )}
                aria-pressed={billingCycle === "annual"}
              >
                <span>Annual</span>
                <span className="text-[9px] font-[JetBrains_Mono] font-bold bg-[#FFC801]/10 border border-[#FFC801]/30 text-[#FFC801] px-1.5 py-0.2 rounded uppercase">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          <PricingCard
            plan={pricingMatrix.plans.starter}
            currencyCode={currency}
            billingCycleId={billingCycle}
            priceData={prices.starter}
          />
          <PricingCard
            plan={pricingMatrix.plans.professional}
            currencyCode={currency}
            billingCycleId={billingCycle}
            priceData={prices.professional}
          />
          <PricingCard
            plan={pricingMatrix.plans.enterprise}
            currencyCode={currency}
            billingCycleId={billingCycle}
            priceData={prices.enterprise}
          />
        </div>

        {/* Security / Guarantee Seal */}
        <div className="mt-12 text-center max-w-md mx-auto">
          <p className="text-xs text-[#89a5ad] font-[JetBrains_Mono] leading-relaxed flex items-center justify-center gap-2">
            <ShieldCheck className="h-4.5 w-4.5 text-[#FFC801] shrink-0" />
            <span>Secure 256-bit checkout • Instant onboarding • Cancel anytime</span>
          </p>
        </div>

      </Container>
    </section>
  );
};
