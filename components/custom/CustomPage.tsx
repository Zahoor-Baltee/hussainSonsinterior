"use client";
import { CUSTOM_WORKFLOW, PRODUCTS } from "@/data/constant";
import { Sliders } from "lucide-react";
import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { supabase } from "@/lib/supabase";
import Alert from "../Alert";
type CustomPageProps = {
    locale: string;
    t: any;
    product?: string;
    category?: string
};
type AlertState = {
    type: "success" | "danger" | "info";
    message: string;
};
export default function CustomPage({
    locale,
    t,
    product,
    category
}: CustomPageProps) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [alert, setAlert] = useState<AlertState | null>(null);


    const hasProductAndCategory =
        Boolean(product?.trim()) && Boolean(category?.trim());
    const productName = PRODUCTS.find(
        (prod) => prod.params === product
    );

    const BUCKET_NAME = "project-drawings";
    const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
    const ALLOWED_EXTENSIONS = ["dxf", "dwg", "ai", "pdf", "jpg", "jpeg", "png"];
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = e.currentTarget;

        try {
            setIsLoading(true);

            const formData = new FormData(form);

            const customerName = ((formData.get("name") as string) || "").trim();
            const email = ((formData.get("email") as string) || "").trim();
            const phone = ((formData.get("phone") as string) || "").trim();
            const shippingAddress = (
                (formData.get("shipping_address") as string) ||
                (formData.get("address") as string) ||
                ""
            ).trim();
            const notes = ((formData.get("notes") as string) || "").trim();

            // --------------------------------------------------
            // PRODUCT + CATEGORY FLOW
            // --------------------------------------------------
            if (hasProductAndCategory) {
                const { error: dbError } = await supabase
                    .from("orders")
                    .insert([
                        {
                            customer_name: customerName,
                            email,
                            phone,
                            shipping_address: shippingAddress || "Not provided",
                            project_category: category || "Product Order",
                            target_wood_species: product || "Standard",
                            project_notes: notes || null,
                            sketch_file_path: null,
                            sketch_file_name: null,
                        },
                    ]);

                if (dbError) {
                    throw new Error(dbError.message);
                }

                setAlert({
                    type: "success",
                    message: "Your order request has been submitted successfully.",
                });
                form.reset();
                return;
            }

            // --------------------------------------------------
            // CUSTOM PROJECT FLOW (.DXF, .DWG, .AI, .PDF)
            // --------------------------------------------------
            const targetWoodSpecies = (
                (formData.get("targetWoodSpecies") as string) || ""
            ).trim();
            const projectCategory = (
                (formData.get("projectCategory") as string) || ""
            ).trim();
            const file = formData.get("uploadDrawings") as File | null;

            let sketchFilePath: string | null = null;
            let sketchFileName: string | null = null;

            if (file && file.size > 0) {
                const fileExtension =
                    file.name.split(".").pop()?.toLowerCase() || "";

                if (file.size > MAX_FILE_SIZE_BYTES) {
                    setAlert({
                        type: "danger",
                        message: "File size must be less than 10 MB.",
                    });
                    return;
                }

                if (!ALLOWED_EXTENSIONS.includes(fileExtension)) {
                    setAlert({
                        type: "danger",
                        message:
                            "Only .DXF, .DWG, .AI, and .PDF files are allowed.",
                    });
                    return;
                }

                const uniqueFileName = `${crypto.randomUUID()}.${fileExtension}`;
                const filePath = `requests/${uniqueFileName}`;

                const { error: uploadError } = await supabase.storage
                    .from(BUCKET_NAME)
                    .upload(filePath, file, {
                        cacheControl: "3600",
                        upsert: false,
                        contentType: file.type || "application/octet-stream",
                    });

                if (uploadError) {
                    throw new Error(`File upload failed: ${uploadError.message}`);
                }

                sketchFilePath = filePath;
                sketchFileName = file.name;
            }

            const { error: orderError } = await supabase
                .from("orders")
                .insert([
                    {
                        customer_name: customerName,
                        email,
                        phone,
                        shipping_address: shippingAddress || "Not provided",
                        project_category: projectCategory,
                        target_wood_species: targetWoodSpecies,
                        project_notes: notes || null,
                        sketch_file_path: sketchFilePath,
                        sketch_file_name: sketchFileName,
                    },
                ]);

            if (orderError) {
                throw new Error(orderError.message);
            }

            setAlert({
                type: "success",
                message:
                    "Your woodworking request has been submitted successfully.",
            });

            form.reset();
            setSelectedFile(null);
        } catch (error) {
            console.error("Error submitting order form:", error);

            setAlert({
                type: "danger",
                message:
                    error instanceof Error
                        ? error.message
                        : "Something went wrong. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
    };
    return (
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-background text-foreground transition-colors overflow-x-hidden">
            <div className="max-w-3xl mb-12">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {t.customStudioTag}
                </span>

                <h1 className="font-serif text-3xl sm:text-4xl font-bold mt-1 text-foreground">
                    {t.customWoodworkTitle}
                </h1>

                <p className="text-sm mt-3 leading-relaxed text-muted">
                    {t.customStudioDescription}
                </p>
            </div>

            {/* Workflow Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                {CUSTOM_WORKFLOW.map((workflow) => (
                    <div
                        key={workflow.id}
                        className="p-6 rounded-sm border bg-surface border-border shadow-sm"
                    >
                        <span className="text-2xl font-serif font-bold text-accent block mb-2">
                            {workflow.num}
                        </span>

                        <h3 className="font-serif text-lg font-bold mb-2 text-foreground">
                            {locale === "ur"
                                ? workflow.titleUr
                                : workflow.title}
                        </h3>

                        <p className="text-xs leading-relaxed text-muted">
                            {locale === "ur"
                                ? workflow.descUr
                                : workflow.desc}
                        </p>
                    </div>
                ))}
            </div>

            {/* Quote Tool */}
            <div className="w-full min-w-0 p-4 sm:p-8 lg:p-12 rounded-sm border bg-surface border-border shadow-xl">
                <h2 className="font-serif text-2xl font-bold mb-6 text-foreground">
                    {t.quoteHeader}
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 min-w-0">


                        <div>
                            <label className="block text-xs font-semibold mb-1 text-foreground">
                                {t.yourName}
                            </label>

                            <input
                                type="text"
                                name="name"
                                required
                                className="w-full min-w-0 text-xs p-3 rounded-sm border bg-surface border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                            />
                        </div>


                        <div>
                            <label className="block text-xs font-semibold mb-1 text-foreground">
                                {t.emailAddress}
                            </label>

                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full min-w-0 text-xs p-3 rounded-sm border bg-surface border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold mb-1 text-foreground">
                                {t.phone}
                            </label>

                            <input
                                type="tel"
                                name="phone"
                                required
                                className="w-full min-w-0  text-xs p-3 rounded-sm border bg-surface border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                            />
                        </div>
                        {/* Project Category */}
                        {!hasProductAndCategory && (
                            <>
                                {/* Project Category */}
                                <div>
                                    <label className="block text-xs font-semibold mb-2 text-foreground">
                                        {t.projectCategory}
                                    </label>

                                    <select
                                        name="projectCategory"
                                        required
                                        className="w-full min-w-0 text-xs p-3 rounded-sm border bg-surface border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                    >
                                        <option>{t.customCeilingPanels}</option>
                                        <option>{t.bespokeCarvedDoors}</option>
                                        <option>{t.parametricWallPanelling}</option>
                                        <option>{t.customFretwork}</option>
                                        <option>{t.largeMirrorFrame}</option>
                                    </select>
                                </div>

                                {/* Wood Species */}
                                <div>
                                    <label className="block text-xs font-semibold mb-2 text-foreground">
                                        {t.targetWoodSpecies}
                                    </label>

                                    <select
                                        name="targetWoodSpecies"
                                        required
                                        className="w-full min-w-0 text-xs p-3 rounded-sm border bg-surface border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                    >
                                        <option>{t.americanBlackWalnut}</option>
                                        <option>{t.whiteOak}</option>
                                        <option>{t.burmeseTeak}</option>
                                        <option>{t.europeanAsh}</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold mb-1 text-foreground">
                                        {t.address}
                                    </label>

                                    <input
                                        type="text"
                                        name="address"
                                        required
                                        className="w-full min-w-0  text-xs p-3 rounded-sm border bg-surface border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                    />
                                </div>
                            </>
                        )}
                    </div>
                    {/* Project Notes */}

                    <div>
                        <label className="block text-xs font-semibold mb-1">
                            {t.projectNotes}
                        </label>

                        <textarea
                            rows={3}
                            placeholder={t.projectNotesPlaceholder}
                            name="notes"
                            required
                            defaultValue={
                                hasProductAndCategory
                                    ? locale === "en"
                                        ? `I am interested in having a custom ${productName?.name} made in the ${category} category. Please provide more details about the available options, pricing, and estimated completion time.`
                                        : `مجھے ${category} کیٹیگری میں ${productName?.nameUr} اپنی ضرورت کے مطابق تیار کروانے میں دلچسپی ہے۔ براہِ کرم دستیاب آپشنز، قیمت اور متوقع تکمیل کے وقت کے بارے میں مزید معلومات فراہم کریں۔`
                                    : undefined
                            }
                            className="w-full min-w-0 text-xs p-3 rounded-sm border bg-surface border-border text-foreground"
                        />
                    </div>
                    {/* File Upload */}
                    {!hasProductAndCategory && (
                        <div>
                            <label className="block text-xs font-semibold mb-2 text-foreground">
                                {t.uploadSketch}
                            </label>

                            <label className="w-full min-w-0 border-2 border-dashed p-4 sm:p-8 text-center rounded-sm cursor-pointer border-border hover:border-primary block transition-colors overflow-hidden">
                                <Sliders className="w-8 h-8 text-accent mx-auto mb-2" />

                                <span className="block w-full min-w-0 px-2 text-xs font-semibold text-foreground truncate">
                                    {selectedFile
                                        ? `Selected: ${selectedFile.name}`
                                        : t.uploadDrawings}
                                </span>

                                <span className="text-[10px] text-muted-foreground mt-1 block">
                                    {selectedFile
                                        ? `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB`
                                        : t.maximumFileSize}
                                </span>

                                <input
                                    name="uploadDrawings"
                                    required
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.pdf"
                                    className="hidden"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0] || null;
                                        setSelectedFile(file);
                                    }}
                                />
                            </label>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="bg-primary hover:bg-accent text-primary-foreground text-xs font-semibold uppercase tracking-wider px-8 py-3.5 rounded-sm transition-colors"
                    >
                        {isLoading ? t.loading : t.submitCustomSpecification}
                    </button>
                </form>
            </div>
            <Alert
                open={!!alert}
                type={alert?.type}
                message={alert?.message ?? ""}
                onClose={() => setAlert(null)}
            />
        </main>
    );
}