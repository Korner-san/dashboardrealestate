const ilsCurrency = new Intl.NumberFormat("he-IL", {
  style: "currency",
  currency: "ILS",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const wholeNumber = new Intl.NumberFormat("he-IL", { maximumFractionDigits: 0 });

export function formatCurrency(value: number): string {
  return ilsCurrency.format(value);
}

export function formatNumber(value: number): string {
  return wholeNumber.format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}

export function formatOptionalCurrency(value: number | null): string {
  return value === null ? "—" : formatCurrency(value);
}

export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
