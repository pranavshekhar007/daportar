const express = require("express");
const { prisma } = require("../lib/prisma");

const router = express.Router();

const OBJECT_ID_RE = /^[a-f\d]{24}$/i;

function serializeProduct(p) {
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

/** GET /api/products/hot — mixed picks across categories (round-robin) */
router.get("/hot", async (req, res) => {
  try {
    const limitNum = Math.min(
      48,
      Math.max(1, parseInt(String(req.query.limit || "12"), 10) || 12),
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

    res.json({ data: out.slice(0, limitNum) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load hot deals" });
  }
});

/** GET /api/products — list with pagination, optional categorySlug, search q */
router.get("/", async (req, res) => {
  try {
    const {
      categorySlug,
      page = "1",
      limit = "12",
      q,
    } = req.query;

    const pageNum = Math.max(1, parseInt(String(page), 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(String(limit), 10) || 12));

    const where = {};

    if (categorySlug) {
      const cat = await prisma.category.findUnique({
        where: { slug: String(categorySlug) },
      });
      if (!cat) {
        return res.json({
          data: [],
          pagination: {
            page: 1,
            limit: limitNum,
            total: 0,
            totalPages: 0,
          },
        });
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

    res.json({
      data: products.map(serializeProduct),
      pagination: {
        page: safePage,
        limit: limitNum,
        total,
        totalPages,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to list products" });
  }
});

/** GET /api/products/:id */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!OBJECT_ID_RE.test(id)) {
      return res.status(400).json({ error: "Invalid product id" });
    }
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json({ data: serializeProduct(product) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

/** POST /api/products */
router.post("/", async (req, res) => {
  try {
    const {
      categoryId,
      name,
      image,
      price,
      badge,
      minOrder,
      certified,
      soldNote,
      videoUrl,
      externalUrl,
      sortOrder = 0,
    } = req.body ?? {};

    if (!categoryId || !name || !image) {
      return res
        .status(400)
        .json({ error: "categoryId, name, and image are required" });
    }

    const nameStr = String(name);
    const product = await prisma.product.create({
      data: {
        categoryId: String(categoryId),
        name: nameStr,
        nameLower: nameStr.toLowerCase(),
        image: String(image),
        price: price != null ? String(price) : "Contact for quote",
        badge: badge != null ? String(badge) : "Verified",
        minOrder: minOrder != null ? String(minOrder) : null,
        certified: Boolean(certified),
        soldNote: soldNote != null ? String(soldNote) : null,
        videoUrl:
          videoUrl === null || videoUrl === ""
            ? null
            : String(videoUrl),
        externalUrl:
          externalUrl === null || externalUrl === ""
            ? null
            : String(externalUrl),
        sortOrder: Number(sortOrder) || 0,
      },
      include: { category: true },
    });

    res.status(201).json({ data: serializeProduct(product) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create product" });
  }
});

/** PUT /api/products/:id */
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!OBJECT_ID_RE.test(id)) {
      return res.status(400).json({ error: "Invalid product id" });
    }

    const body = req.body ?? {};
    const data = {};

    if (body.categoryId != null) data.categoryId = String(body.categoryId);
    if (body.name != null) {
      data.name = String(body.name);
      data.nameLower = data.name.toLowerCase();
    }
    if (body.image != null) data.image = String(body.image);
    if (body.price != null) data.price = String(body.price);
    if (body.badge != null) data.badge = String(body.badge);
    if (body.minOrder !== undefined) {
      data.minOrder =
        body.minOrder === null || body.minOrder === ""
          ? null
          : String(body.minOrder);
    }
    if (body.certified !== undefined) data.certified = Boolean(body.certified);
    if (body.soldNote !== undefined) {
      data.soldNote =
        body.soldNote === null || body.soldNote === ""
          ? null
          : String(body.soldNote);
    }
    if (body.videoUrl !== undefined) {
      data.videoUrl =
        body.videoUrl === null || body.videoUrl === ""
          ? null
          : String(body.videoUrl);
    }
    if (body.externalUrl !== undefined) {
      data.externalUrl =
        body.externalUrl === null || body.externalUrl === ""
          ? null
          : String(body.externalUrl);
    }
    if (body.sortOrder != null) data.sortOrder = Number(body.sortOrder) || 0;

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ error: "No fields to update" });
    }

    const product = await prisma.product.update({
      where: { id },
      data,
      include: { category: true },
    });

    res.json({ data: serializeProduct(product) });
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Product not found" });
    }
    console.error(err);
    res.status(500).json({ error: "Failed to update product" });
  }
});

/** DELETE /api/products/:id */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!OBJECT_ID_RE.test(id)) {
      return res.status(400).json({ error: "Invalid product id" });
    }
    await prisma.product.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Product not found" });
    }
    console.error(err);
    res.status(500).json({ error: "Failed to delete product" });
  }
});

module.exports = router;
