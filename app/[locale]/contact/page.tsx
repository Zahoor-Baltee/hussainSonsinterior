
import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";
import { Locale } from "@/config/locales";
import { getContent } from "@/lib/i18n";

type ContactRouteProps = {
    params: Promise<{ locale: Locale }>;
};

const BASE_URL = "https://www.hnscarving.com";

export async function generateMetadata({
    params,
}: ContactRouteProps): Promise<Metadata> {
    const { locale } = await params;

    const isUrdu = locale === "ur";

    const title = isUrdu
        ? "رابطہ کریں | حسین اینڈ سنز"
        : "Contact Us | Hussain & Sons Wood Carving";

    const description = isUrdu
        ? "حسین اینڈ سنز سے اپنے حسب ضرورت CNC ووڈ کارونگ، لکڑی کے دروازوں، آرائشی پینلز اور دیگر منصوبوں کے بارے میں رابطہ کریں۔"
        : "Contact Hussain & Sons to discuss custom CNC wood carving, wooden doors, decorative panels and architectural woodworking projects.";

    const pageUrl = `${BASE_URL}/${locale}/contact`;

    return {
        title: {
            absolute: title,
        },
        description,
        alternates: {
            canonical: pageUrl,
            languages: {
                en: `${BASE_URL}/en/contact`,
                ur: `${BASE_URL}/ur/contact`,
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

export default async function ContactRoute({ params }: ContactRouteProps) {
    const { locale } = await params;
    const t = getContent(locale);

    return <ContactPage locale={locale} t={t} />;
}
