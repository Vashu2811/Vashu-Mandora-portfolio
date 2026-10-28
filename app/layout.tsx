import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import dynamic from "next/dynamic";
const LazyFooter = dynamic(() => import("@/components/LazyFooter"));

import { Inter, Outfit } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vashumandora.vercel.app"),
  title: {
    default: "Vashu Mandora - Full-Stack Developer",
    template: "%s | Vashu Mandora",
  },
  description:
    "Portfolio of Vashu Mandora, a Full-Stack Developer specializing in React.js, Next.js, Node.js, Python, FastAPI, and AI-powered web applications.",
  keywords: [
    "Vashu Mandora",
    "Portfolio",
    "Full-Stack Developer",
    "React.js",
    "Next.js",
    "Node.js",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "AI Chatbots",
    "Voice AI",
    "WhatsApp API",
    "AWS",
    "Software Engineer",
  ],
  authors: [{ name: "Vashu Mandora" }],
  creator: "Vashu Mandora",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vashumandora.vercel.app",
    title: "Vashu Mandora - Full-Stack Developer",
    description:
      "Explore the portfolio of Vashu Mandora, a Full-Stack Developer building high-performance web applications, backend APIs, and AI-powered solutions.",
    siteName: "Vashu Mandora Portfolio",
    images: [
      {
        url: "/new-photo.jpg",
        width: 1200,
        height: 630,
        alt: "Vashu Mandora Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vashu Mandora - Full-Stack Developer",
    description:
      "Portfolio of Vashu Mandora, featuring modern web systems, AI chatbots, voice AI integrations, and cloud architectures.",
    images: ["/new-photo.jpg"],
    creator: "@Vashu2811",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification=YOUR_VERIFICATION_CODE", // Optional: Add if user provides it later
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

const LazyMotionProvider = dynamic(() =>
  import("@/components/LazyMotionProvider").then(
    (mod) => mod.LazyMotionProvider
  )
);

const ThemeProvider = dynamic(() =>
  import("@/components/ThemeProvider").then((mod) => mod.ThemeProvider)
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased`}
        suppressHydrationWarning
      >
        <SmoothScroll>
          <LazyMotionProvider>
            <ThemeProvider
              attribute="data-theme"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-grow">
                  {children}
                </main>
                <LazyFooter />
              </div>
            </ThemeProvider>
          </LazyMotionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
