import { addDaysToDateKey, fromIndiaDateKey, toIndiaDateKey } from "@/shared/lib/india-date-key";

export type ShowDate = {
  /** YYYY-MM-DD in India time, used in the URL and sent to the API as `?date=`. */
  key: string;
  /** Noon India time on that day. Format it with `timeZone: indiaTimeZone`. */
  date: Date;
};

const bookableDays = 7;

/** Today plus the next six days, in India time (the API's `date` filter is India time too). */
export function getShowDates(now: Date): ShowDate[] {
  const todayKey = toIndiaDateKey(now);
  return Array.from({ length: bookableDays }, (_, offset) => {
    const key = addDaysToDateKey(todayKey, offset);
    return { key, date: fromIndiaDateKey(key) };
  });
}

/** Reads `?date=` from the URL. Missing or out-of-range dates fall back to today. */
export function getSelectedShowDate(
  searchParams: Record<string, string | string[] | undefined>,
  dates: ShowDate[],
): ShowDate {
  const value = searchParams.date;
  return dates.find((showDate) => showDate.key === value) ?? dates[0];
}
