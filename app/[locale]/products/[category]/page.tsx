
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/i18n";
import { CATEGORIES } from "@/data/constant";
import ProductsPage from "@/components/products/ProductsPage";
import { Locale } from "@/config/locales";

type CategoryPageProps = {
    params: Promise<{
        locale: Locale;
        category: string;
    }>;
};

const BASE_URL = "https://www.hnscarving.com";

export async function generateMetadata({
    params,
}: CategoryPageProps): Promise<Metadata> {
    const { locale, category } = await params;

    const categoryData = CATEGORIES.find(
        (cat) => cat.id === category
    );

    if (!categoryData) {
        notFound();
    }

    const isUrdu = locale === "ur";

    const categoryName = isUrdu
        ? categoryData.nameUr
        : categoryData.name;



    const title = isUrdu
        ? `اسلام آباد میں ${categoryName} | حسین اینڈ سنز`
        : `${categoryName} in Islamabad | CNC Wood Carving - Hussain & Sons`;

    const description = isUrdu
        ? `اسلام آباد میں حسین اینڈ سنز کے معیاری ${categoryName} کے ڈیزائن دریافت کریں۔ حسب ضرورت CNC ووڈ کارونگ اور لکڑی کے کام کے لیے رابطہ کریں۔`
        : `Custom CNC carved ${categoryName.toLowerCase()} in Islamabad by Hussain & Sons. Explore ready-made and made-to-order woodwork designs built to your dimensions.`;


    const pageUrl = `${BASE_URL}/${locale}/products/${category}`;

    return {
        title: {
            absolute: title,
        },
        description,
        alternates: {
            canonical: pageUrl,
            languages: {
                en: `${BASE_URL}/en/products/${category}`,
                ur: `${BASE_URL}/ur/products/${category}`,
            },
        },
        openGraph: {
            title,
            description,
            url: pageUrl,
            siteName: "Hussain & Sons",
            type: "website",
            locale: isUrdu ? "ur_PK" : "en_US",
            alternateLocale: isUrdu ? ["en_US"] : ["ur_PK"],
        },
    };
}

export default async function CategoryPage({
    params,
}: CategoryPageProps) {
    const { locale, category } = await params;

    const categoryExists = CATEGORIES.some(
        (cat) => cat.id === category
    );

    if (!categoryExists) {
        notFound();
    }

    const t = getContent(locale);

    return (
        <ProductsPage
            locale={locale}
            t={t}
            initialCategory={category}
        />
    );
}
