"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import menuData from "@/data/menu.json";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  badge: string;
};

type Category = {
  id: string;
  label: string;
  items: MenuItem[];
};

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

const categoryImages: Record<string, string> = {
  sandwiches: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&q=80",
  burgers:    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
  pizza:      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
  drinks:     "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
};

const badgeColors: Record<string, string> = {
  "Signature":   "bg-[#BFA275] text-[#1C1917]",
  "Chef's Pick": "bg-[#1C1917] text-[#D4B896]",
  "Vegan":       "bg-[#6B8F6B] text-white",
  "Vegetarian":  "bg-[#6B8F6B] text-white",
  "Spicy":       "bg-[#B94040] text-white",
};

export default function MenuPage() {
  const categories: Category[] = menuData.categories as Category[];
  const [active, setActive] = useState(categories[0].id);

  const activeCategory = categories.find((c) => c.id === active)!;

  return (
    <div className="bg-[#FAFAF8] min-h-screen">
      {/* Hero banner */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <Image
            src={categoryImages[active] ?? categoryImages["burgers"]}
            alt={activeCategory.label}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1917]/70 to-[#1C1917]/50" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#D4B896] mb-3">
            Taverna Sat
          </p>
          <h1 className="font-display text-6xl sm:text-7xl font-light text-[#FAFAF8] leading-none">
            Naš <em className="italic text-[#D4B896]">Meni</em>
          </h1>
        </div>
      </div>

      {/* Sticky category tabs */}
      <div className="sticky top-20 z-30 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E8E0D5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex gap-0 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={[
                  "flex-shrink-0 px-6 py-5 text-xs tracking-widest uppercase font-body font-semibold",
                  "border-b-2 transition-all duration-300",
                  active === cat.id
                    ? "border-[#BFA275] text-[#1C1917]"
                    : "border-transparent text-[#78716C] hover:text-[#1C1917]",
                ].join(" ")}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu items */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <FadeUp className="mb-12">
            <h2 className="font-display text-4xl lg:text-5xl font-light text-[#1C1917]">
              {activeCategory.label}
            </h2>
            <div className="w-16 h-px bg-[#BFA275] mt-4" />
          </FadeUp>

          <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
            {activeCategory.items.map((item, i) => (
              <FadeUp key={item.id} delay={i * 0.08}>
                <div className="group flex gap-5 p-6 bg-white border border-[#E8E0D5] hover:border-[#BFA275]/50 hover:shadow-md transition-all duration-500">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-display text-xl font-medium text-[#1C1917] leading-tight">
                        {item.name}
                      </h3>
                      {item.badge && (
                        <span
                          className={[
                            "flex-shrink-0 text-[9px] tracking-widest uppercase px-2.5 py-1 font-semibold font-body",
                            badgeColors[item.badge] ?? "bg-[#E8E0D5] text-[#1C1917]",
                          ].join(" ")}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#78716C] leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <p className="text-sm font-semibold text-[#BFA275] font-body">
                      {item.price.toLocaleString("sr-RS")} {item.currency}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer note */}
      <div className="border-t border-[#E8E0D5] bg-[#F4EDE3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 text-center">
          <p className="text-xs tracking-wider text-[#78716C] max-w-xl mx-auto">
            Alergeni dostupni na zahtev. Cene uključuju PDV.
            Meni se može menjati prema sezonskoj dostupnosti namirnica.
          </p>
        </div>
      </div>
    </div>
  );
}
