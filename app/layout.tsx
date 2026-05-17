import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "StyleOwn — Personal Wardrobe Journal",
  description: "Your closet, documented.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans min-h-screen flex flex-col">
        <header className="border-b border-ink/10">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
            <Link href="/" className="editorial-headline text-2xl tracking-tight">
              StyleOwn
            </Link>
            <nav className="flex gap-8 text-[11px] tracking-[0.2em] uppercase">
              <Link href="/closet" className="hover:opacity-60">Closet</Link>
              <Link href="/outfit/new" className="hover:opacity-60">Hoy</Link>
              <Link href="/historial" className="hover:opacity-60">Historial</Link>
              <Link href="/sugerir" className="hover:opacity-60">Sugerir</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-ink/10 mt-24">
          <div className="max-w-6xl mx-auto px-6 py-8 text-[11px] tracking-[0.2em] uppercase text-muted flex justify-between">
            <span>StyleOwn — Vol. I</span>
            <span>MMXXVI</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
