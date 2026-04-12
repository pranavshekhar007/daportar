/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");
const { parseTestCatalogFile } = require("./parseTestCatalog");

const prisma = new PrismaClient();

const SLUG_ALIASES = {
  "cups-bowls-and-buckets": "cups-bowls-buckets",
};

const CATEGORY_META = {
  "cups-bowls-buckets": {
    image: "/assets/cupsBowlBucket.png",
    sortOrder: 0,
  },
  "food-kraft-bag": {
    image: "/assets/Takeaway.png",
    sortOrder: 1,
  },
  "fast-food-packaging": {
    image: "/assets/togoboxes.png",
    sortOrder: 2,
  },
  "bagasse-products": {
    image: "/assets/bagasse.png",
    sortOrder: 3,
  },
};

const IMAGE_POOLS = {
  "cups-bowls-buckets": [
    "/assets/cupsBowlBucket.png",
    "/assets/ecocup.png",
    "/assets/box.png",
  ],
  "food-kraft-bag": [
    "/assets/Takeaway.png",
    "/assets/box.png",
    "/assets/ecocup.png",
  ],
  "fast-food-packaging": [
    "/assets/togoboxes.png",
    "/assets/bagasse.png",
    "/assets/box.png",
  ],
  "bagasse-products": [
    "/assets/bagasse.png",
    "/assets/bagassePlate.png",
    "/assets/cupsBowlBucket.png",
  ],
};

function hashPick(str, pool) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return pool[h % pool.length];
}

function buildBadge(row) {
  const bits = [];
  if (row.certified) bits.push("Certified");
  if (row.minOrder) bits.push(`MOQ ${row.minOrder}`);
  else bits.push("Factory direct");
  return bits.join(" · ");
}

async function main() {
  const parsed = parseTestCatalogFile("test");

  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});

  for (let ci = 0; ci < parsed.length; ci += 1) {
    const block = parsed[ci];
    const slug = SLUG_ALIASES[block.slug] || block.slug;
    const meta = CATEGORY_META[slug] || {
      image: "/assets/box.png",
      sortOrder: ci,
    };

    const category = await prisma.category.create({
      data: {
        slug,
        name: block.name,
        image: meta.image,
        sourceUrl: block.sourceUrl || null,
        sortOrder: meta.sortOrder ?? ci,
      },
    });

    const pool = IMAGE_POOLS[slug] || IMAGE_POOLS["cups-bowls-buckets"];
    const dedupe = new Set();

    for (let pi = 0; pi < block.products.length; pi += 1) {
      const row = block.products[pi];
      const key = row.name.toLowerCase();
      if (dedupe.has(key)) continue;
      dedupe.add(key);

      await prisma.product.create({
        data: {
          categoryId: category.id,
          name: row.name,
          nameLower: row.name.toLowerCase(),
          image: hashPick(row.name, pool),
          price: row.price,
          badge: buildBadge(row),
          minOrder: row.minOrder,
          certified: Boolean(row.certified),
          soldNote: row.soldNote || null,
          videoUrl: null,
          externalUrl: null,
          sortOrder: pi,
        },
      });
    }
  }

  const counts = await prisma.product.groupBy({
    by: ["categoryId"],
    _count: { _all: true },
  });
  const total = counts.reduce((a, c) => a + c._count._all, 0);
  console.log(`Seeded ${parsed.length} categories and ${total} products from ./test`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
