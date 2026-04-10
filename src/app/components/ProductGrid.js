"use client";

import { motion } from "framer-motion";
import products from "../data/products";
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

export default function ProductGrid() {
  return (
    <section
      id="products"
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
            <p className={styles.eyebrow}>Featured Collection</p>
            <h2 className={`${styles.sectionTitle} text-balance text-4xl sm:text-5xl`}>
              Best-selling packaging essentials with elevated finishing.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-[var(--muted)]">
            Each card is designed to feel closer to a premium product launch
            than a commodity catalog, with subtle motion, focused copy, and
            plenty of breathing room.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
