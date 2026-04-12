import Link from "next/link";
import { redirect } from "next/navigation";
import { getCategories } from "@/lib/catalog";
import styles from "../styles/home.module.css";

export const metadata = {
  title: "Products",
  description:
    "Browse cups, bowls, kraft bags, fast-food packaging, and bagasse products. Case-insensitive search and 12 products per page.",
};

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const categories = await getCategories().catch(() => []);

  if (categories.length > 0) {
    redirect(`/products/${categories[0].slug}?page=1`);
  }

  return (
    <main className="px-4 pb-24 pt-28 sm:px-6 sm:pb-28 sm:pt-32 lg:px-8 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <nav className="mb-10 text-sm text-[var(--muted)]">
          <Link href="/" className="font-medium text-[#5b4942] hover:text-[#d03d2d]">
            Home
          </Link>
          <span className="mx-2 text-[#d9cdc6]">/</span>
          <span className="text-ink">Products</span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <p className={styles.eyebrow}>Catalog</p>
          <h1 className={`${styles.sectionTitle} text-balance text-4xl sm:text-5xl`}>
            No categories yet
          </h1>
          <p className="text-base leading-7 text-[var(--muted)]">
            Seed the database to open the catalog with sidebar navigation and
            pagination.
          </p>
        </div>

        <p className="mt-14 rounded-3xl border border-dashed border-[#e5d7d0] bg-white/70 px-6 py-14 text-center text-[var(--muted)]">
          From the project root run{" "}
          <code className="rounded-md bg-[#f6e5df] px-2 py-0.5 text-sm text-ink">
            npm run db:seed
          </code>
          .
        </p>
      </div>
    </main>
  );
}
