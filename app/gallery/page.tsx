"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* 18 high-quality food & restaurant images */
const images = [
  { id: 1,  src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80",  alt: "Restoran enterijer" },
  { id: 2,  src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80",  alt: "Hrana na stolu" },
  { id: 3,  src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=80",  alt: "Gourmet burger" },
  { id: 4,  src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=80",  alt: "Artisan pizza" },
  { id: 5,  src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80",     alt: "Bar atmosfera" },
  { id: 6,  src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=900&q=80",  alt: "Hrana na tanjiru" },
  { id: 7,  src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80",  alt: "Svežina" },
  { id: 8,  src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=900&q=80",     alt: "Kokteli" },
  { id: 9,  src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=900&q=80",  alt: "Sok od agruma" },
  { id: 10, src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=80",     alt: "Vinska čaša" },
  { id: 11, src: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=900&q=80",     alt: "Burger izbliza" },
  { id: 12, src: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=900&q=80",  alt: "Sendvič" },
  { id: 13, src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=900&q=80",  alt: "Večera" },
  { id: 14, src: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=900&q=80",  alt: "Tanjir" },
  { id: 15, src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900&q=80",  alt: "Desert" },
  { id: 16, src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3b43?w=900&q=80",  alt: "Pica" },
  { id: 17, src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80",  alt: "Kafe" },
  { id: 18, src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900&q=80",  alt: "Zdrava hrana" },
];

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openLightbox = (id: number) => setLightbox(id);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  const navigate = useCallback(
    (dir: 1 | -1) => {
      if (lightbox === null) return;
      const idx = images.findIndex((img) => img.id === lightbox);
      const next = (idx + dir + images.length) % images.length;
      setLightbox(images[next].id);
    },
    [lightbox]
  );

  // Keyboard navigation
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowLeft") navigate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, closeLightbox, navigate]);

  // Prevent background scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  const activeImg = images.find((img) => img.id === lightbox);
  const activeIdx = images.findIndex((img) => img.id === lightbox);

  return (
    <div className="bg-[#FAFAF8] min-h-screen">
      {/* Header */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=80"
          alt="Galerija header"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-[#1C1917]/65" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#D4B896] mb-3">Atmosfera</p>
          <h1 className="font-display text-6xl sm:text-7xl font-light text-[#FAFAF8] leading-none">
            Gale<em className="italic text-[#D4B896]">rija</em>
          </h1>
        </div>
      </div>

      {/* Masonry grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <FadeUp className="mb-10">
          <p className="text-sm text-[#78716C] text-center max-w-md mx-auto leading-relaxed">
            Svaki ugao Taverne Sat priča svoju priču — od jutra uz kafu do kasnih
            noćnih večera.
          </p>
        </FadeUp>

        {/* CSS masonry via columns */}
        <div
          className="columns-2 md:columns-3 gap-3 space-y-3"
          style={{ columnFill: "balance" }}
        >
          {images.map((img, i) => (
            <FadeUp key={img.id} delay={i * 0.04} className="break-inside-avoid">
              <button
                onClick={() => openLightbox(img.id)}
                className="block w-full group relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BFA275]"
                aria-label={`Otvori sliku: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#1C1917]/0 group-hover:bg-[#1C1917]/25 transition-colors duration-500 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0zM11 8v6M8 11h6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && activeImg && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-[#0a0a0a]/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-[#E8E0D5] hover:text-[#BFA275] transition-colors"
              aria-label="Zatvori"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            </button>

            {/* Counter */}
            <div className="absolute top-6 left-6 text-[10px] tracking-widest uppercase text-[#78716C]">
              {activeIdx + 1} / {images.length}
            </div>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
              className="absolute left-4 text-[#E8E0D5] hover:text-[#BFA275] transition-colors p-3"
              aria-label="Prethodna slika"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Image */}
            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="max-w-4xl w-full max-h-[85vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={activeImg.src}
                alt={activeImg.alt}
                width={1200}
                height={800}
                className="object-contain w-full max-h-[80vh]"
                sizes="90vw"
                priority
              />
              <p className="text-center text-xs tracking-wider text-[#78716C] mt-4 uppercase">
                {activeImg.alt}
              </p>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
              className="absolute right-4 text-[#E8E0D5] hover:text-[#BFA275] transition-colors p-3"
              aria-label="Sledeća slika"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
