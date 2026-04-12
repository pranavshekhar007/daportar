/**
 * Base URL for the Express catalog API (browser + server).
 */
export function getPublicApiUrl() {
  if (typeof window !== "undefined") {
    return (
      process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
      "http://127.0.0.1:4000"
    );
  }
  return (
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
    process.env.API_INTERNAL_URL?.replace(/\/$/, "") ||
    "http://127.0.0.1:4000"
  );
}
