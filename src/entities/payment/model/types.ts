export const paymentMethods = ["upi", "card", "netbanking", "wallet"] as const;

export type PaymentMethod = (typeof paymentMethods)[number];
