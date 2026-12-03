import { cn } from "@/shared/lib/utils";

type Props = {
  steps: string[];
  /** Zero-based index of the current step. Steps before it show as done. */
  currentStep: number;
  className?: string;
};

export function Stepper({ steps, currentStep, className }: Props) {
  return (
    <ol aria-label="Progress" className={cn("flex items-center gap-5", className)}>
      {steps.map((step, position) => {
        const isCurrent = position === currentStep;
        const isDone = position < currentStep;
        return (
          <li
            key={step}
            aria-current={isCurrent ? "step" : undefined}
            className={cn(
              "flex items-center gap-2 text-xs",
              isCurrent && "font-semibold text-foreground",
              isDone && "font-semibold text-success",
              !isCurrent && !isDone && "text-muted-foreground",
            )}
          >
            <span
              className={cn(
                "flex size-5 items-center justify-center rounded-full border text-[0.625rem] font-bold",
                isCurrent && "border-primary bg-primary text-primary-foreground",
                isDone && "border-success",
                !isCurrent && !isDone && "border-border",
              )}
            >
              {position + 1}
            </span>
            {step}
            {isDone && <span className="sr-only">(done)</span>}
          </li>
        );
      })}
    </ol>
  );
}
