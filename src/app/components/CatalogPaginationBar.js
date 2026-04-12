"use client";

import Link from "next/link";
import catalogStyles from "../products/products-catalog.module.css";

export default function CatalogPaginationBar({
  slug,
  page,
  totalPages,
  total,
  pageSize,
  searchQuery,
}) {
  const q = searchQuery?.trim() || "";

  function qsFor(p) {
    const params = new URLSearchParams();
    params.set("page", String(p));
    if (q) params.set("q", q);
    const s = params.toString();
    return s ? `?${s}` : "";
  }

  if (totalPages <= 1) {
    return (
      <p className={catalogStyles.pageMeta}>
        {total === 0
          ? "No products match your filters"
          : `Showing ${total} ${total === 1 ? "product" : "products"}`}
      </p>
    );
  }

  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <nav className={catalogStyles.pagination} aria-label="Pagination">
      <p className={catalogStyles.pageMeta}>
        Showing {from}–{to} of {total}
      </p>
      {page > 1 ? (
        <Link
          href={`/products/${slug}${qsFor(page - 1)}`}
          className={catalogStyles.pageBtn}
          scroll={false}
        >
          Previous
        </Link>
      ) : (
        <span className={`${catalogStyles.pageBtn} ${catalogStyles.pageBtnDisabled}`}>
          Previous
        </span>
      )}
      {pages.map((n) => (
        <Link
          key={n}
          href={`/products/${slug}${qsFor(n)}`}
          className={`${catalogStyles.pageBtn} ${n === page ? catalogStyles.pageBtnActive : ""}`}
          scroll={false}
        >
          {n}
        </Link>
      ))}
      {page < totalPages ? (
        <Link
          href={`/products/${slug}${qsFor(page + 1)}`}
          className={catalogStyles.pageBtn}
          scroll={false}
        >
          Next
        </Link>
      ) : (
        <span className={`${catalogStyles.pageBtn} ${catalogStyles.pageBtnDisabled}`}>
          Next
        </span>
      )}
    </nav>
  );
}
