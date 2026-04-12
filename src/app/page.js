import dynamic from "next/dynamic";
import Link from "next/link";
import { getCategories, getHotDealsFromDb } from "@/lib/catalog";
import { getPublicApiUrl } from "@/lib/publicApi";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import styles from "./styles/home.module.css";

async function fetchHotDealsFromApi() {
  const base = getPublicApiUrl();
  const res = await fetch(`${base}/api/products/hot?limit=12`, {
    next: { revalidate: 120 },
  });
  if (!res.ok) return null;
  const json = await res.json();
  return Array.isArray(json.data) ? json.data : null;
}

const CategorySection = dynamic(() => import("./components/CategorySection"));
const ProductGrid = dynamic(() => import("./components/ProductGrid"));
const Footer = dynamic(() => import("./components/Footer"));

export const revalidate = 300;

export default async function HomePage() {
  let categories = [];
  let featured = [];
  try {
    categories = await getCategories();
    const fromApi = await fetchHotDealsFromApi();
    if (fromApi?.length) {
      featured = fromApi;
    } else {
      featured = await getHotDealsFromDb(12);
    }
  } catch {
    /* MongoDB / API unavailable — client components fall back to static JSON */
  }

  return (
    <main className={styles.pageShell}>
      <Navbar />
      <Hero />
      <CategorySection categories={categories} />
      <ProductGrid products={featured} />

      <section
        id="contact"
        className="px-4 pb-24 sm:px-6 sm:pb-28 lg:px-8 lg:pb-32"
      >
        <div className={`mx-auto max-w-7xl ${styles.ctaPanel}`}>
          <div className="relative z-[1] flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-5">
              <p className={styles.eyebrow}>Custom Programs</p>
              <h2 className={`${styles.sectionTitle} text-balance text-4xl sm:text-5xl`}>
                Build Your Custom Packaging Today
              </h2>
              <p className="max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Launch packaging that feels as premium as your product. From
                structural design to branded finishing, Verdure helps modern
                teams move from concept to shelf-ready packaging with clarity
                and speed.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/products"
                className="rounded-full bg-white px-7 py-4 text-center text-sm font-semibold text-ink shadow-[0_20px_40px_rgba(33,31,30,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f8ede7]"
              >
                Explore Products
              </Link>
              <Link
                href="mailto:hello@verdurepack.com"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-4 text-center text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
