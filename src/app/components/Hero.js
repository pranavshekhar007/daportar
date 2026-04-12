// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { animate, motion, useInView } from "framer-motion";
// import styles from "../styles/home.module.css";

// const container = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.12,
//       delayChildren: 0.12,
//     },
//   },
// };

// const item = {
//   hidden: { opacity: 0, y: 28, scale: 0.98 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     scale: 1,
//     transition: {
//       duration: 0.72,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// const heroStats = [
//   { label: "Brands launched", value: 500, suffix: "+", duration: 1.8 },
//   { label: "Average lead time", value: 14, suffix: " days", duration: 1.45 },
//   { label: "Recyclable options", value: 100, suffix: "%", duration: 1.6 },
// ];

// function AnimatedStat({ label, value, suffix, duration }) {
//   const statRef = useRef(null);
//   const isInView = useInView(statRef, { once: true, amount: 0.65 });
//   const [displayValue, setDisplayValue] = useState(0);

//   useEffect(() => {
//     if (!isInView) {
//       return;
//     }

//     const controls = animate(0, value, {
//       duration,
//       ease: [0.22, 1, 0.36, 1],
//       onUpdate(latest) {
//         setDisplayValue(Math.round(latest));
//       },
//     });

//     return () => controls.stop();
//   }, [duration, isInView, value]);

//   return (
//     <div
//       ref={statRef}
//       className="rounded-[24px] border border-white/70 bg-white/70 p-5 shadow-soft backdrop-blur-xl"
//     >
//       <p className="text-2xl font-semibold tracking-[-0.04em] text-ink sm:text-[1.75rem]">
//         {displayValue.toLocaleString()}
//         {suffix}
//       </p>
//       <p className="mt-2 text-sm text-[var(--muted)]">{label}</p>
//     </div>
//   );
// }

// export default function Hero() {
//   const videoRef = useRef(null);
//   const [isMuted, setIsMuted] = useState(true);

//   const handleSoundToggle = async () => {
//     const video = videoRef.current;

//     if (!video) {
//       return;
//     }

//     const nextMuted = !isMuted;
//     video.muted = nextMuted;
//     setIsMuted(nextMuted);

//     if (!nextMuted) {
//       try {
//         await video.play();
//       } catch {
//         video.muted = true;
//         setIsMuted(true);
//       }
//     }
//   };

//   return (
//     <section
//       id="home"
//       className="px-4 pt-32 sm:px-6 sm:pt-36 lg:px-8 lg:pt-40"
//     >
//       <motion.div
//         variants={container}
//         initial="hidden"
//         animate="visible"
//         className={`mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.04fr_0.96fr] ${styles.heroGrid}`}
//       >
//         <div className="space-y-8">
//           <motion.div
//             variants={item}
//             className={`inline-flex items-center gap-3 ${styles.heroBadge}`}
//           >
//             <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
//             Sustainable by design
//           </motion.div>

//           <motion.div variants={item} className="space-y-6">
//             <p className={styles.eyebrow}>Packaging for Growth Teams</p>
//             <h1 className="max-w-3xl text-balance font-[var(--font-display)] text-5xl leading-[0.95] tracking-[-0.05em] text-ink sm:text-6xl lg:text-[5.3rem]">
//               Custom Sustainable Packaging for{" "}
//               <span className="text-[var(--accent-strong)]">Modern Brands</span>
//             </h1>
//             <p className="max-w-2xl text-balance text-base leading-8 text-[var(--muted)] sm:text-lg">
//               Create packaging systems that feel polished, eco-conscious, and
//               unmistakably premium. Verdure blends structure, finish, and brand
//               storytelling into packaging customers want to keep on the table.
//             </p>
//           </motion.div>

//           <motion.div
//             variants={item}
//             className="flex flex-col gap-4 sm:flex-row"
//           >
//             <Link
//               href="/products"
//               className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-7 py-4 text-sm font-semibold text-white shadow-[0_24px_44px_rgba(208,61,45,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-strong)]"
//             >
//               Explore Products
//             </Link>
//             <Link
//               href="/#contact"
//               className="inline-flex items-center justify-center rounded-full border border-[#e7d9d2] bg-white/80 px-7 py-4 text-sm font-semibold text-ink shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-[#d8bbb1] hover:bg-white"
//             >
//               Get Quote
//             </Link>
//           </motion.div>

//           <motion.div
//             variants={item}
//             className="grid gap-4 sm:grid-cols-3"
//           >
//             {heroStats.map((stat) => (
//               <AnimatedStat
//                 key={stat.label}
//                 label={stat.label}
//                 value={stat.value}
//                 suffix={stat.suffix}
//                 duration={stat.duration}
//               />
//             ))}
//           </motion.div>
//         </div>

//         <motion.div variants={item} className={styles.heroVisual}>
//           <div className={styles.heroPanel}>
//             <div className={styles.heroAura} />
//             <div className={styles.floatingChip}>
//               FSC certified materials
//             </div>

//             <div className={styles.heroImageWrap}>
//               <video
//                 ref={videoRef}
//                 src="/assets/video.mp4"
//                 autoPlay
//                 loop
//                 muted={isMuted}
//                 playsInline
//                 preload="auto"
//                 poster="/assets/hero.png"
//                 className={styles.heroVideo}
//                 controls
//               >
//                 Your browser does not support the background video.
//               </video>

//               <div className={styles.videoCue}>
//                 <span className={styles.videoCueDot} />
//                 {isMuted ? "Tap for sound" : "Sound on"}
//               </div>

//               <button
//                 type="button"
//                 onClick={handleSoundToggle}
//                 className={styles.soundToggle}
//                 aria-pressed={!isMuted}
//                 aria-label={isMuted ? "Enable video sound" : "Mute video sound"}
//               >
//                 {isMuted ? "Enable Sound" : "Mute Sound"}
//               </button>

//               <div className={styles.videoCaption}>
//                 <p className={styles.videoCaptionLabel}>Verdure Signature</p>
//                 <p className={styles.videoCaptionText}>
//                   Natural texture, premium finish, and FSC-certified storytelling
//                   in motion.
//                 </p>
//               </div>
//             </div>

//             <div className="absolute -bottom-6 left-6 right-6 grid gap-4 sm:grid-cols-2">
//               <div className={styles.metricCard}>
//                 <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
//                   Material System
//                 </p>
//                 <p className="mt-2 text-xl font-semibold tracking-[-0.03em] text-ink">
//                   FSC board, molded fiber, sleeves, and inserts
//                 </p>
//               </div>
//               <div className={styles.metricCard}>
//                 <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
//                   Premium Finish
//                 </p>
//                 <p className="mt-2 text-xl font-semibold tracking-[-0.03em] text-ink">
//                   Deboss, soy inks, tactile coatings, and foil accents
//                 </p>
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }
