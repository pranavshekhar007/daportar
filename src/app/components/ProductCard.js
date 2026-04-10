"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import styles from "../styles/home.module.css";

export default function ProductCard({ product }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group h-full"
    >
      <div className="flex h-full flex-col rounded-[30px] border border-white/80 bg-white/90 p-4 shadow-soft backdrop-blur-xl transition duration-300 hover:shadow-float">
        <div className={`relative overflow-hidden rounded-[26px] ${styles.productMedia}`}>
          <span className="absolute right-4 top-4 z-20 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5b4942] shadow-soft">
            {product.badge}
          </span>

          <div className="relative h-[300px] overflow-hidden rounded-[24px] bg-[#f3e7e1]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-x-4 bottom-4">
              <button
                type="button"
                className="w-full translate-y-4 rounded-full bg-[#d03d2d] px-5 py-3 text-sm font-semibold text-white opacity-0 shadow-[0_16px_30px_rgba(208,61,45,0.22)] transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
              {product.category}
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink">
              {product.name}
            </h3>
          </div>

          <div className="mt-7 flex items-center justify-between">
            <div>
              <p className="text-sm text-[var(--muted)]">Starting at</p>
              <p className="text-xl font-semibold tracking-[-0.03em] text-[var(--accent-strong)]">
                {product.price}
              </p>
            </div>
            <div className="rounded-full border border-[#ecd8cf] bg-[#faf3ef] px-4 py-2 text-sm font-medium text-[#5b4942]">
              Low MOQ
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
