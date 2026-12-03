import { z } from "zod";

import { paymentMethods } from "@/entities/payment";

/** name@bank, e.g. "ankit@upi" or "ankit.k@okhdfcbank". */
const upiIdPattern = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/;

export const paymentSchema = z
  .object({
    method: z.enum(paymentMethods),
    upiId: z.string().trim(),
  })
  // The UPI id only matters when UPI is picked, so it's checked here rather than on the field.
  .superRefine((values, context) => {
    if (values.method === "upi" && !upiIdPattern.test(values.upiId)) {
      context.addIssue({ code: "custom", path: ["upiId"], message: "Enter a UPI id like name@bank" });
    }
  });

export type PaymentValues = z.infer<typeof paymentSchema>;
