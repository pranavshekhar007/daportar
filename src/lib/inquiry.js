/**
 * Mailto link for product inquiries (replaces outbound supplier product URLs).
 */
export function productInquiryMailto(productName) {
  const email =
    (typeof process !== "undefined" &&
      process.env.NEXT_PUBLIC_INQUIRY_EMAIL) ||
    "hello@verdurepack.com";
  const subject = encodeURIComponent(`Quote: ${productName}`);
  return `mailto:${email}?subject=${subject}`;
}
