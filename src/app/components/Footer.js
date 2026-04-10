import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Categories", href: "#categories" },
  { label: "Contact", href: "#contact" },
];

const materials = [
  "FSC board programs",
  "Molded fiber packaging",
  "Bagasse serveware",
  "Premium branded finishing",
];

const highlights = [
  "Custom structures",
  "Eco-conscious materials",
  "Premium shelf presence",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-12 overflow-hidden border-t border-black/5 bg-[#1f1d1c] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at top left, rgba(208, 61, 45, 0.22), transparent 32%),
            radial-gradient(circle at bottom right, rgba(255, 250, 247, 0.1), transparent 28%),
            linear-gradient(135deg, #1f1d1c 0%, #2d2321 42%, #6c3029 100%)
          `,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.2) 1px, transparent 0)",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(180deg, white 0%, transparent 86%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent"
      />

      <div className="relative mx-auto flex max-w-7xl min-h-[24rem] flex-col justify-between gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-[1.2fr_0.72fr_0.82fr_0.95fr]">
          <div className="rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-[0_28px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:p-8 md:col-span-2 xl:col-span-1">
            <Link href="#home" className="group flex items-center gap-4">
              <span className="relative inline-flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/20 bg-white/90 shadow-[0_18px_44px_rgba(0,0,0,0.18)]">
                <span className="absolute inset-[3px] rounded-[1.25rem] bg-gradient-to-br from-[#fbf4ef] via-white to-[#edd7cf]" />
                <Image
                  src="/assets/Logo%20Mark-01.png"
                  alt="Verdure logo mark"
                  width={50}
                  height={50}
                  className="relative h-11 w-11 object-contain drop-shadow-[0_10px_24px_rgba(208,61,45,0.18)] transition duration-300 group-hover:scale-105"
                />
              </span>

              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-white/60">
                  Premium Packaging
                </p>
                <p className="mt-2 font-[var(--font-display)] text-3xl leading-none tracking-[-0.05em] text-white">
                  Verdure
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/72 sm:text-base">
              Sustainable packaging designed to feel elevated at every touchpoint,
              from first impression to final unboxing.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/14 bg-white/10 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/70"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="rounded-[1.75rem] border border-white/10 bg-black/10 p-6 backdrop-blur-xl sm:p-7"
          >
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/55">
              Explore
            </p>
            <div className="mt-5 flex flex-col gap-4">
              {navigation.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-white/80 transition duration-300 hover:translate-x-1 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="rounded-[1.75rem] border border-white/10 bg-black/10 p-6 backdrop-blur-xl sm:p-7">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/55">
              Material Focus
            </p>
            <div className="mt-5 space-y-4">
              {materials.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_0_6px_rgba(208,61,45,0.14)]" />
                  <p className="text-sm leading-6 text-white/72">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-6 shadow-[0_18px_46px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-7 md:col-span-2 xl:col-span-1">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/55">
              Start a Project
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/72">
              Share your packaging goals, quantities, and finish direction, and
              we&apos;ll help shape a premium custom program.
            </p>

            <a
              href="mailto:hello@verdurepack.com"
              className="mt-6 inline-flex text-lg font-semibold tracking-[-0.03em] text-white transition duration-300 hover:text-[#ffd6cf]"
            >
              hello@verdurepack.com
            </a>

            <Link
              href="#contact"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_18px_40px_rgba(0,0,0,0.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f8e7e1]"
            >
              Build Your Packaging
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/12 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl leading-6">
            © {year} Verdure Packaging. Premium sustainable packaging for modern
            brands that want a stronger shelf presence.
          </p>

          <div className="flex flex-wrap gap-3">
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/55"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
