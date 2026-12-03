import { indiaTimeZone } from "@/shared/lib/india-date-key";

const dayFormat = new Intl.DateTimeFormat("en-GB", { timeZone: indiaTimeZone, weekday: "short", day: "numeric", month: "short" });
const timeFormat = new Intl.DateTimeFormat("en-US", { timeZone: indiaTimeZone, hour: "numeric", minute: "2-digit" });

/** "Thu 12 Nov, 8:00 PM" in India time. */
export function formatShowTime(startsAt: string): string {
  const start = new Date(startsAt);
  return `${dayFormat.format(start)}, ${timeFormat.format(start)}`;
}

const longDayFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: indiaTimeZone,
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});

/** "Thu, 12 Nov 2026" in India time. */
export function formatShowDate(startsAt: string): string {
  const parts = longDayFormat.formatToParts(new Date(startsAt));
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  return `${part("weekday")}, ${part("day")} ${part("month")} ${part("year")}`;
}

/** "8:00 PM" in India time. */
export function formatShowClock(startsAt: string): string {
  return timeFormat.format(new Date(startsAt));
}
