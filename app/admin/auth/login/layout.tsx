
import { Roboto } from "next/font/google";
import "../../../globals.css";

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




export default async function AdminLayout({
    children,
}: LayoutProps) {

    return (
        <html
            lang="en"
            className={`${roboto.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                {children}
            </body>
        </html>
    );
}
