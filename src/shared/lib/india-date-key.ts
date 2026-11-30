/** Every date and time in the app is shown in India time, whatever timezone the server runs in. */
export const indiaTimeZone = "Asia/Kolkata";

// en-CA formats dates as YYYY-MM-DD.
const indiaDateFormat = new Intl.DateTimeFormat("en-CA", { timeZone: indiaTimeZone });
const indiaWeekdayFormat = new Intl.DateTimeFormat("en-US", { timeZone: indiaTimeZone, weekday: "short" });

/** YYYY-MM-DD in India time, the timezone the API uses for release dates and show dates. */
export function toIndiaDateKey(date: Date): string {
  return indiaDateFormat.format(date);
}

/** Noon India time on that day: a Date that formats as the same day in any timezone near India's. */
export function fromIndiaDateKey(dateKey: string): Date {
  return new Date(`${dateKey}T12:00:00+05:30`);
}

/** "2026-11-30" + 2 → "2026-12-02". */
export function addDaysToDateKey(dateKey: string, days: number): string {
  return toIndiaDateKey(new Date(fromIndiaDateKey(dateKey).getTime() + days * 86_400_000));
}

/** True on Saturday and Sunday in India. */
export function isIndiaWeekend(date: Date): boolean {
  const weekday = indiaWeekdayFormat.format(date);
  return weekday === "Sat" || weekday === "Sun";
}
