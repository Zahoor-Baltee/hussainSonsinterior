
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
        ? "اسلام آباد میں حسب ضرورت CNC ووڈ کارونگ اور جالی کٹنگ | حسین اینڈ سنز"
        : "Custom CNC Woodwork, 2D Jali Cutting & 3D Carving in Islamabad | Hussain & Sons";

    const description = isUrdu
        ? "اسلام آباد میں اپنی ڈرائنگ یا ڈیزائن کے مطابق حسب ضرورت لکڑی کے دروازے، 2D جالی کٹنگ، 3D ریلیف کارونگ، پینلز اور چھتوں کے ڈیزائن تیار کروائیں۔"
        : "Order custom CNC wood carving, 2D jali cutting, 3D relief carving, wooden doors, wall panels, and ceiling designs in Islamabad. Upload your DXF, DWG, AI, or PDF files for a quote.";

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
