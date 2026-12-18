import { MapPin, Phone, Mail } from "lucide-react";
import ContactForm from "./ContactForm";

type ContactPageProps = {
    locale: string;
    t: ReturnType<typeof import("@/lib/i18n").getContent>;
};

export default function ContactPage({ locale, t }: ContactPageProps) {
    const isUrdu = locale === "ur";
    const mapQuery = encodeURIComponent(
        "CNC Wood Carving, Chak Shahzad, New Mall, Kuri Road, Near Madni Masjid, Islamabad, Pakistan"
    );
    const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
    const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                {/* Info Side */}
                <div className="lg:col-span-5 space-y-6">
                    <span className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-500">
                        {t.getInTouch}
                    </span>

                    <h1 className="font-serif text-3xl sm:text-4xl font-bold">
                        {t.startYourWoodProject}
                    </h1>

                    <p className="text-sm leading-relaxed text-muted">
                        {t.contactDescription}
                    </p>

                    <div className="space-y-4 pt-4">

                        <div className="flex items-start gap-3 text-xs">
                            <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />

                            <div>
                                <span className="font-bold block">
                                    {t.studioAndMill}
                                </span>

                                <span className="text-muted">
                                    {t.studioAddress}
                                </span>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 text-xs">
                            <Phone className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />

                            <div>
                                <span className="font-bold block">
                                    {t.directPhone}
                                </span>

                                <span className="text-muted">
                                    {t.phoneNumber}
                                </span>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 text-xs">
                            <Mail className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />

                            <div>
                                <span className="font-bold block">
                                    {t.engineeringInquiries}
                                </span>

                                <span className="text-muted">
                                    {t.contactEmail}
                                </span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Contact Form */}
                <ContactForm t={t} />

            </div>

            {/* Workshop Location Map */}
            <section className="mt-16 pt-12 border-t border-border">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                    <div>
                        <h2 className="font-serif text-2xl font-bold">
                            {isUrdu
                                ? "اسلام آباد میں ہماری ورکشاپ کا مقام"
                                : "Find Our Workshop in Islamabad"}
                        </h2>
                        <p className="text-xs text-muted mt-1">
                            {t.studioAddress}
                        </p>
                    </div>

                    <a
                        href={mapLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-amber-600 hover:underline shrink-0"
                    >
                        {isUrdu ? "گوگل میپس میں کھولیں" : "Open in Google Maps"}
                    </a>
                </div>

                <div className="w-full h-[360px] sm:h-[420px] rounded-sm overflow-hidden border border-border bg-surface-secondary">
                    <iframe
                        src={mapEmbedUrl}
                        title={
                            isUrdu
                                ? "حسین اینڈ سنز سی این سی ووڈ کارونگ اسلام آباد کا نقشہ"
                                : "Hussain & Sons CNC Wood Carving location map in Islamabad"
                        }
                        className="w-full h-full border-0"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </section>
        </main>
    );
}