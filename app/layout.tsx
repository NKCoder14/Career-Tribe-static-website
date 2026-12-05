import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SplashScreen } from "@/components/ui/SplashScreen";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport = {
  themeColor: "#FFBF23",
};

export const metadata: Metadata = {
  title: {
    default: "Career Tribe",
    template: "%s | Career Tribe",
  },
  alternates: {
    canonical: "/",
  },
  description:
    "Career Tribe — Empowering careers through innovation and community.",
  metadataBase: new URL("https://careertribe.co.in"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Career Tribe",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Career Tribe - Empowering Careers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Career Tribe",
    description: "Empowering careers through innovation and community.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "Career Tribe",
    "career guidance",
    "AI career roadmap",
    "internships",
    "students",
  ],
  authors: [{ name: "Career Tribe" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <SplashScreen />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 pt-[72px]">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}