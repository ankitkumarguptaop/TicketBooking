"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";

import { PaymentMethodOption, type PaymentMethod } from "@/entities/payment";
import { getErrorMessage } from "@/shared/api/get-error-message";
import { formatRupees } from "@/shared/lib/format-rupees";
import { Button } from "@/shared/ui/button";
import { RadioGroup } from "@/shared/ui/radio-group";

import { usePayBookingMutation } from "../api/pay-api";
import { paymentSchema, type PaymentValues } from "../model/payment-schema";
import { UpiIdField } from "./upi-id-field";

type Props = {
  bookingId: string;
  showId: string;
  /** Amount payable in paise, shown on the button. */
  amountMinor: number;
  /** True when there is nothing to pay for, e.g. the seat hold ended. */
  disabled: boolean;
  onPaid: () => void;
  /** Short line under the Pay button in the mobile pay bar. */
  payBarNote?: ReactNode;
};

const methodOptions: { value: PaymentMethod; title: string; description: string }[] = [
  { value: "upi", title: "UPI", description: "Pay with any UPI app" },
  { value: "card", title: "Credit or debit card", description: "Visa, Mastercard, RuPay" },
  { value: "netbanking", title: "Net banking", description: "All major banks" },
  { value: "wallet", title: "Wallets", description: "Linked wallets" },
];

export function PaymentForm({ bookingId, showId, amountMinor, disabled, onPaid, payBarNote }: Props) {
  const [payBooking, { isLoading, error }] = usePayBookingMutation();

  const form = useForm<PaymentValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: { method: "upi", upiId: "" },
  });

  async function handleSubmit({ method, upiId }: PaymentValues) {
    const result = await payBooking({ bookingId, showId, method, upiId: method === "upi" ? upiId : undefined });
    if (!result.error) onPaid();
  }

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} noValidate className="flex flex-col gap-4">
      <Controller
        control={form.control}
        name="method"
        render={({ field }) => (
          <RadioGroup
            aria-label="Payment method"
            value={field.value}
            onValueChange={field.onChange}
            disabled={disabled || isLoading}
            className="gap-3.5 lg:gap-3"
          >
            {methodOptions.map((option) => (
              <PaymentMethodOption key={option.value} {...option} selected={field.value === option.value}>
                {option.value === "upi" && field.value === "upi" && <UpiIdField control={form.control} />}
              </PaymentMethodOption>
            ))}
          </RadioGroup>
        )}
      />

      {error && (
        <p role="alert" className="rounded-md bg-destructive/15 px-3 py-2 text-xs text-destructive">
          Payment failed: {getErrorMessage(error)} Press Pay to try again.
        </p>
      )}

      {/* Mobile: a bar fixed to the bottom of the screen, so Pay is always in reach.
          It stays inside the <form>, so the button still submits it. */}
      <div className="flex flex-col gap-2 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:border-t max-lg:border-border max-lg:bg-card max-lg:p-4">
        <Button type="submit" size="lg" className="w-full" disabled={disabled || isLoading}>
          {isLoading ? "Processing payment…" : `Pay ${formatRupees(amountMinor)}`}
        </Button>
        {payBarNote && <p className="text-center text-[0.6875rem] text-muted-foreground lg:hidden">{payBarNote}</p>}
      </div>
    </form>
  );
}
