import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: "POLYWIN | World Cup NFT Arena",
  description: "The ultimate on-chain World Cup prediction market. Mint, forge, stake, and conquer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" className={`h-full ${inter.variable} ${oswald.variable}`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-grid" suppressHydrationWarning>
        <Providers>
          <Navbar />
          <main className="flex-1 pt-16">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
