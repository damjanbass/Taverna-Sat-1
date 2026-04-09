"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

/* ─── Reusable fade-up wrapper ──────────────────────────────── */
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Hero ───────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=80"
        alt="Taverna Sat restaurant interior"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C1917]/60 via-[#1C1917]/40 to-[#1C1917]/70" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.4em" }}
          animate={{ opacity: 1, letterSpacing: "0.35em" }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-[10px] uppercase tracking-[0.35em] text-[#D4B896] mb-6"
        >
          Novi Sad · Kej žrtava racije 2
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl sm:text-7xl lg:text-9xl font-light text-[#FAFAF8] leading-none mb-6"
        >
          Taverna
          <br />
          <em className="italic font-medium text-[#D4B896]">Sat</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-base sm:text-lg text-[#E8E0D5]/80 max-w-sm leading-relaxed mb-10"
        >
          Good food, great vibes — na obali Dunava u srcu Novog Sada.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Link
            href="/menu"
            className="px-8 py-3.5 bg-[#BFA275] text-[#1C1917] text-xs tracking-widest uppercase font-semibold font-body hover:bg-[#D4B896] transition-colors duration-300"
          >
            Pogledaj Meni
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3.5 border border-[#FAFAF8]/50 text-[#FAFAF8] text-xs tracking-widest uppercase font-semibold font-body hover:bg-[#FAFAF8]/10 transition-colors duration-300"
          >
            Rezervacija
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-[#D4B896]/70">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#D4B896]/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}

/* ─── About strip ────────────────────────────────────────────── */
function About() {
  return (
    <section className="bg-[#FAFAF8] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div>
          <FadeUp>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-5">
              O nama
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-display text-5xl lg:text-6xl font-light text-[#1C1917] leading-tight mb-8">
              Mesto gde se
              <br />
              <em className="italic text-[#BFA275]">vreme zaustavi</em>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-[#78716C] leading-relaxed text-base mb-6 max-w-lg">
              Smešteni na pittoresknom Keju žrtava racije u Novom Sadu, nudimo iskustvo
              koje kombinuje pažljivo pripremljenu hranu i opuštenu atmosferu. Svaki
              zalogaj — od hrskavog burgera do krhke pizza kore — rađa se iz ljubavi
              prema dobrom ukusu i pažnje prema detaljima.
            </p>
            <p className="text-[#78716C] leading-relaxed text-base max-w-lg">
              Otvoreni svaki dan od jutra do kasno u noć. Savršeno za brz ručak,
              duge večere sa prijateljima ili noćni izlazak uz dobre piće.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 mt-8 text-xs tracking-widest uppercase font-body font-semibold text-[#1C1917] border-b border-[#1C1917] pb-0.5 hover:text-[#BFA275] hover:border-[#BFA275] transition-colors"
            >
              Posetite nas
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </FadeUp>
        </div>

        {/* Image */}
        <FadeUp delay={0.15} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80"
              alt="Restoran Taverna Sat ambijent"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {/* Gold accent frame */}
          <div className="absolute -bottom-4 -right-4 w-3/4 h-3/4 border border-[#BFA275]/30 -z-10" />
        </FadeUp>
      </div>
    </section>
  );
}

/* ─── Featured dishes ────────────────────────────────────────── */
const featured = [
  {
    name: "Sat Classic Burger",
    desc: "180g domaća juneća pljeskavica, brioche, cheddar, domaći ketchup.",
    price: "1.090 RSD",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    tag: "Signature",
  },
  {
    name: "Truffle & Mushroom",
    desc: "Tartufo majonez, karamelizovani luk, pečurke, brioche pecivo.",
    price: "1.290 RSD",
    img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=80",
    tag: "Chef's Pick",
  },
  {
    name: "Sat Special Pizza",
    desc: "Pančeta, gorgonzola, med, orasi, rukola. Tanko testo, puno ukusa.",
    price: "1.190 RSD",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    tag: "Signature",
  },
];

function FeaturedDishes() {
  return (
    <section className="bg-[#F4EDE3] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <FadeUp>
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-3">
                Naš izbor
              </p>
              <h2 className="font-display text-5xl lg:text-6xl font-light text-[#1C1917] leading-tight">
                Preporučujemo
              </h2>
            </div>
            <Link
              href="/menu"
              className="text-xs tracking-widest uppercase font-body font-semibold text-[#1C1917] border-b border-[#BFA275] pb-0.5 hover:text-[#BFA275] transition-colors"
            >
              Pun meni →
            </Link>
          </div>
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((item, i) => (
            <FadeUp key={item.name} delay={i * 0.1}>
              <div className="group flex flex-col bg-[#FAFAF8] overflow-hidden hover:shadow-lg transition-shadow duration-500">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {item.tag && (
                    <span className="absolute top-4 left-4 bg-[#BFA275] text-[#1C1917] text-[9px] tracking-widest uppercase px-3 py-1 font-semibold">
                      {item.tag}
                    </span>
                  )}
                </div>
                {/* Body */}
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <h3 className="font-display text-xl font-medium text-[#1C1917]">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#78716C] leading-relaxed flex-1">
                    {item.desc}
                  </p>
                  <p className="text-sm font-semibold text-[#BFA275] font-body mt-2">
                    {item.price}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Gallery preview ────────────────────────────────────────── */
const galleryPreviews = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
  "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
  "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
];

function GalleryPreview() {
  return (
    <section className="bg-[#FAFAF8] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <FadeUp>
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-3">
                Atmosfera
              </p>
              <h2 className="font-display text-5xl lg:text-6xl font-light text-[#1C1917] leading-tight">
                Galerija
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-xs tracking-widest uppercase font-body font-semibold text-[#1C1917] border-b border-[#BFA275] pb-0.5 hover:text-[#BFA275] transition-colors"
            >
              Svi prizori →
            </Link>
          </div>
        </FadeUp>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {galleryPreviews.map((src, i) => (
            <FadeUp key={src} delay={i * 0.07}>
              <Link href="/gallery" className="block group relative overflow-hidden aspect-square">
                <Image
                  src={src}
                  alt={`Taverna Sat – slika ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-[#1C1917]/0 group-hover:bg-[#1C1917]/30 transition-colors duration-500" />
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA banner ──────────────────────────────────────────────── */
function CTABanner() {
  return (
    <section className="relative py-32 overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1800&q=80"
        alt="Taverna Sat večernja atmosfera"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#1C1917]/75" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <FadeUp>
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#D4B896] mb-5">
            Rezervišite sto
          </p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-[#FAFAF8] leading-tight mb-8">
            Dođite i uverite
            <br />
            <em className="italic text-[#D4B896]">se sami</em>
          </h2>
          <p className="text-[#E8E0D5]/70 text-base mb-10 max-w-md mx-auto">
            Radi svaki dan od 8:00. Petkom i subotom do 01:00.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="px-10 py-4 bg-[#BFA275] text-[#1C1917] text-xs tracking-widest uppercase font-semibold font-body hover:bg-[#D4B896] transition-colors duration-300"
            >
              Kontaktirajte nas
            </Link>
            <a
              href="https://www.instagram.com/tavernasat/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 border border-[#FAFAF8]/50 text-[#FAFAF8] text-xs tracking-widest uppercase font-semibold font-body hover:bg-[#FAFAF8]/10 transition-colors duration-300"
            >
              Instagram
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedDishes />
      <GalleryPreview />
      <CTABanner />
    </>
  );
}

