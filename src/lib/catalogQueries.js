import { prisma } from "@/lib/prisma";

export function serializeProduct(p) {
  return {
    id: p.id,
    name: p.name,
    image: p.image,
    price: p.price,
    badge: p.badge,
    category: p.category?.name ?? "",
    categorySlug: p.category?.slug ?? "",
    categoryId: p.categoryId,
    minOrder: p.minOrder ?? null,
    certified: Boolean(p.certified),
    soldNote: p.soldNote ?? null,
    videoUrl: p.videoUrl ?? null,
    externalUrl: p.externalUrl,
    sortOrder: p.sortOrder,
  };
}

export async function queryCategories() {
  return prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
  });
}

export async function queryProductsList({ categorySlug, page, limit, q }) {
  const pageNum = Math.max(1, parseInt(String(page), 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(String(limit), 10) || 12));

  const where = {};

  if (categorySlug) {
    const cat = await prisma.category.findUnique({
      where: { slug: String(categorySlug) },
    });
    if (!cat) {
      return {
        data: [],
        pagination: {
          page: 1,
          limit: limitNum,
          total: 0,
          totalPages: 0,
        },
      };
    }
    where.categoryId = cat.id;
  }

  const qTrim = q != null ? String(q).trim() : "";
  if (qTrim) {
    where.nameLower = { contains: qTrim.toLowerCase() };
  }

  const total = await prisma.product.count({ where });
  const totalPages = total === 0 ? 0 : Math.ceil(total / limitNum);
  const safePage =
    total === 0 ? 1 : Math.min(pageNum, Math.max(1, totalPages));
  const skip = (safePage - 1) * limitNum;

  const products = await prisma.product.findMany({
    where,
    skip,
    take: limitNum,
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: { category: true },
  });

  return {
    data: products.map(serializeProduct),
    pagination: {
      page: safePage,
      limit: limitNum,
      total,
      totalPages,
    },
  };
}

export async function queryHotDeals(limitRaw) {
  const limitNum = Math.min(
    48,
    Math.max(1, parseInt(String(limitRaw ?? "12"), 10) || 12),
  );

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
  while (out.length < limitNum) {
    let added = false;
    for (let ci = 0; ci < byCat.length; ci += 1) {
      const row = byCat[ci][round];
      if (row) {
        out.push(serializeProduct(row));
        added = true;
      }
      if (out.length >= limitNum) break;
    }
    if (!added) break;
    round += 1;
    if (round > 2000) break;
  }

  return { data: out.slice(0, limitNum) };
}

export async function queryProductById(id) {
  const OBJECT_ID_RE = /^[a-f\d]{24}$/i;
  if (!OBJECT_ID_RE.test(id)) {
    return { error: "Invalid product id", status: 400 };
  }
  const product = await prisma.product.findUnique({
    where: { id },
    include: { category: true },
  });
  if (!product) {
    return { error: "Product not found", status: 404 };
  }
  return { data: serializeProduct(product) };
}
