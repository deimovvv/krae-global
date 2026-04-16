import type { Metadata } from "next";
import localFont from "next/font/local";
import { Cormorant_Garamond } from "next/font/google";
import { LocaleProvider } from "@/providers/LocaleProvider";
import { RouteChangeLoader } from "@/components/RouteChangeLoader";
import "./globals.css";

const morn = localFont({
  src: [
    {
      path: "../fonts/Morn-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../fonts/Morn-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Morn-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/Morn-UltraBold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-grotesk",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://krae.studio"),
  title: {
    default: "KRAE — A Living Artistic System",
    template: "%s | KRAE",
  },
  description:
    "KRAE is a living cultural archive — an interdependent ecosystem of records, experiences, and artistic research.",
  keywords: [
    "KRAE",
    "cultural archive",
    "artistic system",
    "experimental music",
    "ambient music",
    "contemporary art",
    "editorial platform",
    "Buenos Aires",
    "sound art",
    "sonic research",
    "living archive",
  ],
  authors: [{ name: "KRAE" }],
  creator: "KRAE",
  openGraph: {
    title: "KRAE — A Living Artistic System",
    description:
      "A living cultural archive — records, experiences, laboratory, and community.",
    type: "website",
    locale: "es_AR",
    alternateLocale: "en_US",
    siteName: "KRAE",
    images: [
      {
        url: "/logo/logoKrae.png",
        width: 1200,
        height: 630,
        alt: "KRAE — A Living Artistic System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KRAE — A Living Artistic System",
    description:
      "A living cultural archive — records, experiences, laboratory, and community.",
    images: ["/logo/logoKrae.png"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body
        className={`${morn.variable} ${cormorant.variable} antialiased grain`}
      >
        <LocaleProvider>
          <RouteChangeLoader />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
