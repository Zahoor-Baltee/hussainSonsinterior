
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Roboto } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { isValidLocale } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  getBusinessJsonLd,
  serializeJsonLd,
} from "@/lib/seo";
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

const BASE_URL = "https://www.hnscarving.com";

export async function generateMetadata({
  params,
}: LayoutProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const isUrdu = locale === "ur";

  return {
    metadataBase: new URL(BASE_URL),

    title: {
      default: isUrdu
        ? "حسین اینڈ سنز | سی این سی ووڈ کارونگ"
        : "CNC Wood Carving & Custom Woodwork",
      template: isUrdu
        ? "%s | حسین اینڈ سنز"
        : "%s | Hussain & Sons",
    },

    description: isUrdu
      ? "حسین اینڈ سنز میں معیاری سی این سی ووڈ کارونگ، لکڑی کے دروازے، آئینے کے فریم، وال کلاک اور حسب ضرورت لکڑی کے ڈیزائن دریافت کریں۔"
      : "Explore premium CNC wood carving, wooden doors, mirror frames, wall clocks and decorative panels. Discover custom architectural woodwork by Hussain & Sons.",

    applicationName: "Hussain & Sons",

    openGraph: {
      siteName: "Hussain & Sons",
      type: "website",
      locale: isUrdu ? "ur_PK" : "en_US",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const direction = locale === "ur" ? "rtl" : "ltr";

  const jsonLd = getBusinessJsonLd(locale);

  return (
    <html
      lang={locale}
      dir={direction}
      className={`${roboto.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(jsonLd),
          }}
        />

        <Header locale={locale} />
        <Breadcrumb locale={locale} />

        {children}

        <Analytics />

        <WhatsAppButton
          message="Hi, I would like to know more about your CNC woodworking products."
          label="WhatsApp"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#1a8341] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
        />

        <Footer locale={locale} />
      </body>
    </html>
  );
}
