import { useState } from "react";

interface AdminOrder {
    id: string;
    date: string;
    client: string;
    email: string;
    type: string;
    item: string;
    wood: string;
    dimensions: string;
    total: string;
    status: string;
}

interface AdminOrdersViewProps {
    orders: AdminOrder[];
    onUpdateStatus: (id: string, status: string) => void;
}

const AdminOrdersView = ({ orders, onUpdateStatus }: AdminOrdersViewProps) => {
    const [filterType, setFilterType] = useState('All');

    const visibleOrders = orders.filter(o => filterType === 'All' || o.type === filterType);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-primary">
                        Production & Dispatch
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-foreground">
                        Orders & Custom Builds
                    </h2>
                </div>

                {/* Filter Pills */}
                <div className="flex items-center gap-2">
                    {['All', 'Custom CNC', 'Ready-Made', 'Custom Scale'].map((type) => (
                        <button
                            key={type}
                            onClick={() => setFilterType(type)}
                            className={`text-xs px-3 py-1.5 rounded-sm font-medium transition-colors ${filterType === type
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-surface border border-border text-foreground hover:bg-surface-secondary'
                                }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Orders Table */}
            <div className="rounded-sm border overflow-hidden bg-surface border-border shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b text-[11px] font-mono uppercase tracking-wider bg-surface-secondary border-border text-muted">
                                <th className="py-3.5 px-4">Order ID</th>
                                <th className="py-3.5 px-4">Client</th>
                                <th className="py-3.5 px-4">Specification & Timber</th>
                                <th className="py-3.5 px-4">Dimensions</th>
                                <th className="py-3.5 px-4">Quote</th>
                                <th className="py-3.5 px-4">Production Stage</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border text-xs">
                            {visibleOrders.map((ord) => (
                                <tr
                                    key={ord.id}
                                    className="hover:bg-surface-secondary text-foreground"
                                >
                                    <td className="py-4 px-4 font-mono font-bold text-primary whitespace-nowrap">
                                        {ord.id}
                                        <span className="block text-[10px] font-normal text-muted">
                                            {ord.date}
                                        </span>
                                    </td>

                                    <td className="py-4 px-4">
                                        <div className="font-semibold">{ord.client}</div>
                                        <div className="text-[11px] text-muted">{ord.email}</div>
                                    </td>

                                    <td className="py-4 px-4">
                                        <span className="inline-block text-[10px] font-mono uppercase px-1.5 py-0.5 rounded-xs bg-primary/15 text-primary mb-1">
                                            {ord.type}
                                        </span>
                                        <div className="font-medium">{ord.item}</div>
                                        <div className="text-[11px] text-muted">
                                            Timber: {ord.wood}
                                        </div>
                                    </td>

                                    <td className="py-4 px-4 font-mono text-[11px] text-muted whitespace-nowrap">
                                        {ord.dimensions}
                                    </td>

                                    <td className="py-4 px-4 font-serif font-bold text-sm whitespace-nowrap">
                                        {ord.total}
                                    </td>

                                    <td className="py-4 px-4 whitespace-nowrap">
                                        <select
                                            value={ord.status}
                                            onChange={(e) => onUpdateStatus(ord.id, e.target.value)}
                                            className="text-xs font-medium px-2.5 py-1.5 rounded-sm border focus:outline-none focus:border-primary bg-surface-secondary border-border text-foreground"
                                        >
                                            <option value="CAD Review">CAD Review</option>
                                            <option value="In CNC Milling">In CNC Milling</option>
                                            <option value="Hand Finishing">Hand Finishing</option>
                                            <option value="Completed">Completed</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminOrdersView
