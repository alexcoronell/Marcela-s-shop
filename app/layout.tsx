import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import CartIcon from "@/app/components/cart/CartIcon";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Marcela's Shop",
  description: "La mejor tienda online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen bg-gray-50 text-gray-800`}
      >
        <header 
          className="bg-white shadow-sm py-4 px-6 flex justify-between items-center border-b border-gray-200"
        >
          <Link href="/" className="text-2xl font-extrabold text-blue-600 hover:text-blue-700 transition-colors">
            Marcela's Shop
          </Link>
          <CartIcon />
        </header>
        <main className="flex-grow container mx-auto px-4 py-8">{children}</main>
        <footer className="bg-gray-800 text-white py-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Marcela's Shop. Todos los derechos reservados.</p>
        </footer>
      </body>
    </html>
  );
}
