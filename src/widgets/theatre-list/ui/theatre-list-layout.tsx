import type { ReactNode } from "react";

type Props = {
  /** Muted text after the title, e.g. "5 theatres". */
  count?: string;
  children: ReactNode;
};

export function TheatreListLayout({ count, children }: Props) {
  return (
    <section aria-labelledby="theatres-heading" className="flex flex-col gap-8">
      <h1 id="theatres-heading" className="flex items-baseline gap-3 font-heading text-2xl font-bold tracking-tight">
        Theatres
        {count && <span className="text-sm font-medium text-muted-foreground">{count}</span>}
      </h1>
      {children}
    </section>
  );
}
