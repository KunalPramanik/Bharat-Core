"use client";
import { GlassCard } from "@/components/ui/GlassCard";
import { AreaChart, BarChart2, PieChart, TrendingUp, DollarSign, Target, AlertTriangle } from "lucide-react";

export default function AnalyticsPage() {
    return (
        <main className="min-h-screen bg-[#050511] p-6 pt-24 pb-20 relative overflow-hidden">
            <header className="max-w-7xl mx-auto mb-8">
                <h1 className="text-4xl font-rajdhani font-bold text-white mb-2 flex items-center gap-3">
                    <BarChart2 className="text-[#00BFFF]" size={36} /> ANALYTICS COCKPIT
                </h1>
                <p className="text-white/60 font-outfit">
                    Real-time Business Intelligence & Utilization Reports
                </p>
            </header>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Budget vs Utilization (Main Card) */}
                <GlassCard className="col-span-2 row-span-2 border-t-4 border-t-[#00BFFF]">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2"><TrendingUp size={20} /> Budget Utilization (FY 2025-26)</h3>
                        <div className="flex gap-2">
                            <span className="flex items-center gap-1 text-xs text-blue-400"><div className="w-2 h-2 rounded-full bg-blue-400" /> Allocated</span>
                            <span className="flex items-center gap-1 text-xs text-green-400"><div className="w-2 h-2 rounded-full bg-green-400" /> Utilized</span>
                        </div>
                    </div>

                    {/* CSS Chart Simulation */}
                    <div className="h-64 flex items-end justify-between px-2 gap-4">
                        {[45, 60, 75, 50, 80, 95, 70, 60, 50, 85, 90, 100].map((h, i) => (
                            <div key={i} className="w-full h-full flex items-end gap-1 relative group">
                                <div style={{ height: `${h}%` }} className="flex-1 bg-blue-500/20 rounded-t-sm relative group-hover:bg-blue-500/30 transition-colors">
                                    <div style={{ height: `${h * 0.7}%` }} className="absolute bottom-0 w-full bg-gradient-to-t from-[#00BFFF] to-cyan-300 opacity-60 rounded-t-sm" />
                                </div>
                                {/* Tooltip */}
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black px-2 py-1 rounded border border-white/10 text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                    {["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"][i]}: {h}%
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-white/30 font-mono border-t border-white/5 pt-2">
                        <span>APR</span><span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span><span>JAN</span><span>FEB</span><span>MAR</span>
                    </div>
                </GlassCard>

                {/* KPI Cards */}
                <GlassCard className="border-l-4 border-l-[#138808]">
                    <div className="text-white/40 text-xs uppercase mb-1">Total Savings (YTD)</div>
                    <div className="text-3xl font-bold text-white font-rajdhani">₹ 14.5 Lakhs</div>
                    <div className="text-[#138808] text-xs mt-1 flex items-center gap-1">
                        <TrendingUp size={12} /> +12.4% vs last year
                    </div>
                </GlassCard>

                <GlassCard className="border-l-4 border-l-[#FF9933]">
                    <div className="text-white/40 text-xs uppercase mb-1">Pending Approvals</div>
                    <div className="text-3xl font-bold text-white font-rajdhani">24</div>
                    <div className="text-[#FF9933] text-xs mt-1 flex items-center gap-1">
                        <AlertTriangle size={12} /> 5 Critical
                    </div>
                </GlassCard>

                {/* Department Wise Split (Pie Chart Sim via Conic Gradient) */}
                <GlassCard className="col-span-1 border-t-4 border-t-purple-500">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><PieChart size={18} /> Spend by Dept</h3>
                    <div className="flex items-center gap-6">
                        <div className="w-32 h-32 rounded-full relative" style={{ background: "conic-gradient(#00BFFF 0% 35%, #FF9933 35% 60%, #138808 60% 85%, #8B5CF6 85% 100%)" }}>
                            <div className="absolute inset-2 bg-[#050511] rounded-full flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">4</div>
                                    <div className="text-[10px] text-white/40">DEPTS</div>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2 text-xs">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-[#00BFFF] rounded-sm" /> IT (35%)</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-[#FF9933] rounded-sm" /> Ops (25%)</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-[#138808] rounded-sm" /> HR (25%)</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-[#8B5CF6] rounded-sm" /> R&D (15%)</div>
                        </div>
                    </div>
                </GlassCard>

                {/* Vendor Performance */}
                <GlassCard className="col-span-3 border-t-4 border-t-pink-500">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Target size={18} /> Top Vendors Performance</h3>
                    <div className="space-y-4">
                        {[
                            { name: "Dell Enterprise Solutions", value: 92, status: "Excellent" },
                            { name: "Cisco Systems India", value: 88, status: "Good" },
                            { name: "Oracle Cloud Services", value: 75, status: "Average" },
                        ].map((v, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-white">{v.name}</span>
                                    <span className="text-white/60 font-mono">{v.value}/100</span>
                                </div>
                                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div style={{ width: `${v.value}%` }} className={`h-full rounded-full ${v.status === 'Excellent' ? 'bg-[#138808]' : v.status === 'Good' ? 'bg-[#00BFFF]' : 'bg-[#FF9933]'
                                        }`} />
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>

            </div>
        </main>
    )
}
