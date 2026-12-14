import { ChevronRight, Compass, MessageSquare, ShoppingBag, Sliders } from "lucide-react";

type Order = {
    id: string | number;
    client: string;
    item: string;
    wood: string;
    status: string;
};

type Message = {
    id: string | number;
    unread?: boolean;
    sender: string;
    date: string;
    subject: string;
};

type AdminDashboardOverviewProps = {
    orders: Order[];
    messages: Message[];
    onNavigateTab: (tab: string) => void;
};

const AdminDashboardOverview = ({ orders, messages, onNavigateTab }: AdminDashboardOverviewProps) => {
    const unreadCount = messages.filter(m => m.unread).length;
    const activeOrdersCount = orders.filter(o => o.status !== 'Completed').length;

    return (
        <div className="space-y-8">
            <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-primary">
                    Mill Operations Telemetry
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-foreground">
                    Dashboard Overview
                </h2>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                    { label: 'Active Mill Orders', value: activeOrdersCount, sub: '2 in 5-axis routing', icon: ShoppingBag },
                    { label: 'Unread Inquiries', value: unreadCount, sub: 'Awaiting CAD review', icon: MessageSquare },
                    { label: 'Monthly Revenue', value: '$18,450', sub: '+14% vs last month', icon: Compass },
                    { label: 'Spindle Utilization', value: '86%', sub: 'Tolerance 0.05mm nominal', icon: Sliders }
                ].map((stat, idx) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={idx}
                            className="p-5 rounded-sm border transition-colors bg-surface border-border shadow-sm"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-medium text-muted">{stat.label}</span>
                                <div className="p-2 rounded-sm bg-primary/10 text-primary">
                                    <Icon className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="font-serif text-2xl font-bold text-foreground">
                                {stat.value}
                            </div>
                            <div className="text-[11px] text-muted mt-1">{stat.sub}</div>
                        </div>
                    );
                })}
            </div>

            {/* Split Activity Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Recent Orders Summary */}
                <div className="lg:col-span-7 p-6 rounded-sm border bg-surface border-border shadow-sm">
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                        <h3 className="font-serif text-lg font-bold text-foreground">
                            Recent Fabrication Queue
                        </h3>
                        <button
                            onClick={() => onNavigateTab('orders')}
                            className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
                        >
                            All Orders <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                    </div>

                    <div className="space-y-3">
                        {orders.slice(0, 3).map((ord) => (
                            <div
                                key={ord.id}
                                className="p-3.5 rounded-sm border flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-surface-secondary border-border"
                            >
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono text-xs font-bold text-primary">
                                            {ord.id}
                                        </span>
                                        <span className="text-xs font-semibold text-foreground">
                                            {ord.client}
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted mt-0.5">
                                        {ord.item} — {ord.wood}
                                    </p>
                                </div>

                                <span
                                    className={`text-[11px] font-mono px-2.5 py-1 rounded-xs w-fit font-semibold ${ord.status === 'Completed'
                                            ? 'bg-success/15 text-success'
                                            : 'bg-accent/15 text-accent'
                                        }`}
                                >
                                    {ord.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Contact Messages Summary */}
                <div className="lg:col-span-5 p-6 rounded-sm border bg-surface border-border shadow-sm">
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                        <h3 className="font-serif text-lg font-bold text-foreground">
                            Latest Inquiries
                        </h3>
                        <button
                            onClick={() => onNavigateTab('messages')}
                            className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
                        >
                            Inbox <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                    </div>

                    <div className="space-y-3">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                onClick={() => onNavigateTab('messages')}
                                className="p-3.5 rounded-sm border cursor-pointer transition-colors bg-surface-secondary border-border hover:border-primary/50"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold flex items-center gap-2 text-foreground">
                                        {msg.unread && (
                                            <span className="w-2 h-2 rounded-full bg-primary" />
                                        )}
                                        {msg.sender}
                                    </span>
                                    <span className="text-[10px] text-muted">{msg.date}</span>
                                </div>
                                <p className="text-xs text-muted line-clamp-1 mt-1">
                                    {msg.subject}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardOverview
