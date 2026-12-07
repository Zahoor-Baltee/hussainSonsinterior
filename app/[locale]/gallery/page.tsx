
import type { Metadata } from "next";
import { getContent } from "@/lib/i18n";
import { Locale } from "@/config/locales";
import GalleryPage from "@/components/gallery/GalleryPage";

type GalleryRouteProps = {
    params: Promise<{
        locale: Locale;
    }>;
};

const BASE_URL = "https://www.hnscarving.com";

export async function generateMetadata({
    params,
}: GalleryRouteProps): Promise<Metadata> {
    const { locale } = await params;

    const isUrdu = locale === "ur";

    const title = isUrdu
        ? "لکڑی کے کام کی گیلری | حسین اینڈ سنز"
        : "Wood Carving & CNC Projects Gallery | Hussain & Sons";

    const description = isUrdu
        ? "حسین اینڈ سنز کے لکڑی کے دروازوں، آئینے کے فریم، آرائشی پینلز اور CNC ووڈ کارونگ کے نمونے دیکھیں۔"
        : "Explore the Hussain & Sons gallery featuring CNC wood carving, wooden doors, mirror frames, decorative panels and architectural woodwork projects.";

    const pageUrl = `${BASE_URL}/${locale}/gallery`;

    return {
        title: {
            absolute: title,
        },
        description,
        alternates: {
            canonical: pageUrl,
            languages: {
                en: `${BASE_URL}/en/gallery`,
                ur: `${BASE_URL}/ur/gallery`,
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

export default async function GalleryRoute({
    params,
}: GalleryRouteProps) {
    const { locale } = await params;

    const t = getContent(locale);

    return (
        <GalleryPage
            locale={locale}
            t={t}
        />
    );
}
