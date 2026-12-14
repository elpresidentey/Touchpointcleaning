import type { Metadata, Viewport } from "next";
import { Cabin, Newsreader } from "next/font/google";
import { PwaProvider } from "@/components/PwaProvider";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
});

const cabin = Cabin({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cabin",
});

export const metadata: Metadata = {
  title: "Touchpoint Cleaning Hub | Professional Cleaning & Pest Control in Lagos",
  description:
    "Professional cleaning and pest control services in Lagos. Trusted by homes and businesses. RC 9944776, PECAN Trained, EHCON Compliant. Get a free quote today.",
  keywords:
    "cleaning services Lagos, pest control Lagos, fumigation, deep cleaning, pest control Lekki, move-in cleaning, post-construction cleaning",
  applicationName: "Touchpoint Cleaning Hub",
  authors: [{ name: "The Touchpoint Cleaning Hub Ltd" }],
  creator: "The Touchpoint Cleaning Hub Ltd",
  publisher: "The Touchpoint Cleaning Hub Ltd",
  metadataBase: new URL("https://touchpointcleaninghub.com.ng"),
  icons: {
    icon: "/logo-mark.png",
    apple: "/logo-mark.png",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://touchpointcleaninghub.com.ng",
    title: "Touchpoint Cleaning Hub | Professional Cleaning & Pest Control in Lagos",
    description:
      "Professional cleaning and pest control services in Lagos. Trusted by homes and businesses. RC 9944776. Get a free quote today.",
    siteName: "Touchpoint Cleaning Hub",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Touchpoint Cleaning Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Touchpoint Cleaning Hub | Professional Cleaning & Pest Control in Lagos",
    description:
      "Professional cleaning and pest control services in Lagos. Trusted by homes and businesses. RC 9944776. Get a free quote today.",
    images: ["/logo.png"],
  },
  appleWebApp: {
    capable: true,
    title: "Touchpoint",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: true,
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
    google: "your-google-verification-code",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#075e54" },
    { media: "(prefers-color-scheme: dark)", color: "#053e36" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-NG"
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${cabin.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PwaProvider />
        {children}
      </body>
    </html>
  );
}
