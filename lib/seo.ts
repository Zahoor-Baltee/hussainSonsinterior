
const BASE_URL = "https://www.hnscarving.com";

export function getBusinessJsonLd(locale: string) {
    const isUrdu = locale === "ur";

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "HomeAndConstructionBusiness",
                "@id": `${BASE_URL}/#business`,
                name: "Hussain & Sons",
                url: BASE_URL,
                logo: `${BASE_URL}/hs-logo-main.png`,
                image: `${BASE_URL}/hs-logo-main.png`,
                telephone: "+923155649733",
                priceRange: "PKR 0–100,000",
                description: isUrdu
                    ? "حسین اینڈ سنز معیاری سی این سی ووڈ کارونگ اور حسب ضرورت آرکیٹیکچرل لکڑی کے کام میں مہارت رکھتا ہے۔"
                    : "Hussain & Sons specializes in CNC wood carving and custom architectural woodworking.",
                address: {
                    "@type": "PostalAddress",
                    streetAddress:
                        "Chak Shahzad / New Mall / Kuri Road, near Madni Masjid",
                    addressLocality: "Islamabad",
                    postalCode: "45570",
                    addressCountry: "PK",
                },
                knowsAbout: [
                    "CNC Wood Carving",
                    "Architectural Woodwork",
                    "Custom Wooden Doors",
                    "Wooden Mirror Frames",
                    "Decorative Wall Panels",
                    "Wooden Ceiling Designs",
                    "Wooden Windows",
                ],
            },
            {
                "@type": "WebSite",
                "@id": `${BASE_URL}/#website`,
                name: "Hussain & Sons",
                url: BASE_URL,
                inLanguage: isUrdu ? "ur-PK" : "en-US",
                publisher: {
                    "@id": `${BASE_URL}/#business`,
                },
            },
        ],
    };
}

/**
 * Safely serialize JSON-LD for insertion into a script element.
 */
export function serializeJsonLd(data: unknown): string {
    return JSON.stringify(data).replace(
        /[<>&\u2028\u2029]/g,
        (char) => {
            const escapes: Record<string, string> = {
                "<": "\\u003c",
                ">": "\\u003e",
                "&": "\\u0026",
                "\u2028": "\\u2028",
                "\u2029": "\\u2029",
            };

            return escapes[char];
        }
    );
}

export function getProductJsonLd(
    product: {
        id: string;
        params: string;
        name: string;
        nameUr: string;
        category: string;
        wood: string;
        woodUr: string;
        desc: string;
        descUr: string;
        image: string;
    },
    locale: string
) {
    const isUrdu = locale === "ur";
    const name = isUrdu ? product.nameUr : product.name;
    const description = isUrdu ? product.descUr : product.desc;
    const material = (isUrdu ? product.woodUr : product.wood).trim();
    const url = `${BASE_URL}/${locale}/products/item/${product.params}`;
    const imageUrl = `${BASE_URL}/portfolio/${product.image}`; // verify folder path

    return {
        "@context": "https://schema.org",
        "@type": "Product",
        name: name.trim(),
        description,
        sku: product.id,
        category: product.category,
        material,
        image: [imageUrl],
        url,
        brand: {
            "@type": "Brand",
            name: "Hussain & Sons",
        },
        manufacturer: {
            "@id": `${BASE_URL}/#business`,
        },
    };
}
