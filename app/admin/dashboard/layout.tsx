
import { Roboto } from "next/font/google";
import "../../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
const roboto = Roboto({
    variable: "--font-roboto",
    subsets: ["latin"],
});


type LayoutProps = {
    children: React.ReactNode;
    params: Promise<{
        locale: string;
    }>;
};



export default async function LocaleLayout({
    children,
}: LayoutProps) {

    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { data: admin } = await supabase
        .from("admin_users")
        .select("id, role")
        .eq("id", user.id)
        .maybeSingle();

    if (!admin) {
        redirect("/");
    }
    return (
        <html
            lang="en"
            className={`${roboto.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <Header locale="en" />
                <Breadcrumb locale="en" />
                {children}
                <Footer locale="en" />
            </body>
        </html>
    );
}
