"use client";

import { Controller, type Control } from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";

import type { PaymentValues } from "../model/payment-schema";

type Props = {
  control: Control<PaymentValues>;
};

export function UpiIdField({ control }: Props) {
  return (
    <Controller
      control={control}
      name="upiId"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          {/* The card already says "UPI", so the label is for screen readers only. */}
          <FieldLabel htmlFor="field-upi-id" className="sr-only">
            UPI id
          </FieldLabel>
          <Input
            {...field}
            id="field-upi-id"
            placeholder="yourname@upi"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={fieldState.invalid}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} className="text-xs" />}
        </Field>
      )}
    />
  );
}
