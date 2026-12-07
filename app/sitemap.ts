
import type { MetadataRoute } from "next";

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
    return routes.flatMap((route) => {
        const englishUrl = `${BASE_URL}/en${route}`;
        const urduUrl = `${BASE_URL}/ur${route}`;

        const languages = {
            en: englishUrl,
            ur: urduUrl,
        };

        return [
            {
                url: englishUrl,
                alternates: {
                    languages,
                },
            },
            {
                url: urduUrl,
                alternates: {
                    languages,
                },
            },
        ];
    });
}
