import { Suspense, type ReactNode } from "react";

import { Container } from "@/shared/ui/container";
import { Stepper } from "@/shared/ui/stepper";

type Props = {
  title: string;
  subtitle: string;
  /** Zero-based: 0 seats, 1 payment, 2 ticket. */
  currentStep: number;
  /** Mobile back arrow to the previous step (desktop has the stepper instead). */
  back?: ReactNode;
  /** The seat-hold countdown, when there is a hold. */
  timer?: ReactNode;
};

const bookingSteps = ["Seats", "Payment", "Ticket"];

export function BookingHeader({ title, subtitle, currentStep, back, timer }: Props) {
  return (
    <div className="border-b border-border bg-background md:bg-card">
      {/* Mobile: title row, then the timer as a full-width bar. */}
      <Container className="flex flex-wrap items-center justify-between gap-x-4 md:min-h-20 md:py-4">
        <div className="flex h-14 items-center gap-3 md:h-auto">
          {/* The slots read the booking on the client; nothing to show until it loads. */}
          <Suspense>{back}</Suspense>
          <div className="flex flex-col gap-0.5 md:gap-1">
            <h1 className="font-heading text-base font-bold md:text-xl">{title}</h1>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <Stepper steps={bookingSteps} currentStep={currentStep} className="hidden md:flex" />
        <Suspense>{timer}</Suspense>
      </Container>
    </div>
  );
}
