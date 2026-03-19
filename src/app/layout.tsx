import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

export const metadata: Metadata = {
  title: "Ramesh All DTH Services & Sales | Dachepalli & Gurazala",
  description: "Professional DTH sales, installation, repair & recharge for Sun Direct, Airtel Digital TV, Videocon D2H & SITI DTH. Trusted doorstep service in Dachepalli & Gurazala Mandals, Guntur District, AP.",
  keywords: "DTH service Dachepalli, DTH Gurazala, Sun Direct installation, Airtel Digital TV, Videocon D2H repair, SITI DTH recharge, DTH technician near me",
  openGraph: {
    title: "Ramesh All DTH Services & Sales",
    description: "All DTH Services at Your Doorstep – Fast Installation, Repair & Recharge",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col antialiased`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWidgets />
        <BottomNav />
      </body>
    </html>
  );
}
