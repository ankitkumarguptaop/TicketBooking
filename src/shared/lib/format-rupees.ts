/** 65400 paise → "Rs 654"; 65450 → "Rs 654.50". */
export function formatRupees(amountMinor: number): string {
  const rupees = amountMinor / 100;
  return `Rs ${Number.isInteger(rupees) ? rupees : rupees.toFixed(2)}`;
}
