import { pricingMatrix, CurrencyConfig } from "../data/pricing";

export interface CalculatedPrice {
  monthlyEquivalent: number;
  totalBilled: number;
  currencySymbol: string;
  locale: string;
}

/**
 * Calculates price according to the multi-dimensional pricing matrix
 * Formula: base rate * currency conversion rate * regional tariff * number of billing months * billing discount
 */
export function calculatePrice(
  planId: "starter" | "professional" | "enterprise",
  currencyCode: "USD" | "INR" | "EUR",
  billingCycleId: "monthly" | "annual"
): CalculatedPrice {
  const plan = pricingMatrix.plans[planId];
  const currency: CurrencyConfig = pricingMatrix.currencies[currencyCode];
  const cycle = pricingMatrix.billing[billingCycleId];

  if (!plan || !currency || !cycle) {
    throw new Error(`Invalid pricing parameters: ${planId}, ${currencyCode}, ${billingCycleId}`);
  }

  const baseRate = plan.baseMonthlyUSD;
  const currencyRate = currency.rate;
  const regionalTariff = currency.regionalTariff;
  const months = cycle.months;
  const discount = cycle.discount;

  // Total amount charged for the entire cycle duration
  const totalBilled = baseRate * currencyRate * regionalTariff * months * discount;

  // Monthly equivalent shown to the user (e.g. ₹X/month, billed annually)
  const monthlyEquivalent = totalBilled / months;

  return {
    monthlyEquivalent,
    totalBilled,
    currencySymbol: currency.symbol,
    locale: currency.locale
  };
}
