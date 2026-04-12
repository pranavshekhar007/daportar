/**
 * Optional base URL for a **separate** Express catalog API (e.g. admin tools).
 *
 * The storefront uses same-origin Next.js routes (`/api/categories`, `/api/products`,
 * `/api/products/hot`) with Prisma — **no second server is required in production**.
 *
 * Set `NEXT_PUBLIC_API_URL` only if you intentionally host the Express app elsewhere.
 */
export function getPublicApiUrl() {
  const fromEnv =
    (typeof process !== "undefined" &&
      (process.env.NEXT_PUBLIC_API_URL || process.env.API_INTERNAL_URL)) ||
    "";
  const trimmed = String(fromEnv).replace(/\/$/, "");
  if (trimmed) return trimmed;
  if (typeof window !== "undefined") {
    return "";
  }
  return "";
}
