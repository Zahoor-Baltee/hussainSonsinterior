
import type { Metadata } from "next";
import ProductDetailPage from "@/components/products/ProductDetailPage";
import { Locale } from "@/config/locales";
import { PRODUCTS } from "@/data/constant";
import { getContent, isValidLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

type ProductDetailRouteProps = {
    params: Promise<{
        locale: string;
        id: string;
    }>;
};

const BASE_URL = "https://www.hnscarving.com";

export async function generateMetadata({
    params,
}: ProductDetailRouteProps): Promise<Metadata> {
    const { locale, id } = await params;

    if (!isValidLocale(locale)) {
        notFound();
    }

    const product = PRODUCTS.find(
        (prod) => prod.params === id
    );

    if (!product) {
        notFound();
    }

    const isUrdu = locale === "ur";
    const name = isUrdu ? product.nameUr : product.name;
    const description = isUrdu ? product.descUr : product.desc;

    const title = `${name.trim()} | Hussain & Sons`;

    return {
        title: {
            absolute: title,
        },
        description,

        alternates: {
            canonical: `${BASE_URL}/${locale}/products/item/${product.params}`,
            languages: {
                en: `${BASE_URL}/en/products/item/${product.params}`,
                ur: `${BASE_URL}/ur/products/item/${product.params}`,
            },
        },

        openGraph: {
            title,
            description,
            url: `${BASE_URL}/${locale}/products/item/${product.params}`,
            siteName: "Hussain & Sons",
            type: "website",
            locale: isUrdu ? "ur_PK" : "en_US",
        },
    };
}

export default async function ProductDetailRoute({
    params,
}: ProductDetailRouteProps) {
    const { locale, id } = await params;

    if (!isValidLocale(locale)) {
        notFound();
    }

    const product = PRODUCTS.find(
        (prod) => prod.params === id
    );

    if (!product) {
        notFound();
    }

    const t = getContent(locale);

    return (
        <ProductDetailPage
            locale={locale}
            product={product}
            t={t}
        />
    );
}
