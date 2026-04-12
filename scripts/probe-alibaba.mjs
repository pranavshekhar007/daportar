import { chromium } from "playwright";

const url =
  "https://gdgalant.en.alibaba.com/productgrouplist-964195513/%E6%9D%AF%E5%AD%90_%E7%A2%97%E5%92%8C%E6%A1%B6.html";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.goto(url, { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(5000);
const html = await page.content();
console.log(html.slice(0, 15000));
await browser.close();
