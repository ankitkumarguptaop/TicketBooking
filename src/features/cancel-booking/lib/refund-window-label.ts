/** Which RefundPolicy band a refund percentage comes from. */
export function refundWindowLabel(percent: number): string {
  if (percent >= 100) return "More than 24 hours before show";
  if (percent > 0) return "2 to 24 hours before show";
  return "Less than 2 hours before show";
}
