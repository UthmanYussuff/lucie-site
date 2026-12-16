import type { Metadata, Viewport } from "next";
import { Inter, Merriweather } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-merriweather",
  display: "swap",
});

// SF Pro Display is used where the visitor's device has it (Apple devices);
// Inter is the closest web fallback everywhere else.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Lucie, the personal AI for what matters",
  description:
    "Lucie connects your habits, health, calendar and inbox so you remember less and live more. Available on iPhone and Mac.",
  icons: { icon: "/icon.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#8dafec" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${merriweather.variable} ${inter.variable}`}>
      <body>
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
