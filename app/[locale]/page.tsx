
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";

import HeroSection from "@/components/home/HeroSection";
import BusinessIntro from "@/components/home/BusinessIntro";
import ProductCategories from "@/components/home/ProductCategories";
import ReadyMadeProducts from "@/components/home/ReadyMadeProducts";
import CustomWoodwork from "@/components/home/CustomWoodwork";
import CraftsmanshipProcess from "@/components/home/CraftsmanshipProcess";
import PortfolioGallery from "@/components/home/PortfolioGallery";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

const BASE_URL = "https://www.hnscarving.com";


export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const isUrdu = locale === "ur";

  const title = isUrdu
    ? "اسلام آباد میں سی این سی ووڈ کارونگ اور لکڑی کا کام | حسین اینڈ سنز"
    : "CNC Wood Carving & Custom Woodwork in Islamabad | Hussain & Sons";

  const description = isUrdu
    ? "اسلام آباد میں معیاری سی این سی ووڈ کارونگ، لکڑی کے دروازے، آئینے کے فریم، وال کلاک، سیلنگ ڈیزائن اور حسب ضرورت لکڑی کا کام۔ حسین اینڈ سنز سے رابطہ کریں۔"
    : "Custom CNC wood carving, wooden doors, mirror frames, wall clocks, ceiling designs & decorative jali panels in Islamabad by Hussain & Sons.";

  return {
    title: {
      absolute: title,
    },
    description,

    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: {
        en: `${BASE_URL}/en`,
        ur: `${BASE_URL}/ur`,
      },
    },

    openGraph: {
      title,
      description,
      url: `${BASE_URL}/${locale}`,
      siteName: "Hussain & Sons",
      type: "website",
      locale: isUrdu ? "ur_PK" : "en_US",
      alternateLocale: isUrdu ? ["en_US"] : ["ur_PK"],
      images: [
        {
          url: `${BASE_URL}/hs-logo-main.png`,
          width: 1200,
          height: 630,
          alt: "Hussain & Sons Wood Carving",
        },
      ],
    },
  };
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <main>
      <HeroSection locale={locale} />
      <BusinessIntro locale={locale} />
      <ProductCategories locale={locale} />
      <ReadyMadeProducts locale={locale} />
      <CustomWoodwork locale={locale} />
      <CraftsmanshipProcess locale={locale} />
      <PortfolioGallery locale={locale} />
      <WhyChooseUs locale={locale} />
      <Testimonials locale={locale} />
      <FAQ locale={locale} />
      <FinalCTA locale={locale} />
    </main>
  );
}
