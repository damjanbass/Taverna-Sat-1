import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Taverna Sat | Restaurant & Bar · Novi Sad",
  description:
    "Taverna Sat – a cozy restaurant and bar on the Danube quay in Novi Sad. Enjoy handcrafted sandwiches, gourmet burgers, artisan pizza, and fine drinks in an elegant atmosphere.",
  keywords: ["Taverna Sat", "restoran Novi Sad", "burgeri", "pizza", "sandviči", "Kej žrtava racije"],
  openGraph: {
    title: "Taverna Sat | Restaurant & Bar · Novi Sad",
    description: "Cozy restaurant and bar on the Danube quay in Novi Sad.",
    url: "https://tavernasat.rs",
    siteName: "Taverna Sat",
    locale: "sr_RS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

