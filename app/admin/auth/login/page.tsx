"use client"
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Eye, EyeOff, Lock, LogOut, Mail, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useRouter } from "next/navigation";
import { useState } from 'react';

function page() {
    // Admin Login State
    const [adminEmail, setAdminEmail] = useState('');
    const [adminPassword, setAdminPassword] = useState('');
    const [showAdminPassword, setShowAdminPassword] = useState(false);
    const [adminError, setAdminError] = useState('');
    const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
    const router = useRouter();
    const handleAdminLogin = async (e: any) => {
        e.preventDefault();
        setAdminError('');
        if (!adminEmail.trim() || !adminPassword.trim()) {
            setAdminError('Please enter both administrative email and password.');
            return;
        }
        if (adminPassword.length < 6) {
            setAdminError('Invalid credentials. Password must be at least 6 characters.');
            return;
        }
        try {
            await handleLogin(adminEmail, adminPassword);
            router.replace("/admin/dashboard/dashboard");
        } catch (error) {
            setAdminError(
                error instanceof Error ? error.message : "Login failed. Please try again."
            );
        }

    };

    const handleLogin = async (email: string, password: string) => {
        const supabase = createClient();

        const { data, error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
        });

        if (error || !data.user) {
            throw new Error(error?.message || "Invalid login credentials.");
        }

        const { data: adminRow, error: adminError } = await supabase
            .from("admin_users")
            .select("id, role")
            .eq("id", data.user.id)
            .single();

        if (adminError || !adminRow) {
            await supabase.auth.signOut();
            throw new Error("This account is not authorized as an admin.");
        }

        return data.user;
    };
    return (
        <main className="min-h-[75vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 bg-background text-foreground transition-colors">
            <div className="w-full max-w-md">

                {/* Back Link */}
                <button
                    // onClick={() => { setCurrentPage('home'); setAdminError(''); }}
                    className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary mb-6 transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Studio
                </button>

                <div className="rounded-sm border overflow-hidden transition-all bg-surface border-border shadow-2xl">

                    {/* Top Decorative CNC Header Strip */}
                    <div className="h-24 relative overflow-hidden border-b border-border">
                        {/* <CNCWoodGraphic pattern="lattice" dark={true} className="rounded-none" /> */}
                        <div className="absolute inset-0 bg-foreground/90 flex items-center px-8">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-sm bg-primary text-primary-foreground flex items-center justify-center shadow">
                                    <Lock className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="text-[10px] font-mono uppercase tracking-widest text-accent block">
                                        Restricted Access
                                    </span>
                                    <h1 className="font-serif text-lg font-bold text-background tracking-tight">
                                        Hussain & Sons Admin Portal
                                    </h1>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8">
                        {isAdminAuthenticated ? (
                            <div className="text-center space-y-5 py-4">
                                <div className="w-12 h-12 rounded-full bg-success/15 text-success flex items-center justify-center mx-auto">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>

                                <div>
                                    <h2 className="font-serif text-xl font-bold text-foreground">
                                        Session Authenticated
                                    </h2>
                                    <p className="text-xs text-muted-foreground mt-1 font-mono">
                                        {adminEmail}
                                    </p>
                                </div>

                                <p className="text-xs leading-relaxed text-muted">
                                    Administrative access verified. You can now manage custom CAD inquiries, ready-made catalog specs, and mill production queues.
                                </p>

                                <div className="pt-2 flex flex-col gap-2.5">
                                    <button
                                        // onClick={() => setCurrentPage('products')}
                                        className="w-full bg-primary hover:bg-accent text-primary-foreground text-xs font-semibold uppercase tracking-wider py-3 rounded-sm transition-colors"
                                    >
                                        Manage Product Catalog
                                    </button>

                                    <button
                                        onClick={() => {
                                            setIsAdminAuthenticated(false);
                                            setAdminPassword('');
                                        }}
                                        className="w-full border border-border hover:bg-surface-secondary text-foreground text-xs font-semibold uppercase tracking-wider py-2.5 rounded-sm flex items-center justify-center gap-1.5 transition-colors"
                                    >
                                        <LogOut className="w-3.5 h-3.5" /> Sign Out
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleAdminLogin} className="space-y-5" noValidate>
                                <div className="space-y-1">
                                    <h2 className="font-serif text-xl font-bold text-foreground">
                                        Administrator Sign In
                                    </h2>
                                    <p className="text-xs text-muted">
                                        Enter your authorized studio credentials to access mill operations.
                                    </p>
                                </div>

                                {adminError && (
                                    <div className="p-3 rounded-sm border border-danger/40 bg-danger/10 text-danger text-xs flex items-start gap-2">
                                        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                                        <span>{adminError}</span>
                                    </div>
                                )}

                                {/* Email Input */}
                                <div>
                                    <label htmlFor="admin-email" className="block text-xs font-semibold mb-1.5 text-foreground">
                                        Admin Email Address
                                    </label>

                                    <div className="relative">
                                        <Mail className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />

                                        <input
                                            id="admin-email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            placeholder="admin@cncwoodwork.com"
                                            value={adminEmail}
                                            onChange={(e) => setAdminEmail(e.target.value)}
                                            className="w-full text-xs pl-9 pr-3 py-3 rounded-sm border focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-surface-secondary border-border text-foreground placeholder:text-muted-foreground"
                                        />
                                    </div>
                                </div>

                                {/* Password Input */}
                                <div>
                                    <label htmlFor="admin-password" className="block text-xs font-semibold mb-1.5 text-foreground">
                                        Password
                                    </label>

                                    <div className="relative">
                                        <Lock className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />

                                        <input
                                            id="admin-password"
                                            type={showAdminPassword ? 'text' : 'password'}
                                            required
                                            autoComplete="current-password"
                                            placeholder="••••••••••••"
                                            value={adminPassword}
                                            onChange={(e) => setAdminPassword(e.target.value)}
                                            className="w-full text-xs pl-9 pr-10 py-3 rounded-sm border focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-surface-secondary border-border text-foreground placeholder:text-muted-foreground"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowAdminPassword(!showAdminPassword)}
                                            aria-label={showAdminPassword ? 'Hide password' : 'Show password'}
                                            className="absolute right-3 top-3 text-muted-foreground hover:text-primary transition-colors"
                                        >
                                            {showAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-primary hover:bg-accent text-primary-foreground text-xs font-semibold uppercase tracking-wider py-3.5 rounded-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
                                >
                                    <Lock className="w-3.5 h-3.5" />
                                    Authenticate Session
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </main>
    )
}

export default page
