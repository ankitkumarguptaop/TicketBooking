import type { ReactNode } from "react";

import { cn } from "@/shared/lib/utils";
import { RadioGroupItem } from "@/shared/ui/radio-group";

type Props = {
  value: string;
  title: string;
  description: string;
  selected: boolean;
  /** Extra fields shown under the title, e.g. the UPI id input. */
  children?: ReactNode;
};

/** One payment method card. Must sit inside a RadioGroup. Props only. */
export function PaymentMethodOption({ value, title, description, selected, children }: Props) {
  const itemId = `payment-method-${value}`;

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl border p-3.5 transition-colors lg:rounded-lg lg:p-4 has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
        selected ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40",
      )}
    >
      <label htmlFor={itemId} className="flex cursor-pointer flex-col gap-0.5 lg:gap-1">
        {/* The whole card is the visible control, so the radio dot itself is hidden. */}
        <RadioGroupItem id={itemId} value={value} className="sr-only" />
        <span className="text-sm font-bold lg:text-xs lg:font-semibold">{title}</span>
        <span className="text-xs text-muted-foreground">{description}</span>
      </label>
      {children}
    </div>
  );
}
