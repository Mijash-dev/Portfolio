import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
export const metadata: Metadata = {
  title: "Mijash Gaunkuri — Backend & AI Engineer",
  description: "Portfolio of Mijash Gaunkuri, a backend and AI engineer building scalable systems and LLM applications.",
  openGraph: { title: "Mijash Gaunkuri — Backend & AI Engineer", description: "Scalable backend systems and AI-powered applications.", type: "website" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body className={`${geist.variable} font-sans`}>{children}</body></html>; }
