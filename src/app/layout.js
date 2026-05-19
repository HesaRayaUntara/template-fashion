import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "NusaThread | Fesyen Kontemporer Lokal & Ramah Lingkungan",
  description: "Tingkatkan gaya harian Anda dengan NusaThread. Pakaian slow-fashion ramah lingkungan berkualitas tinggi buatan perajin lokal Indonesia. Jelajahi katalog kami.",
  keywords: "fesyen lokal, pakaian indonesia, slow fashion, batik modern, kemeja linen, kerajinan lokal, NusaThread, stylelocal, baju bali",
  openGraph: {
    title: "NusaThread | Fesyen Lokal Premium Berkelanjutan",
    description: "Modern, berkelanjutan, dan pakaian lokal buatan tangan berkualitas tinggi dari Indonesia.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${outfit.variable} ${inter.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full font-sans bg-brand-50 text-stone-900 antialiased selection:bg-brand-200 selection:text-brand-900">
        {children}
      </body>
    </html>
  );
}
