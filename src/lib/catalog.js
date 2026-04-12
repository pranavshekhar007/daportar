import { prisma } from "@/lib/prisma";

export const CATALOG_PAGE_SIZE = 12;

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
  });
}

/** Lightweight row for metadata and layout (no products). */
export async function getCategorySummary(slug) {
  return prisma.category.findUnique({
    where: { slug },
  });
}

/** Full category with all products — avoid for large catalogs. */
export async function getCategoryBySlug(slug) {
  return prisma.category.findUnique({
    where: { slug },
    include: {
      products: { orderBy: { sortOrder: "asc" } },
    },
  });
}

/**
 * Paginated products for a category (sorted like the supplier listing).
 */
export async function getCategoryProductPage(
  slug,
  page = 1,
  pageSize = CATALOG_PAGE_SIZE,
) {
  const category = await prisma.category.findUnique({
    where: { slug },
  });

  if (!category) {
    return null;
  }

  const total = await prisma.product.count({
    where: { categoryId: category.id },
  });

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const skip = (safePage - 1) * pageSize;

  const products = await prisma.product.findMany({
    where: { categoryId: category.id },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    skip,
    take: pageSize,
    include: { category: true },
  });

  return {
    category,
    products: products.map(mapProductRow),
    total,
    totalPages,
    page: safePage,
    pageSize,
  };
}

export function mapProductRow(row) {
  return {
    id: row.id,
    name: row.name,
    image: row.image,
    price: row.price,
    badge: row.badge,
    category: row.category?.name ?? "",
    categorySlug: row.category?.slug ?? "",
    minOrder: row.minOrder ?? undefined,
    certified: Boolean(row.certified),
    soldNote: row.soldNote ?? undefined,
    videoUrl: row.videoUrl ?? undefined,
    externalUrl: row.externalUrl ?? undefined,
  };
}

/** Mixed-window picks across categories (same ordering as /api/products/hot). */
export async function getHotDealsFromDb(limit = 12) {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const byCat = await Promise.all(
    categories.map((c) =>
      prisma.product.findMany({
        where: { categoryId: c.id },
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
        include: { category: true },
      }),
    ),
  );

  const out = [];
  let round = 0;
  while (out.length < limit) {
    let added = false;
    for (let ci = 0; ci < byCat.length; ci += 1) {
      const row = byCat[ci][round];
      if (row) {
        out.push(mapProductRow(row));
        added = true;
      }
      if (out.length >= limit) break;
    }
    if (!added) break;
    round += 1;
    if (round > 2000) break;
  }

  return out.slice(0, limit);
}

export async function getFeaturedProducts(limit = 6) {
  const rows = await prisma.product.findMany({
    take: limit,
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: { category: true },
  });
  return rows.map(mapProductRow);
}

export async function getAllProductsForCategoryPages() {
  const rows = await prisma.product.findMany({
    orderBy: [{ categoryId: "asc" }, { sortOrder: "asc" }],
    include: { category: true },
  });
  return rows.map(mapProductRow);
}
