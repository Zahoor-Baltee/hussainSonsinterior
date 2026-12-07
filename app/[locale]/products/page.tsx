
import type { Metadata } from "next";
import ProductsPage from "@/components/products/ProductsPage";
import { Locale } from "@/config/locales";
import { getContent } from "@/lib/i18n";

type ProductsRouteProps = {
    params: Promise<{
        locale: Locale;
    }>;
};

const BASE_URL = "https://www.hnscarving.com";

export async function generateMetadata({
    params,
}: ProductsRouteProps): Promise<Metadata> {
    const { locale } = await params;

    const isUrdu = locale === "ur";

    const title = isUrdu
        ? "لکڑی کی مصنوعات اور CNC ڈیزائن | حسین اینڈ سنز"
        : "Wooden Products & CNC Designs | Hussain & Sons";

    const description = isUrdu
        ? "حسین اینڈ سنز کے لکڑی کے دروازے، آئینے کے فریم، وال کلاک، کھڑکیاں اور آرائشی پینلز کے کلیکشن دریافت کریں۔"
        : "Explore Hussain & Sons' collection of CNC wooden doors, mirror frames, wall clocks, wooden windows, ceiling designs and decorative panels.";

    const pageUrl = `${BASE_URL}/${locale}/products`;

    return {
        title: {
            absolute: title,
        },
        description,
        alternates: {
            canonical: pageUrl,
            languages: {
                en: `${BASE_URL}/en/products`,
                ur: `${BASE_URL}/ur/products`,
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

export default async function ProductsRoute({
    params,
}: ProductsRouteProps) {
    const { locale } = await params;

    const t = getContent(locale);

    return (
        <ProductsPage
            locale={locale}
            t={t}
        />
    );
}
