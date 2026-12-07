
import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/constant";

const BASE_URL = "https://www.hnscarving.com";

const routes = [
    "/",
    "/products",
    "/products/mirror-frames",
    "/products/wall-clocks",
    "/products/wooden-doors",
    "/products/wooden-windows",
    "/products/ceiling-designs",
    "/products/decorative-panels",
    "/custom",
    "/gallery",
    "/about",
    "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
    // Static pages
    const staticPages = routes.flatMap((route) => {
        const englishUrl = `${BASE_URL}/en${route}`;
        const urduUrl = `${BASE_URL}/ur${route}`;

        const languages = {
            en: englishUrl,
            ur: urduUrl,
        };

        return [
            {
                url: englishUrl,
                alternates: { languages },
            },
            {
                url: urduUrl,
                alternates: { languages },
            },
        ];
    });

    // Dynamic product detail pages
    const productPages = PRODUCTS.flatMap((product) => {
        const englishUrl = `${BASE_URL}/en/products/item/${product.params}`;
        const urduUrl = `${BASE_URL}/ur/products/item/${product.params}`;

        const languages = {
            en: englishUrl,
            ur: urduUrl,
        };

        return [
            {
                url: englishUrl,
                alternates: { languages },
            },
            {
                url: urduUrl,
                alternates: { languages },
            },
        ];
    });

    return [...staticPages, ...productPages];
}
