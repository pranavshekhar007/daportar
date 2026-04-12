"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { productInquiryMailto } from "@/lib/inquiry";
import styles from "../styles/home.module.css";

function isDirectVideoUrl(url) {
  if (!url) return false;
  return /\.(mp4|webm|ogg)(\?|$)/i.test(url) || url.startsWith("blob:");
}

function isYoutubeUrl(url) {
  if (!url) return false;
  return /youtube\.com|youtu\.be/i.test(url);
}

function youtubeEmbedUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace(/^\//, "");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    const v = u.searchParams.get("v");
    return v ? `https://www.youtube.com/embed/${v}` : null;
  } catch {
    return null;
  }
}

function ProductMedia({ product, catalog }) {
  const [hover, setHover] = useState(false);
  const videoRef = useRef(null);
  const { image, name, videoUrl } = product;
  const imgAlt = name || "Product";

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !isDirectVideoUrl(videoUrl)) return;
    if (hover) {
      el.play().catch(() => {});
    } else {
      el.pause();
      el.currentTime = 0;
    }
  }, [hover, videoUrl]);

  const scaleClass = catalog
    ? "object-cover transition duration-500 ease-out group-hover:scale-[1.06]"
    : "object-cover transition duration-700 ease-out group-hover:scale-[1.08]";

  if (videoUrl && isYoutubeUrl(videoUrl)) {
    const embed = youtubeEmbedUrl(videoUrl);
    if (embed) {
      return (
        <div
          className="relative h-full w-full bg-black"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <Image
            src={image}
            alt={imgAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className={`${scaleClass} ${hover ? "opacity-0" : "opacity-100"} z-[1]`}
          />
          <iframe
            title={name}
            src={`${embed}?autoplay=${hover ? 1 : 0}&mute=1&playsinline=1&controls=1`}
            className={`absolute inset-0 z-[2] h-full w-full border-0 transition-opacity duration-300 ${hover ? "opacity-100" : "pointer-events-none opacity-0"}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        </div>
      );
    }
  }

  if (videoUrl && isDirectVideoUrl(videoUrl)) {
    return (
      <div
        className="relative h-full w-full bg-[#1a1817]"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <video
          ref={videoRef}
          src={videoUrl}
          className={`absolute inset-0 z-[2] h-full w-full object-cover transition-opacity duration-300 ${hover ? "opacity-100" : "opacity-0"}`}
          muted
          loop
          playsInline
          preload="metadata"
        />
        <Image
          src={image}
          alt={imgAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className={`${scaleClass} z-[1] ${hover ? "opacity-0" : "opacity-100"}`}
        />
      </div>
    );
  }

  return (
    <Image
      src={image}
      alt={imgAlt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
      className={scaleClass}
    />
  );
}

export default function ProductCard({ product, variant = "default" }) {
  const isCatalog = variant === "catalog";
  const chatHref = productInquiryMailto(product.name);

  const btnCatalog =
    "inline-flex w-full items-center justify-center rounded-full bg-[#d03d2d] px-3 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(208,61,45,0.25)] transition hover:bg-[#b83228] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d03d2d]";

  const btnHome =
    "flex w-full items-center justify-center rounded-full bg-[#d03d2d] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(208,61,45,0.22)] transition hover:bg-[#b83228] md:translate-y-2 md:opacity-0 md:shadow-none md:group-hover:translate-y-0 md:group-hover:opacity-100";

  if (isCatalog) {
    return (
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.22 }}
        className="group flex h-full flex-col"
      >
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#e8ded7] bg-white shadow-[0_1px_0_rgba(33,31,30,0.04),0_14px_36px_rgba(33,31,30,0.07)] transition duration-300 hover:border-[#dccfc6] hover:shadow-[0_18px_44px_rgba(33,31,30,0.1)]">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#f4ece6]">
            <span className="absolute left-3 top-3 z-20 line-clamp-2 max-w-[min(100%-1.5rem,14rem)] rounded-md border border-sky-200/90 bg-sky-50/95 px-2 py-1 text-[9px] font-semibold uppercase leading-tight tracking-[0.1em] text-sky-950">
              {product.badge}
            </span>
            {product.videoUrl ? (
              <span className="absolute right-3 top-3 z-20 rounded-md bg-black/55 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                Video
              </span>
            ) : null}
            <ProductMedia product={product} catalog />
          </div>

          <div className="flex flex-1 flex-col gap-3 p-4 pt-3">
            <div className="min-h-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9a8a84]">
                {product.category || "Catalog"}
              </p>
              <h3
                className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-[0.8125rem] font-semibold leading-snug tracking-[-0.015em] text-[#2c2826] sm:text-sm"
                title={product.name}
              >
                {product.name}
              </h3>
            </div>

            <div className="mt-auto flex flex-col gap-2.5 border-t border-[#f0e8e2] pt-3">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#9a8a84]">
                    From
                  </p>
                  <p className="text-sm font-semibold tabular-nums tracking-tight text-[#b03629]">
                    {product.price}
                  </p>
                </div>
                {product.minOrder ? (
                  <span className="max-w-[55%] rounded-lg bg-[#faf6f3] px-2 py-1 text-right text-[10px] font-medium leading-snug text-[#5b4f4a]">
                    Min. order: {product.minOrder}
                  </span>
                ) : null}
              </div>
              {product.soldNote ? (
                <p className="text-[11px] font-medium text-[#7a6e69]">
                  {product.soldNote}
                </p>
              ) : null}
              <a href={chatHref} className={btnCatalog}>
                Chat now
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group h-full"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-white/80 bg-white/95 shadow-soft backdrop-blur-xl transition duration-300 hover:shadow-float">
        <div className={`relative overflow-hidden rounded-[24px] ${styles.productMedia}`}>
          <span className="absolute right-4 top-4 z-20 max-w-[10rem] rounded-full border border-white/60 bg-white/90 px-3 py-1 text-center text-[10px] font-semibold uppercase leading-tight tracking-[0.18em] text-[#5b4942] shadow-soft">
            {product.badge}
          </span>

          <div className="relative h-[min(300px,58vw)] min-h-[220px] overflow-hidden rounded-[22px] bg-[#f3e7e1] sm:h-[280px]">
            {product.videoUrl ? (
              <span className="absolute left-4 top-4 z-20 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                Video
              </span>
            ) : null}
            <ProductMedia product={product} catalog={false} />
          </div>

          <div className="hidden md:absolute md:inset-x-4 md:bottom-4 md:block md:px-0 md:pb-0 md:pt-0">
            <a href={chatHref} className={`${btnHome} w-full`}>
              Chat now
            </a>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
              {product.category || "Featured"}
            </p>
            <h3
              className="mt-2 line-clamp-2 text-xl font-semibold leading-snug tracking-[-0.03em] text-ink sm:text-2xl"
              title={product.name}
            >
              {product.name}
            </h3>
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-[#f0e8e2] pt-5">
            <div>
              <p className="text-sm text-[var(--muted)]">From</p>
              <p className="text-xl font-semibold tracking-[-0.03em] text-[var(--accent-strong)]">
                {product.price}
              </p>
            </div>
            {product.minOrder ? (
              <div className="rounded-full border border-[#ecd8cf] bg-[#faf3ef] px-3 py-1.5 text-right text-xs font-medium text-[#5b4942]">
                MOQ {product.minOrder}
              </div>
            ) : (
              <div className="rounded-full border border-[#ecd8cf] bg-[#faf3ef] px-4 py-2 text-sm font-medium text-[#5b4942]">
                Low MOQ
              </div>
            )}
          </div>

          <div className="mt-4 md:hidden">
            <a href={chatHref} className={`${btnHome} opacity-100`}>
              Chat now
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
