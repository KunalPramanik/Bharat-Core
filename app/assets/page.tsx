"use client";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { NeonTable } from "@/components/ui/NeonTable";
import { NeonInput } from "@/components/ui/NeonInput";
import { Modal } from "@/components/ui/Modal";
import { Navbar } from "@/components/Navbar";
import { Laptop, Database, PenTool, CheckCircle, AlertTriangle, Plus, Filter, Search, Zap, Download as DownloadIcon } from "lucide-react";
import { useState } from "react";

export default function AssetsPage() {
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [viewMode, setViewMode] = useState<'registry' | 'diagnostics'>('registry');

    // Mock Data
    const accessData = [
        { id: "AST-2026-001", name: "MacBook Pro M3", type: "Hardware", location: "IT - Wing A", user: "Rajesh Kumar", status: "Active", value: "₹2,40,000" },
        { id: "AST-2026-002", name: "Oracle DB License", type: "Software", location: "Server Room", user: "System Admin", status: "Active", value: "₹15,00,000" },
        { id: "AST-2025-892", name: "ErgoChair Pro", type: "Furniture", location: "HR Cabin 4", user: "Priya Singh", status: "Repair", value: "₹25,000" },
        { id: "AST-2024-110", name: "Dell Precision 5000", type: "Hardware", location: "Dev Ops Lab", user: "Unassigned", status: "Decommissioned", value: "₹1,20,000" },
        { id: "AST-2026-005", name: "Cisco Switch L3", type: "Network", location: "Rack 42", user: "NetOps", status: "Active", value: "₹4,50,000" },
    ];

    const filteredData = accessData.filter(item =>
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const columns = [
        { header: "Asset ID", accessor: "id", className: "text-[#00BFFF]" },
        {
            header: "Name / Model", accessor: "name", render: (row: any) => (
                <div className="flex items-center gap-2">
                    {row.type === 'Hardware' ? <Laptop size={16} className="text-[#FF9933]" /> :
                        row.type === 'Software' ? <Database size={16} className="text-purple-400" /> :
                            <PenTool size={16} className="text-gray-400" />}
                    {row.name}
                </div>
            )
        },
        { header: "Type", accessor: "type" },
        { header: "Location (Dept)", accessor: "location" },
        { header: "Assigned To", accessor: "user" },
        { header: "Value (INR)", accessor: "value", className: "font-mono" },
        {
            header: "Status", accessor: "status", render: (row: any) => (
                <span className={`px-2 py-1 rounded text-xs uppercase font-bold border ${row.status === 'Active' ? 'border-[#138808] text-[#138808] bg-[#138808]/10' :
                    row.status === 'Repair' ? 'border-[#FF9933] text-[#FF9933] bg-[#FF9933]/10' :
                        'border-red-500 text-red-500 bg-red-500/10'
                    }`}>
                    {row.status}
                </span>
            )
        },
    ];

    return (
        <main className="min-h-screen bg-[#050511] p-6 pt-24 pb-20 relative overflow-hidden">

            {/* Header */}
            <header className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h1 className="text-4xl font-rajdhani font-bold text-white mb-2 flex items-center gap-3">
                        <Database className="text-[#00BFFF]" size={36} /> ASSET CORE
                    </h1>
                    <p className="text-white/60 font-outfit">
                        Authorized Registry for IT, Fixed & License Assets
                    </p>
                </div>
                <div className="flex gap-3">
                    <NeonButton variant="accent" onClick={() => setIsAddOpen(true)} className="flex items-center gap-2">
                        <Plus size={18} /> Add New Asset
                    </NeonButton>
                    <button className="px-4 py-3 border border-white/10 rounded-lg text-white/60 hover:bg-white/5">
                        <Filter size={18} />
                    </button>
                    <button className="px-4 py-3 border border-white/10 rounded-lg text-white/60 hover:bg-white/5">
                        <DownloadIcon size={18} />
                    </button>
                </div>
            </header>

            {/* Stats Overview */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[
                    { label: "Total Asset Value", value: "₹1.42 Cr", color: "text-[#138808]", icon: CheckCircle },
                    { label: "Active Assets", value: "1,240", color: "text-[#00BFFF]", icon: Laptop },
                    { label: "Pending Audit", value: "14", color: "text-[#FF9933]", icon: AlertTriangle },
                    { label: "Decommissioned", value: "52", color: "text-red-500", icon: Database },
                ].map((stat, i) => (
                    <GlassCard key={i} className="p-4 flex items-center gap-4">
                        <div className={`p-3 rounded-full bg-white/5 ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <div className="text-xs text-white/40 uppercase tracking-widest">{stat.label}</div>
                            <div className={`text-2xl font-rajdhani font-bold ${stat.color}`}>{stat.value}</div>
                        </div>
                    </GlassCard>
                ))}
            </div>

            {/* Mode Switcher */}
            <div className="max-w-7xl mx-auto mb-6 flex gap-4">
                <button
                    onClick={() => setViewMode('registry')}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${viewMode === 'registry'
                        ? 'bg-[#00BFFF]/20 text-[#00BFFF] border-[#00BFFF]/40'
                        : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                >
                    Registry View
                </button>
                <button
                    onClick={() => setViewMode('diagnostics')}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors flex items-center gap-2 ${viewMode === 'diagnostics'
                        ? 'bg-[#FF9933]/20 text-[#FF9933] border-[#FF9933]/40'
                        : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                >
                    <Zap size={14} /> AI Diagnostics (Predictive)
                </button>
            </div>

            {viewMode === 'registry' ? (
                <>
                    {/* Search */}
                    <div className="max-w-7xl mx-auto mb-6 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                        <input
                            type="text"
                            placeholder="Search by Asset ID, User, or Location..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#0a0a1a] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-[#00BFFF] outline-none transition-colors"
                        />
                    </div>

                    {/* Asset Table */}
                    <div className="max-w-7xl mx-auto">
                        <NeonTable
                            columns={columns}
                            data={filteredData}
                            onRowClick={(row) => alert(`Viewing Asset: ${row.id}`)}
                        />
                    </div>
                </>
            ) : (
                /* AI Diagnostics View */
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <GlassCard className="col-span-1 p-6 border-l-4 border-l-red-500">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-white font-bold text-lg">Cisco Switch L3</h3>
                                <p className="text-white/40 text-xs">ID: AST-2026-005</p>
                            </div>
                            <div className="px-2 py-1 bg-red-500/10 text-red-500 rounded text-xs font-bold animate-pulse">CRITICAL</div>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs text-white/60 mb-1">
                                    <span>Health Score</span>
                                    <span>24%</span>
                                </div>
                                <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
                                    <div className="h-full bg-red-500 w-[24%]" />
                                </div>
                            </div>
                            <div className="bg-red-500/5 p-3 rounded border border-red-500/20">
                                <div className="text-red-400 text-sm font-bold flex items-center gap-2">
                                    <AlertTriangle size={14} /> Prediction
                                </div>
                                <p className="text-white/60 text-xs mt-1 leading-relaxed">
                                    Fan unit #2 failure imminent (Probability: 94%). Suggested action:
                                    <button
                                        onClick={() => alert("🚨 MAINTENANCE TICKET RAISED \n\nTicket ID: TKT-2026-X99\nPriority: HIGH\nAssigned To: Cisco Support Team\n\nAI Indication: Auto-dispatched via IoT Protocol.")}
                                        className="text-white underline ml-1 cursor-pointer hover:text-red-400 transition-colors"
                                    >
                                        Raise Ticket
                                    </button>
                                </p>
                            </div>
                        </div>
                    </GlassCard>

                    <GlassCard className="col-span-1 p-6 border-l-4 border-l-[#FF9933]">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-white font-bold text-lg">Dell Precision 5000</h3>
                                <p className="text-white/40 text-xs">ID: AST-2024-110</p>
                            </div>
                            <div className="px-2 py-1 bg-[#FF9933]/10 text-[#FF9933] rounded text-xs font-bold">WARNING</div>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs text-white/60 mb-1">
                                    <span>Health Score</span>
                                    <span>68%</span>
                                </div>
                                <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
                                    <div className="h-full bg-[#FF9933] w-[68%]" />
                                </div>
                            </div>
                            <div className="bg-[#FF9933]/5 p-3 rounded border border-[#FF9933]/20">
                                <div className="text-[#FF9933] text-sm font-bold flex items-center gap-2">
                                    <Zap size={14} /> Prediction
                                </div>
                                <p className="text-white/60 text-xs mt-1 leading-relaxed">
                                    Thermal throttling detected during peak hours. Verify cooling paste.
                                </p>
                            </div>
                        </div>
                    </GlassCard>

                    <GlassCard className="col-span-1 p-6 border-l-4 border-l-[#138808]">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-white font-bold text-lg">Oracle DB Server</h3>
                                <p className="text-white/40 text-xs">ID: AST-2026-002</p>
                            </div>
                            <div className="px-2 py-1 bg-[#138808]/10 text-[#138808] rounded text-xs font-bold">OPTIMAL</div>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs text-white/60 mb-1">
                                    <span>Health Score</span>
                                    <span>98%</span>
                                </div>
                                <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
                                    <div className="h-full bg-[#138808] w-[98%]" />
                                </div>
                            </div>
                            <div className="bg-[#138808]/5 p-3 rounded border border-[#138808]/20">
                                <div className="text-[#138808] text-sm font-bold flex items-center gap-2">
                                    <CheckCircle size={14} /> Prediction
                                </div>
                                <p className="text-white/60 text-xs mt-1 leading-relaxed">
                                    No maintenance required for 8 months.
                                </p>
                            </div>
                        </div>
                    </GlassCard>
                </div>
            )}

            {/* Add Asset Modal */}
            <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Register New Asset">
                <div className="space-y-4">
                    <p className="text-xs text-white/40 mb-4 bg-yellow-500/10 border border-yellow-500/20 p-2 rounded">
                        ⚠ Warning: All additions are logged on the immutable ledger (Compliance Rule 4.2)
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        <NeonInput label="Asset Name" placeholder="e.g. MacBook Pro M3" />
                        <NeonInput label="Category" placeholder="e.g. Hardware" />
                        <NeonInput label="Procurement Value (INR)" type="number" placeholder="0.00" />
                        <NeonInput label="Department / Branch" placeholder="e.g. IT - Wing A" />
                    </div>
                    <NeonInput label="Assigned User (Optional)" placeholder="Employee ID or Name" />
                    <NeonInput label="Vendor / Supplier" placeholder="e.g. Croma Enterprise" />

                    <NeonButton onClick={() => { setIsAddOpen(false); alert("Asset Registered on Ledger!"); }} className="w-full mt-4">
                        Confirm & Generate Tag
                    </NeonButton>
                </div>
            </Modal>

        </main>
    );
}

// Helper icon
function Download({ size }: { size: number }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
}
