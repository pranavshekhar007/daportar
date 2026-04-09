import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold tracking-[-0.03em] text-ink">
            Verdure
          </p>
          <p className="mt-2 text-sm text-[#69786f]">
            Premium sustainable packaging for modern consumer brands.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm text-[#4a5c51]">
          <Link href="#home" className="transition hover:text-[#254a36]">
            Home
          </Link>
          <Link href="#products" className="transition hover:text-[#254a36]">
            Products
          </Link>
          <Link href="#categories" className="transition hover:text-[#254a36]">
            Categories
          </Link>
          <Link href="mailto:hello@verdurepack.com" className="transition hover:text-[#254a36]">
            Contact
          </Link>
        </div>

        <p className="text-sm text-[#748177]">
          © 2026 Verdure Packaging. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
