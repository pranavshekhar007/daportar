"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import fallbackCategories from "../data/categories";
import styles from "../styles/home.module.css";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function CategorySection({ categories: categoriesProp }) {
  const categories =
    categoriesProp?.length > 0
      ? categoriesProp.map((c, i) => ({
          key: c.slug,
          slug: c.slug,
          name: c.name,
          image: c.image,
          priority: i < 2,
        }))
      : fallbackCategories.map((c, i) => ({
          key: c.slug,
          slug: c.slug,
          name: c.name,
          image: c.image,
          priority: i < 2,
        }));

  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    const container = scrollRef.current;

    if (!container) {
      return;
    }

    const amount = Math.max(container.clientWidth * 0.82, 280);
    container.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="categories"
      className="px-4 pb-10 pt-24 sm:px-6 sm:pb-12 sm:pt-28 lg:px-8 lg:pb-14 lg:pt-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
        className="mx-auto max-w-7xl"
      >
        <motion.div
          variants={item}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl space-y-4">
            <p className={styles.eyebrow}>Packaging Categories</p>
            <h2 className={`${styles.sectionTitle} text-balance text-4xl sm:text-5xl`}>
              Explore formats made for fast-moving, design-led brands.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-[var(--muted)]">
            From beverage programs to takeaway-ready kits, each category is
            curated to help your team pick the right material story, structure,
            and customer experience in one place.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          className="mt-14"
        >
          <div className={styles.categoryRailHeader}>
            <p className={styles.categoryRailHint}>
              Smooth scroll through every category
            </p>

            <div className={styles.categoryNav}>
              <button
                type="button"
                onClick={() => handleScroll("prev")}
                className={styles.categoryNavButton}
                aria-label="Scroll categories left"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
                  <path
                    d="M14.75 5.75 8.5 12l6.25 6.25"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleScroll("next")}
                className={styles.categoryNavButton}
                aria-label="Scroll categories right"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
                  <path
                    d="M9.25 5.75 15.5 12l-6.25 6.25"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className={styles.categoryViewport}>
            <div ref={scrollRef} className={styles.categoryScroller}>
              {categories.map((category) => (
                <motion.article
                  key={category.key}
                  variants={item}
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ duration: 0.35 }}
                  className={`group ${styles.categoryCard} ${styles.categorySlide}`}
                >
                  <Link
                    href={`/products/${category.slug}?page=1`}
                    className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf3ef] rounded-[28px]"
                  >
                    <div className={styles.categoryFrame}>
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        sizes="(max-width: 768px) 84vw, (max-width: 1280px) 42vw, 28rem"
                        loading={category.priority ? "eager" : "lazy"}
                        fetchPriority={category.priority ? "high" : "auto"}
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />
                      <div className={styles.categoryOverlay} />

                      <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                        <div className={styles.categoryCaption}>
                          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-white/75">
                            Category
                          </p>
                          <h3 className="text-2xl font-semibold tracking-[-0.04em] text-white">
                            {category.name}
                          </h3>
                          <p className="mt-3 text-xs font-medium text-white/75">
                            View products →
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
