/** Indian locale + INR for all displayed money. */

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** Shorter labels for chart axes (e.g. ₹10K, ₹1.2L). */
export function formatInrAxis(amount: number): string {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      notation: "compact",
      compactDisplay: "short",
      maximumFractionDigits: 1,
    }).format(amount);
  } catch {
    const abs = Math.abs(amount);
    if (abs >= 1e7) return `₹${(amount / 1e7).toFixed(1)}Cr`;
    if (abs >= 1e5) return `₹${(amount / 1e5).toFixed(1)}L`;
    if (abs >= 1e3) return `₹${(amount / 1e3).toFixed(0)}K`;
    return formatInr(amount);
  }
}
