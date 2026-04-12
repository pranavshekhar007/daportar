"use client";

import { motion } from "framer-motion";
import fallbackProducts from "../data/products";
import ProductList from "./ProductList";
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

export default function ProductGrid({ products: productsProp }) {
  const products =
    productsProp?.length > 0 ? productsProp : fallbackProducts;

  return (
    <section
      id="hot-deals"
      className="px-4 pb-24 pt-10 sm:px-6 sm:pb-28 sm:pt-12 lg:px-8 lg:pb-32 lg:pt-14"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        variants={container}
        className="mx-auto max-w-7xl"
      >
        <motion.div
          variants={item}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl space-y-4">
            <p className={styles.eyebrow}>Hot deals</p>
            <h2 className={`${styles.sectionTitle} text-balance text-4xl sm:text-5xl`}>
              Mixed picks across every packaging category.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-[var(--muted)]">
            A rotating window from cups and bowls, kraft bags, fast-food
            packaging, and bagasse lines — request pricing with one tap using{" "}
            <span className="font-medium text-[#5b4942]">Chat now</span>.
          </p>
        </motion.div>

        <motion.div variants={item} className="mt-14">
          <ProductList products={products} />
        </motion.div>
      </motion.div>
    </section>
  );
}
