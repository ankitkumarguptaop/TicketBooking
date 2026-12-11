import type { Appearance } from "@stripe/stripe-js";

/** A theme token's resolved value, e.g. "#f5b93a". Empty on the server. */
function readToken(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || undefined;
}

/** Drops the properties whose token didn't resolve (Stripe's rules want strings). */
function definedOnly(rule: Record<string, string | undefined>): Record<string, string> {
  return Object.fromEntries(Object.entries(rule).filter((entry): entry is [string, string] => entry[1] !== undefined));
}

/**
 * Stripe draws the payment fields in its own iframe, which can't see our CSS,
 * so the theme tokens are read here and handed over as values. Only tokens
 * that resolve to plain hex are passed; Stripe's "night" theme fills the rest.
 */
export function buildStripeAppearance(): Appearance {
  return {
    theme: "night",
    variables: {
      colorPrimary: readToken("--palette-amber"),
      colorBackground: readToken("--palette-ink-800"),
      colorText: readToken("--palette-grey-50"),
      colorTextSecondary: readToken("--palette-grey-400"),
      colorTextPlaceholder: readToken("--palette-grey-400"),
      fontFamily: "Inter, system-ui, sans-serif",
      borderRadius: "8px",
    },
    rules: {
      ".AccordionItem": definedOnly({
        borderColor: readToken("--palette-ink-700"),
        backgroundColor: readToken("--palette-ink-900"),
      }),
      ".Input": definedOnly({ borderColor: readToken("--palette-ink-700") }),
    },
  };
}
