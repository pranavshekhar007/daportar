const express = require("express");
const { prisma } = require("../lib/prisma");

const router = express.Router();

router.get("/", async (_req, res) => {
  try {
    const data = await prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
    });
    res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to list categories" });
  }
});

module.exports = router;
