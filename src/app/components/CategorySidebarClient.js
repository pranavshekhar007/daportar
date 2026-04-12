"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import catalogStyles from "../products/products-catalog.module.css";

export default function CategorySidebarClient({ categories, activeSlug }) {
  const sp = useSearchParams();
  const q = sp.get("q")?.trim() || "";

  function hrefForSlug(slug) {
    const p = new URLSearchParams();
    p.set("page", "1");
    if (q) p.set("q", q);
    const qs = p.toString();
    return `/products/${slug}${qs ? `?${qs}` : ""}`;
  }

  const sorted = [...categories].sort(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
  );

  return (
    <aside className={catalogStyles.sidebar}>
      <div className={catalogStyles.sidebarInner}>
        <p className={catalogStyles.sidebarKicker}>Discover</p>
        <Link href="/#hot-deals" className={catalogStyles.sidebarPromo}>
          Hot deals
        </Link>
        <p className={catalogStyles.sidebarPromoHint}>
          A mixed window from all categories
        </p>
        <div className={catalogStyles.sidebarDivider} />
        <p className={catalogStyles.sidebarTitle}>Shop by category</p>
        <nav aria-label="Product categories">
          {sorted.map((c) => {
            const active = c.slug === activeSlug;
            return (
              <Link
                key={c.slug}
                href={hrefForSlug(c.slug)}
                scroll={false}
                className={`${catalogStyles.navLink} ${active ? catalogStyles.navLinkActive : ""}`}
              >
                <span className={catalogStyles.navLinkLabel}>{c.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
