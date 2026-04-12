"use client";

import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import styles from "../styles/home.module.css";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ProductList({ products }) {
  if (!products?.length) {
    return (
      <p className="rounded-3xl border border-dashed border-[#e5d7d0] bg-white/60 px-6 py-16 text-center text-[var(--muted)]">
        No products in this category yet. Run{" "}
        <code className="rounded-md bg-[#f6e5df] px-2 py-0.5 text-sm text-ink">
          npm run db:seed
        </code>{" "}
        to load the catalog.
      </p>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={container}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {products.map((product) => (
        <motion.div key={product.id} variants={item}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
}
