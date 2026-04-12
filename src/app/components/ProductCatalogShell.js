"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import CategorySidebarClient from "./CategorySidebarClient";
import CatalogPaginationBar from "./CatalogPaginationBar";
import ProductCard from "./ProductCard";
import catalogStyles from "../products/products-catalog.module.css";

function CatalogSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-2xl border border-black/[0.06] bg-white/80 p-4"
        >
          <div className="mb-4 aspect-[4/3] rounded-xl bg-[#ede5df]" />
          <div className="mb-2 h-3 w-1/3 rounded bg-[#e8dfd8]" />
          <div className="mb-2 h-4 w-full rounded bg-[#e8dfd8]" />
          <div className="h-4 w-4/5 rounded bg-[#e8dfd8]" />
        </div>
      ))}
    </div>
  );
}

export default function ProductCatalogShell({ slug, categoryName }) {
  const router = useRouter();
  const sp = useSearchParams();
  const page = Math.max(1, parseInt(sp.get("page") || "1", 10) || 1);
  const qFromUrl = sp.get("q") || "";

  const [input, setInput] = useState(qFromUrl);
  const [categories, setCategories] = useState([]);
  const [payload, setPayload] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setInput(qFromUrl);
  }, [qFromUrl, slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, slug]);

  useEffect(() => {
    const t = setTimeout(() => {
      const trimmed = input.trim();
      const urlQ = (qFromUrl || "").trim();
      if (trimmed === urlQ) return;
      const p = new URLSearchParams();
      p.set("page", "1");
      if (trimmed) p.set("q", trimmed);
      router.replace(`/products/${slug}?${p.toString()}`, { scroll: false });
    }, 420);
    return () => clearTimeout(t);
  }, [input, slug, router, qFromUrl]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const qParam = qFromUrl ? `&q=${encodeURIComponent(qFromUrl)}` : "";
        const [cRes, pRes] = await Promise.all([
          fetch("/api/categories", { cache: "no-store" }),
          fetch(
            `/api/products?categorySlug=${encodeURIComponent(slug)}&page=${page}&limit=12${qParam}`,
            { cache: "no-store" },
          ),
        ]);

        if (!cRes.ok) throw new Error("Could not load categories");
        if (!pRes.ok) throw new Error("Could not load products");

        const [cJson, pJson] = await Promise.all([cRes.json(), pRes.json()]);
        if (!cancelled) {
          setCategories(cJson.data || []);
          setPayload(pJson);
        }
      } catch (e) {
        if (!cancelled) {
          setError(
            e.message ||
              "Catalog could not be loaded. Confirm DATABASE_URL on the server and run db:push + db:seed.",
          );
          setPayload(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [slug, page, qFromUrl]);

  const products = payload?.data ?? [];
  const pagination = payload?.pagination ?? {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-24 pt-28 sm:px-6 lg:flex-row lg:gap-10 lg:px-8 lg:pt-32">
      <CategorySidebarClient categories={categories} activeSlug={slug} />

      <div className="min-w-0 flex-1">
        <main className="pb-8">
          <div className={catalogStyles.breadcrumbBar}>
            <Link
              href="/"
              className="font-medium text-[#5b4942] hover:text-[#d03d2d]"
            >
              All products
            </Link>
            <span className="mx-1.5 text-[#d9cdc6]">/</span>
            <span>{categoryName}</span>
          </div>

          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className={catalogStyles.pageTitle}>{categoryName}</h1>
              <p className="max-w-2xl text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                Browse factory-direct SKUs in this category. Search is
                case-insensitive; each page shows 12 products. Use{" "}
                <span className="font-medium text-[#5b4942]">Chat now</span> to
                request a quote.
              </p>
            </div>
          </div>

          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block w-full sm:max-w-md">
              <span className="sr-only">Search products</span>
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9a8a84]">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
                  />
                </svg>
              </span>
              <input
                type="search"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search in this category…"
                className="w-full rounded-full border border-[#e5d7d0] bg-white/95 py-2.5 pl-10 pr-4 text-sm text-ink shadow-sm outline-none ring-[#d03d2d]/25 transition placeholder:text-[#b5a9a3] focus:border-[#d03d2d]/40 focus:ring-2"
                autoComplete="off"
              />
            </label>
            {!loading && !error ? (
              <p className="text-xs text-[var(--muted)]">
                {pagination.total}{" "}
                {pagination.total === 1 ? "result" : "results"}
                {qFromUrl ? ` for “${qFromUrl}”` : ""}
              </p>
            ) : null}
          </div>

          {error ? (
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/90 px-4 py-4 text-sm text-amber-950">
              <p className="font-medium">Catalog service</p>
              <p className="mt-1 text-amber-900/90">{error}</p>
              <p className="mt-2 text-xs text-amber-900/75">
                The catalog is served from this app&apos;s{" "}
                <code className="rounded bg-white/80 px-1.5 py-0.5">/api/*</code>{" "}
                routes using Prisma. Set{" "}
                <code className="rounded bg-white/80 px-1.5 py-0.5">
                  DATABASE_URL
                </code>{" "}
                on the host, then{" "}
                <code className="rounded bg-white/80 px-1.5 py-0.5">
                  npx prisma db push
                </code>{" "}
                and{" "}
                <code className="rounded bg-white/80 px-1.5 py-0.5">
                  npm run db:seed
                </code>
                .
              </p>
            </div>
          ) : null}

          {loading ? <CatalogSkeleton /> : null}

          {!loading && !error && products.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-[#e5d7d0] bg-white/70 px-5 py-14 text-center text-sm text-[var(--muted)]">
              No products found. Try another search or category.
            </p>
          ) : null}

          {!loading && !error && products.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} variant="catalog" />
              ))}
            </div>
          ) : null}

          {!loading && !error ? (
            <CatalogPaginationBar
              slug={slug}
              page={pagination.page}
              totalPages={pagination.totalPages}
              total={pagination.total}
              pageSize={pagination.limit}
              searchQuery={qFromUrl}
            />
          ) : null}
        </main>
      </div>
    </div>
  );
}
