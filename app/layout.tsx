import type { Metadata } from "next";
import { Sora, Manrope, Hind_Siliguri } from "next/font/google";
import { TopStrip, Nav, Footer, DemoBar } from "@/components/chrome";
import "./globals.css";

const display = Sora({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const bn = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "600"], variable: "--font-bangla", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mainuddin.com.bd"),
  title: "Smile Care Dental — বনানী, ঢাকা | ডেন্টাল ক্লিনিক",
  description: "বনানীর আধুনিক ডেন্টাল ক্লিনিক। স্কেলিং, রুট ক্যানেল, ব্রেসেস ও ইমপ্ল্যান্ট — অনলাইন অ্যাপয়েন্টমেন্ট, ১২,০০০+ রোগীর আস্থা।",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${display.variable} ${body.variable} ${bn.variable}`}>
      <body>
        <TopStrip />
        <Nav />
        <main>{children}</main>
        <Footer />
        <DemoBar />
      </body>
    </html>
  );
}
