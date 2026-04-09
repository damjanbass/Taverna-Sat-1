"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import restaurantData from "@/data/restaurant.json";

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

type FormValues = {
  name: string;
  email: string;
  phone?: string;
  date?: string;
  guests?: string;
  message: string;
};

function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm<FormValues>();

  const onSubmit = async (_data: FormValues) => {
    // Simulate network delay — replace with actual API call (e.g. mailto, Resend, Formspree)
    await new Promise((r) => setTimeout(r, 800));
    reset();
  };

  const inputClass =
    "w-full bg-transparent border border-[#E8E0D5] px-4 py-3.5 text-sm text-[#1C1917] placeholder-[#78716C] focus:outline-none focus:border-[#BFA275] transition-colors duration-200 font-body";
  const errorClass = "text-[11px] text-[#B94040] mt-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {/* Success message */}
      {isSubmitSuccessful && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#F4EDE3] border border-[#BFA275]/50 px-5 py-4 text-sm text-[#1C1917]"
        >
          <strong className="font-semibold">Hvala vam!</strong> Vaša poruka je primljena.
          Javićemo vam se u najkraćem roku.
        </motion.div>
      )}

      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-[10px] tracking-widest uppercase text-[#78716C] mb-2">
          Ime i prezime *
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Vaše ime"
          className={inputClass}
          {...register("name", { required: "Ime je obavezno" })}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && <p id="name-error" className={errorClass}>{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-[10px] tracking-widest uppercase text-[#78716C] mb-2">
          Email adresa *
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="vas@email.com"
          className={inputClass}
          {...register("email", {
            required: "Email je obavezan",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Unesite ispravnu email adresu" },
          })}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && <p id="email-error" className={errorClass}>{errors.email.message}</p>}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-[10px] tracking-widest uppercase text-[#78716C] mb-2">
          Telefon (opciono)
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+381 6x xxx xxxx"
          className={inputClass}
          {...register("phone")}
        />
      </div>

      {/* Date + Guests row */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="block text-[10px] tracking-widest uppercase text-[#78716C] mb-2">
            Željeni datum
          </label>
          <input
            id="date"
            type="date"
            className={inputClass}
            {...register("date")}
          />
        </div>
        <div>
          <label htmlFor="guests" className="block text-[10px] tracking-widest uppercase text-[#78716C] mb-2">
            Broj gostiju
          </label>
          <select
            id="guests"
            className={`${inputClass} cursor-pointer`}
            {...register("guests")}
          >
            <option value="">Izaberite...</option>
            {[1,2,3,4,5,6,7,8,9,10].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "gost" : n < 5 ? "gosta" : "gostiju"}</option>
            ))}
            <option value="10+">10+ gostiju</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-[10px] tracking-widest uppercase text-[#78716C] mb-2">
          Poruka *
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Vaša poruka, specijalni zahtevi ili napomene..."
          className={`${inputClass} resize-none`}
          {...register("message", { required: "Poruka je obavezna" })}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && <p id="message-error" className={errorClass}>{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 px-8 py-4 bg-[#1C1917] text-[#FAFAF8] text-xs tracking-widest uppercase font-semibold font-body hover:bg-[#292524] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300"
      >
        {isSubmitting ? "Slanje..." : "Pošalji poruku"}
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-[#FAFAF8] min-h-screen">
      {/* Hero */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1800&q=80"
          alt="Kontakt header"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-[#1C1917]/65" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#D4B896] mb-3">Dođite k nama</p>
          <h1 className="font-display text-6xl sm:text-7xl font-light text-[#FAFAF8] leading-none">
            Kon<em className="italic text-[#D4B896]">takt</em>
          </h1>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left — info */}
          <div>
            <FadeUp>
              <h2 className="font-display text-4xl lg:text-5xl font-light text-[#1C1917] mb-2">
                Pronađite nas
              </h2>
              <div className="w-16 h-px bg-[#BFA275] mb-10" />
            </FadeUp>

            {/* Address & phone */}
            <FadeUp delay={0.1} className="mb-10">
              <div className="flex flex-col gap-6">
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-2">Adresa</p>
                  <a
                    href="https://maps.google.com/?q=Kej+žrtava+racije+2,+Novi+Sad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1C1917] hover:text-[#BFA275] transition-colors text-sm leading-relaxed"
                  >
                    Kej žrtava racije 2<br />
                    Novi Sad, Srbija
                  </a>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-2">Telefon</p>
                  <a href={`tel:${restaurantData.phone.replace(/\s/g, "")}`} className="text-sm text-[#1C1917] hover:text-[#BFA275] transition-colors">
                    {restaurantData.phone}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-2">Email</p>
                  <a href={`mailto:${restaurantData.email}`} className="text-sm text-[#1C1917] hover:text-[#BFA275] transition-colors">
                    {restaurantData.email}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-2">Instagram</p>
                  <a
                    href={restaurantData.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#1C1917] hover:text-[#BFA275] transition-colors"
                  >
                    @tavernasat
                  </a>
                </div>
              </div>
            </FadeUp>

            {/* Hours table */}
            <FadeUp delay={0.2}>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#BFA275] mb-4">Radno vreme</p>
              <table className="w-full text-sm">
                <tbody>
                  {restaurantData.hours.map(({ label, time }) => (
                    <tr key={label} className="border-b border-[#E8E0D5] last:border-0">
                      <td className="py-2.5 text-[#78716C] pr-8">{label}</td>
                      <td className="py-2.5 text-[#1C1917] font-medium tabular-nums text-right">{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </FadeUp>

            {/* Map embed */}
            <FadeUp delay={0.3} className="mt-10">
              <div className="w-full aspect-video overflow-hidden border border-[#E8E0D5]">
                <iframe
                  title="Taverna Sat lokacija"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2809.6406879174!2d19.842!3d45.257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475b108cd5700001%3A0x2f01d5e9c48d1b8b!2sKej%20%C5%BErtava%20racije%202%2C%20Novi%20Sad!5e0!3m2!1ssr!2srs!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href="https://maps.google.com/?q=Kej+žrtava+racije+2,+Novi+Sad"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 text-xs tracking-widest uppercase text-[#BFA275] hover:text-[#1C1917] transition-colors"
              >
                Otvori u Google Maps →
              </a>
            </FadeUp>
          </div>

          {/* Right — form */}
          <FadeUp delay={0.1}>
            <h2 className="font-display text-4xl lg:text-5xl font-light text-[#1C1917] mb-2">
              Pišite nam
            </h2>
            <div className="w-16 h-px bg-[#BFA275] mb-10" />
            <ContactForm />
          </FadeUp>
        </div>
      </div>
    </div>
  );
}
