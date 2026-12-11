/** The one field we read from the browser Navigation API (not in TypeScript's DOM types yet). */
type NavigationHistory = {
  canGoBack: boolean;
};

/**
 * True when the previous history entry is a page of this site, so
 * `router.back()` stays in the app. False after opening a shared link,
 * after a redirect back from the bank or Stripe, or in a browser without
 * the Navigation API: callers then go to a fixed fallback page instead.
 */
export function canGoBackInApp(): boolean {
  if (typeof window === "undefined") return false;
  const { navigation } = window as Window & { navigation?: NavigationHistory };
  return navigation?.canGoBack ?? false;
}
