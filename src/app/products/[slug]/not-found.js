import Link from "next/link";

export default function CategoryNotFound() {
  return (
    <main className="px-4 py-28 text-center sm:py-36">
      <h1 className="text-2xl font-semibold tracking-[-0.04em] text-ink">
        Category not found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-[var(--muted)]">
        That catalog path does not exist. Pick a category from the main products
        page.
      </p>
      <Link
        href="/products"
        className="mt-8 inline-flex rounded-full bg-[#d03d2d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#b03629]"
      >
        All products
      </Link>
    </main>
  );
}
