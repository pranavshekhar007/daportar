/**
 * Parses the plain-text `test` export from the supplier listing into structured rows.
 * One block per category; first `link:` in each section becomes sourceUrl.
 */

const fs = require("fs");
const path = require("path");

function slugifyName(name) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function isPriceLine(line) {
  const t = line.trim();
  return /^\$[\d.,]+(\s*-\s*\$?[\d.,]+)?$/.test(t) || /^\$From\s/i.test(t);
}

function shouldSkipLine(line) {
  const t = line.trim();
  if (!t) return true;
  if (t === "certified") return true;
  if (t === "Chat now") return true;
  if (t === "Add to cart") return true;
  if (t === "Paper Bowl") return true;
  if (/^All products/i.test(t)) return true;
  if (/^(\d+)(st|nd|rd|th) page:\s*$/i.test(t)) return true;
  if (/^page\s+\d+:\s*$/i.test(t)) return true;
  if (/^link:\s*"/i.test(t)) return true;
  return false;
}

function parseTestCatalogContent(content) {
  const lines = content.split(/\r?\n/);
  const categories = [];
  let current = null;
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();
    const catHdr = line.match(/^(\d+)(st|nd|rd|th)\s+category:\s*$/i);

    if (catHdr) {
      i += 1;
      while (i < lines.length && !lines[i].trim()) i += 1;
      const nameLine = (lines[i] || "").trim();
      i += 1;
      if (!nameLine || /^All products/i.test(nameLine)) {
        current = null;
        continue;
      }
      current = {
        name: nameLine,
        slug: slugifyName(nameLine),
        sourceUrl: null,
        products: [],
      };
      categories.push(current);
      continue;
    }

    if (!current) {
      i += 1;
      continue;
    }

    if (/^link:\s*"/i.test(line)) {
      const m = line.match(/^link:\s*"(.+)"\s*$/i);
      if (m && !current.sourceUrl) {
        current.sourceUrl = m[1];
      }
      i += 1;
      continue;
    }

    if (shouldSkipLine(line)) {
      i += 1;
      continue;
    }

    if (isPriceLine(line)) {
      i += 1;
      continue;
    }

    if (/^Min\. Order:/i.test(line)) {
      i += 1;
      continue;
    }

    const prev = (lines[i - 1] || "").trim();
    const certified = prev === "certified";

    const nameParts = [line];
    i += 1;

    while (i < lines.length) {
      const L = (lines[i] || "").trim();
      const nextCat = L.match(/^(\d+)(st|nd|rd|th)\s+category:\s*$/i);
      if (nextCat) {
        break;
      }

      if (isPriceLine(L)) {
        const price = L;
        i += 1;
        let minOrder = null;
        let soldNote = null;
        while (i < lines.length) {
          const L2 = (lines[i] || "").trim();
          if (!L2) {
            i += 1;
            continue;
          }
          if (/^Min\. Order:/i.test(L2)) {
            minOrder = L2.replace(/^Min\. Order:\s*/i, "").trim();
            i += 1;
            continue;
          }
          if (/\bsold\b/i.test(L2) || /recent viewed/i.test(L2)) {
            soldNote = L2;
            i += 1;
            continue;
          }
          if (L2 === "Add to cart") {
            i += 1;
            continue;
          }
          if (L2 === "Chat now") {
            i += 1;
            break;
          }
          const nextCat2 = L2.match(/^(\d+)(st|nd|rd|th)\s+category:\s*$/i);
          if (nextCat2) break;
          if (L2 === "certified") break;
          if (isPriceLine(L2)) break;
          break;
        }
        while (i < lines.length && (lines[i] || "").trim() === "Chat now") {
          i += 1;
        }

        current.products.push({
          name: nameParts.join(" ").replace(/\s+/g, " ").trim(),
          price,
          minOrder,
          certified,
          soldNote,
        });
        break;
      }

      if (!L) {
        i += 1;
        continue;
      }
      if (L.match(/^(\d+)(st|nd|rd|th)\s+category:\s*$/i)) {
        break;
      }
      if (L === "certified") {
        break;
      }
      if (/^link:\s*"/i.test(L)) {
        break;
      }
      if (shouldSkipLine(L) && L !== "Paper Bowl") {
        i += 1;
        continue;
      }
      if (/^(\d+)(st|nd|rd|th) page:\s*$/i.test(L) || /^page\s+\d+:\s*$/i.test(L)) {
        i += 1;
        continue;
      }

      nameParts.push(L);
      i += 1;
    }
  }

  const seen = new Set();
  return categories.filter((c) => {
    if (!c.slug || seen.has(c.slug)) return false;
    seen.add(c.slug);
    return c.products.length > 0;
  });
}

function parseTestCatalogFile(filePath) {
  const resolved = path.isAbsolute(filePath)
    ? filePath
    : path.join(__dirname, "..", filePath);
  const content = fs.readFileSync(resolved, "utf8");
  return parseTestCatalogContent(content);
}

module.exports = {
  parseTestCatalogContent,
  parseTestCatalogFile,
  slugifyName,
};
