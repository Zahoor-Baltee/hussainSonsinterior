
import type { Metadata } from "next";
import { getContent } from "@/lib/i18n";
import { Locale } from "@/config/locales";
import CustomPage from "@/components/custom/CustomPage";

type CustomRouteProps = {
    params: Promise<{
        locale: Locale;
    }>;
    searchParams: Promise<{
        product?: string;
        category?: string;
    }>;
};

const BASE_URL = "https://www.hnscarving.com";

export async function generateMetadata({
    params,
}: CustomRouteProps): Promise<Metadata> {
    const { locale } = await params;

    const isUrdu = locale === "ur";

    const title = isUrdu
        ? "حسب ضرورت CNC ووڈ کارونگ | حسین اینڈ سنز"
        : "Custom CNC Wood Carving & Woodwork | Hussain & Sons";

    const description = isUrdu
        ? "اپنی ضروریات کے مطابق حسب ضرورت لکڑی کے دروازے، پینلز، چھتوں کے ڈیزائن اور آرائشی نقش و نگار تیار کروائیں۔"
        : "Request custom CNC wood carving, wooden doors, decorative wall panels, ceiling designs and architectural woodwork tailored to your project.";

    const pageUrl = `${BASE_URL}/${locale}/custom`;

    return {
        title: {
            absolute: title,
        },
        description,
        alternates: {
            canonical: pageUrl,
            languages: {
                en: `${BASE_URL}/en/custom`,
                ur: `${BASE_URL}/ur/custom`,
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

export default async function CustomRoute({
    params,
    searchParams,
}: CustomRouteProps) {
    const { locale } = await params;
    const { product, category } = await searchParams;

    const t = getContent(locale);

    return (
        <CustomPage
            locale={locale}
            t={t}
            product={product}
            category={category}
        />
    );
}
