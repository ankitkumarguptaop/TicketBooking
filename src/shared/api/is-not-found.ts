/** True for an RTK Query error that is an HTTP 404 (or 400 for a malformed id). */
export function isNotFoundError(error: unknown): boolean {
  if (typeof error !== "object" || error === null || !("status" in error)) return false;
  return error.status === 404 || error.status === 400;
}
