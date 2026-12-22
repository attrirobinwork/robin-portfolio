import type { Metadata } from "next";
import { Anybody, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/layouts/navbar";
import Footer from "./components/layouts/Footer";
import Assistant from "./components/ai/Assistant";
import SmoothScroll from "./components/motion/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const anybody = Anybody({
  variable: "--font-anybody",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: {
    default: "Robin Sharma | Senior Product Designer & Frontend Developer",
    template: "%s | Robin Sharma",
  },
  description:
    "Robin Sharma designs and builds enterprise products across ERP, HRMS, logistics, healthcare, pharma and SaaS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${anybody.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
          <Assistant />
        </SmoothScroll>
      </body>
    </html>
  );
}
