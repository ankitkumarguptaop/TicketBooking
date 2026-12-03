import { Check, X } from "lucide-react";

import { cn } from "@/shared/lib/utils";

type Props = {
  tone: "success" | "muted";
  title: string;
  subtitle: string;
};

export function TicketHeading({ tone, title, subtitle }: Props) {
  const Icon = tone === "success" ? Check : X;
  return (
    <div className="flex flex-col items-center gap-3 text-center md:gap-4">
      <span
        aria-hidden
        className={cn(
          "flex size-12 items-center justify-center rounded-full",
          tone === "success" ? "bg-success/15 text-success" : "bg-secondary text-muted-foreground",
        )}
      >
        <Icon className="size-6" />
      </span>
      <h1 className="font-heading text-2xl font-bold md:text-4xl">{title}</h1>
      <p className="text-xs text-muted-foreground md:text-sm">{subtitle}</p>
    </div>
  );
}
