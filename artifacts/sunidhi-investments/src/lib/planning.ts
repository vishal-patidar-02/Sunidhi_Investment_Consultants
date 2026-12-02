// Monthly contributions are made at the beginning of each month. The selected
// annual assumption is a nominal rate compounded monthly, excluding fees/taxes.
export function projectSIP(monthly: number, years: number, annualRate: number) {
  if (
    ![monthly, years, annualRate].every(Number.isFinite) ||
    monthly < 0 ||
    years < 0 ||
    annualRate < 0
  ) {
    throw new RangeError("Enter non-negative, finite planning assumptions.");
  }
  const months = Math.round(years * 12);
  const rate = annualRate / 1200;
  const invested = monthly * months;
  const total =
    rate === 0
      ? invested
      : monthly * (Math.expm1(months * Math.log1p(rate)) / rate) * (1 + rate);
  return { invested, total, growth: Math.max(0, total - invested) };
}

export function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}
