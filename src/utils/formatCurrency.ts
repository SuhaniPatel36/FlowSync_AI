/**
 * Formats a numeric value as currency using standard Intl.NumberFormat APIs
 */
export function formatCurrency(
  value: number,
  currencyCode: "USD" | "INR" | "EUR",
  locale: string
): string {
  // Use compact formatting if needed, but standard currency formatting is cleaner for SaaS pricing
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });

  return formatter.format(value);
}
