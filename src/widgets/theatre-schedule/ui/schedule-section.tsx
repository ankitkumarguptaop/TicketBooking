import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function ScheduleSection({ children }: Props) {
  return (
    <section id="schedule" aria-labelledby="schedule-heading" className="flex scroll-mt-24 flex-col gap-5">
      <h2 id="schedule-heading" className="font-heading text-lg font-bold">
        Movies and showtimes
      </h2>
      {children}
    </section>
  );
}
