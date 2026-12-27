import type { Metadata, Viewport } from "next";
import { Orbitron, Rajdhani, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BASE_PATH } from "@/lib/asset";
import CustomCursor from "@/components/CustomCursor";
import BackgroundLayers from "@/components/BackgroundLayers";

const display = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-display",
});

const head = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-head",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const code = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const siteUrl = `https://mo-elhady.github.io${BASE_PATH}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mohamed Elhady — Developer & Designer",
    template: "%s | Mohamed Elhady",
  },
  description:
    "Mohamed Elhady — Computer Science graduate, mobile app developer & graphic designer. Designing Interfaces. Building Solutions. Growing Impact.",
  keywords: [
    "Mohamed Elhady",
    "portfolio",
    "Flutter developer",
    "Node.js",
    "TensorFlow",
    "computer science",
    "AI",
    "graphic design",
    "Zagazig University",
  ],
  authors: [{ name: "Mohamed Elhady", url: siteUrl }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Mohamed Elhady — Developer & Designer",
    description:
      "Designing Interfaces. Building Solutions. Growing Impact. Computer Science graduate, mobile app developer and AI enthusiast.",
    siteName: "Mohamed Elhady Portfolio",
    images: [{ url: `${siteUrl}/images/profile.jpg`, width: 864, height: 872, alt: "Mohamed Elhady" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Elhady — Developer & Designer",
    description: "Designing Interfaces. Building Solutions. Growing Impact.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#04150c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`scroll-smooth ${display.variable} ${head.variable} ${body.variable} ${code.variable}`}>
      <body>
        {/* With JavaScript disabled, reveal the content Framer Motion would animate in. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <BackgroundLayers />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
