/**
 * Alibaba minisite pages usually return bot-interstitial HTML to simple HTTP
 * clients. Run this to confirm from your machine:
 *   node scripts/fetch-alibaba-sample.mjs
 */
const url =
  "https://gdgalant.en.alibaba.com/productgrouplist-964195513/%E6%9D%AF%E5%AD%90_%E7%A2%97%E5%92%8C%E6%A1%B6.html";

const res = await fetch(url, {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    Accept: "text/html,application/xhtml+xml",
  },
});

const text = await res.text();
const looksBlocked =
  text.includes("punish-component") || text.length < 5000;

console.log("Status:", res.status);
console.log(
  looksBlocked
    ? "Response looks like a challenge / block page — use seed data or Playwright locally."
    : "Got a full HTML document (inspect manually for selectors).",
);
