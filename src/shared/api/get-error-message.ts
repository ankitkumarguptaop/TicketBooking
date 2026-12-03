/**
 * Error body sent by the API, an RFC 9457 "problem details" document:
 * `{ type, title, status, detail, instance, type_constant, ... }`.
 * Validation failures also carry `invalid_params`.
 */
type ApiErrorBody = {
  type_constant?: string;
  detail?: string;
  invalid_params?: { name: string; message: string }[] | null;
};

const fallbackMessage = "Something went wrong. Please try again.";

function bodyOf(error: unknown): ApiErrorBody | undefined {
  if (typeof error !== "object" || error === null || !("data" in error)) return undefined;
  const data = error.data;
  return typeof data === "object" && data !== null ? (data as ApiErrorBody) : undefined;
}

/** Machine-readable code from the API, e.g. "EMAIL_ALREADY_REGISTERED". */
export function getErrorCode(error: unknown): string | undefined {
  return bodyOf(error)?.type_constant;
}

export function getErrorMessage(error: unknown): string {
  if (typeof error !== "object" || error === null || !("status" in error)) {
    return fallbackMessage;
  }

  if (error.status === "FETCH_ERROR") {
    return "Can't reach the server. Check your connection and try again.";
  }

  const body = bodyOf(error);
  // A validation failure's `detail` is just "Validation failed"; the first field message says more.
  return body?.invalid_params?.[0]?.message ?? body?.detail ?? fallbackMessage;
}
