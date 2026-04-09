import Link from "next/link";
import restaurantData from "@/data/restaurant.json";

const navLinks = [
  { href: "/", label: "Početna" },
  { href: "/menu", label: "Meni" },
  { href: "/gallery", label: "Galerija" },
  { href: "/contact", label: "Kontakt" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1917] text-[#E8E0D5]">
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 border-b border-[#292524] pb-12">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div>
              <p className="font-display text-3xl font-semibold text-[#FAFAF8] leading-none">
                Taverna Sat
              </p>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mt-1">
                Restaurant &amp; Bar
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#78716C] max-w-xs">
              {restaurantData.description}
            </p>
            <a
              href={restaurantData.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#BFA275] hover:text-[#D4B896] transition-colors mt-2 group"
              aria-label="Instagram profil"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              @tavernasat
            </a>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-6">
              Radno vreme
            </h3>
            <ul className="flex flex-col gap-2.5">
              {restaurantData.hours.map(({ label, time }) => (
                <li key={label} className="flex justify-between text-sm">
                  <span className="text-[#78716C]">{label}</span>
                  <span className="text-[#E8E0D5] tabular-nums">{time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Nav */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-6">
                Kontakt
              </h3>
              <address className="not-italic flex flex-col gap-2 text-sm text-[#78716C]">
                <a
                  href="https://maps.google.com/?q=Kej+žrtava+racije+2,+Novi+Sad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E8E0D5] transition-colors leading-snug"
                >
                  Kej žrtava racije 2<br />
                  Novi Sad, Srbija
                </a>
                <a
                  href={`tel:${restaurantData.phone.replace(/\s/g, "")}`}
                  className="hover:text-[#E8E0D5] transition-colors"
                >
                  {restaurantData.phone}
                </a>
                <a
                  href={`mailto:${restaurantData.email}`}
                  className="hover:text-[#E8E0D5] transition-colors"
                >
                  {restaurantData.email}
                </a>
              </address>
            </div>

            <nav aria-label="Footer navigacija">
              <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-4">
                Stranice
              </h3>
              <ul className="flex flex-col gap-2">
                {navLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-[#78716C] hover:text-[#E8E0D5] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] tracking-wider uppercase text-[#78716C]">
          <p>
            © {year} Taverna Sat. Sva prava zadržana.
          </p>
          <p>
            Kej žrtava racije 2 · Novi Sad
          </p>
        </div>
      </div>
    </footer>
  );
}
