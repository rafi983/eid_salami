import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { TransactionProvider } from "@/context/TransactionContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eid Salami",
  description: "The digital way to give and receive Eidi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <TransactionProvider>
          <main className="min-h-screen pb-20 md:pb-0 flex justify-center bg-gray-950">
              <div className="w-full max-w-md bg-gradient-to-br from-gray-900 to-black min-h-screen shadow-2xl overflow-hidden relative border-x border-white/5 text-gray-100">
                  {children}
                  <Navbar />
              </div>
          </main>
        </TransactionProvider>
      </body>
    </html>
  );
}
