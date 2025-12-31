import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";

// Load fonts with Next.js optimization
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: "K D Precision LLP | CNC Manufacturing Pune",
  description: "Manufacturer of CNC Turned Components, Industrial Bolts, and Blind Flanges based in Kharadi, Pune.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${oswald.variable} font-sans bg-slate-50 text-slate-800 antialiased selection:bg-blue-600 selection:text-white`}>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <ChatWidget />
          <Footer />
        </div>
      </body>
    </html>
  );
}