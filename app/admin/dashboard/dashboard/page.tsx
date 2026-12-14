"use client"


import AdminContactMessagesView from "@/components/admin/AdminContactMessagesView";
import AdminDashboardOverview from "@/components/admin/AdminDashboardOverview";
import AdminOrdersView from "@/components/admin/AdminOrdersView";
import { LayoutDashboard, LogOut, MessageSquare, ShoppingBag } from "lucide-react";
import { useState } from "react";
const INITIAL_ORDERS = [
    {
        id: 'ORD-2048',
        client: 'Elena Rostova',
        email: 'elena@rostova-arch.it',
        type: 'Custom CNC',
        item: 'Parametric Acoustic Wall Panel (14 m²)',
        wood: 'American Black Walnut',
        dimensions: '4200 x 3300 x 35 mm',
        total: '$5,880',
        status: 'In CNC Milling',
        date: '2026-12-12'
    },
    {
        id: 'ORD-2047',
        client: 'Marcus Vance',
        email: 'mvance@vancebuilders.com',
        type: 'Ready-Made',
        item: 'Grand Islamic Lattice Door (Double)',
        wood: 'Burmese Teak',
        dimensions: '1800 x 2400 x 55 mm',
        total: '$2,850',
        status: 'Hand Finishing',
        date: '2026-12-10'
    },
    {
        id: 'ORD-2046',
        client: 'Sarah Al-Hassan',
        email: 'sarah.h@designstudio.ae',
        type: 'Custom Scale',
        item: 'Nordic Radial Oak Mirror Frame',
        wood: 'White Oak',
        dimensions: '1150 x 1150 x 40 mm',
        total: '$820',
        status: 'CAD Review',
        date: '2026-12-14'
    },
    {
        id: 'ORD-2045',
        client: 'Atelier Nord GmbH',
        email: 'procurement@atelier-nord.de',
        type: 'Ready-Made',
        item: 'Chronos 3D Carved Wall Clock (x4)',
        wood: 'American Walnut',
        dimensions: '600 x 600 x 40 mm',
        total: '$1,520',
        status: 'Completed',
        date: '2026-12-05'
    }
];

const INITIAL_MESSAGES = [
    {
        id: 'MSG-904',
        sender: 'Tariq Mahmood',
        email: 'tariq.m@archplan.pk',
        phone: '+92 300 5550192',
        subject: 'Bespoke Mosque Mihrab & Mashrabiya Screen Inquiry',
        message: 'We are finalizing interior elevations for a contemporary prayer hall in Islamabad and need a 6-meter tall cedar mashrabiya lattice screen. Can we share our DWG files for toolpath feasibility?',
        date: '2 hours ago',
        unread: true
    },
    {
        id: 'MSG-903',
        sender: 'Claire Beaumont',
        email: 'c.beaumont@lumiere-interiors.fr',
        phone: '+33 1 42 68 55 10',
        subject: 'Trade Sample Box & Fire-Retardant Finish Specs',
        message: 'Hello TimberCraft team, we would like to order a hardwood sample kit (Walnut, Steamed Beech, Oak) with Class-B fire-retardant matte clear coat certifications for a boutique hotel lobby.',
        date: 'Yesterday',
        unread: true
    },
    {
        id: 'MSG-902',
        sender: 'Henrik Lindqvist',
        email: 'henrik@lindqvist-bygg.se',
        phone: '+46 8 555 23 11',
        subject: 'Custom Dimensions for Octagonal Heritage Ceiling Rose',
        message: 'Is it possible to scale the Octagonal Heritage Ceiling Rose down to 1100mm diameter with a central 80mm aperture for pendant suspension wiring?',
        date: 'Dec 11, 2026',
        unread: false
    }
];
function page() {
    const [adminActiveTab, setAdminActiveTab] = useState('dashboard'); // 'dashboard' | 'orders' | 'messages'
    const [adminOrders, setAdminOrders] = useState(INITIAL_ORDERS);
    const [adminMessages, setAdminMessages] = useState(INITIAL_MESSAGES);

    const handleUpdateOrderStatus = (orderId: string, newStatus: string) => {
        setAdminOrders(prev =>
            prev.map(o => (o.id === orderId ? { ...o, status: newStatus } : o))
        );
    };

    const handleToggleMessageRead = (msgId: string, unreadState: any) => {
        setAdminMessages(prev =>
            prev.map(m => (m.id === msgId ? { ...m, unread: unreadState } : m))
        );
    };
    return (
        <main className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-background text-foreground transition-colors">
            <div className="flex flex-col lg:flex-row gap-8 min-h-[70vh]">

                {/* Left Sidebar Navigation */}
                <aside className="lg:w-64 shrink-0">
                    <div className="rounded-sm border p-4 flex flex-col justify-between h-full bg-surface border-border shadow-sm">
                        <div className="space-y-6">

                            {/* Admin Identity Header */}
                            <div className="pb-4 border-b border-border">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-primary block">
                                    Studio Console
                                </span>

                                <div className="font-serif text-base font-bold mt-0.5 truncate text-foreground">
                                    {'admin@cncwoodwork.com'}
                                </div>
                            </div>

                            {/* Primary Navigation Options */}
                            <nav aria-label="Admin Sidebar" className="space-y-1.5">
                                {[
                                    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                                    { id: 'orders', label: 'Orders', icon: ShoppingBag, badge: adminOrders.length },
                                    { id: 'messages', label: 'Contact Messages', icon: MessageSquare, badge: adminMessages.filter(m => m.unread).length }
                                ].map((item) => {
                                    const Icon = item.icon;
                                    const isActive = adminActiveTab === item.id;

                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => setAdminActiveTab(item.id)}
                                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-sm text-xs font-semibold transition-colors ${isActive
                                                ? 'bg-primary text-primary-foreground shadow-sm'
                                                : 'text-foreground hover:bg-surface-secondary'
                                                }`}
                                        >
                                            <span className="flex items-center gap-2.5">
                                                <Icon className="w-4 h-4" />
                                                {item.label}
                                            </span>

                                            {item.badge !== undefined && item.badge > 0 && (
                                                <span
                                                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-xs ${isActive
                                                        ? 'bg-primary-foreground/20 text-primary-foreground'
                                                        : 'bg-primary/15 text-primary'
                                                        }`}
                                                >
                                                    {item.badge}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>

                        {/* Sign Out Footer Action */}
                        <div className="pt-6 mt-6 border-t border-border">
                            <button
                                onClick={() => {
                                    // setCurrentPage('admin-login');
                                }}
                                className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-sm border border-border text-foreground hover:bg-surface-secondary text-xs font-semibold transition-colors"
                            >
                                <LogOut className="w-3.5 h-3.5" /> Sign Out
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Right Main Workspace Content */}
                <section className="flex-1 min-w-0">
                    {adminActiveTab === 'dashboard' && (
                        <AdminDashboardOverview
                            orders={adminOrders}
                            messages={adminMessages}
                            onNavigateTab={setAdminActiveTab}
                        />
                    )}

                    {adminActiveTab === 'orders' && (
                        <AdminOrdersView
                            orders={adminOrders}
                            onUpdateStatus={handleUpdateOrderStatus}
                        />
                    )}

                    {adminActiveTab === 'messages' && (
                        <AdminContactMessagesView
                            messages={adminMessages}
                            onToggleRead={handleToggleMessageRead}
                        />
                    )}
                </section>

            </div>
        </main>
    )
}

export default page
