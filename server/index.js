require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const express = require("express");
const cors = require("cors");

const categoriesRouter = require("./routes/categories");
const productsRouter = require("./routes/products");

// const app = express();
// const PORT = Number(process.env.API_PORT) || 4000;

const clientOrigins = (
  process.env.CORS_ORIGINS ||
  "http://localhost:3000,http://127.0.0.1:3000"
)
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: clientOrigins,
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "verdure-catalog-api" });
});

app.use("/api/categories", categoriesRouter);
app.use("/api/products", productsRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Catalog API listening on http://127.0.0.1:${PORT}`);
});
