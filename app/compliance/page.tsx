"use client";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonTable } from "@/components/ui/NeonTable";
import { ShieldCheck, Lock, FileCode, Search, AlertOctagon, Filter, Cuboid as Block, Activity, Server, Radio } from "lucide-react";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function CompliancePage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [filterSeverity, setFilterSeverity] = useState<'All' | 'Flagged'>('All');
    const [filterDate, setFilterDate] = useState<'All' | 'Today'>('All');
    const [viewMode, setViewMode] = useState<'audit' | 'blockchain'>('audit');

    // Blockchain Live Simulation
    const [blocks, setBlocks] = useState([
        { height: 1042, hash: "0x882a...", txs: 42, time: "2s ago", validator: "Min. Finance" },
        { height: 1041, hash: "0x991b...", txs: 18, time: "5s ago", validator: "Home Affairs" },
        { height: 1040, hash: "0x773c...", txs: 105, time: "8s ago", validator: "IT Dept" },
        { height: 1039, hash: "0x224d...", txs: 12, time: "12s ago", validator: "Min. Finance" }
    ]);

    useEffect(() => {
        if (viewMode !== 'blockchain') return;
        const interval = setInterval(() => {
            setBlocks(prev => {
                const newHeight = prev[0].height + 1;
                const newBlock = {
                    height: newHeight,
                    hash: "0x" + Math.random().toString(16).substr(2, 6) + "...",
                    txs: Math.floor(Math.random() * 50) + 5,
                    time: "Just now",
                    validator: Math.random() > 0.5 ? "Min. Finance" : "Home Affairs"
                };
                return [newBlock, ...prev.slice(0, 4)]; // Keep last 5
            });
        }, 4000);
        return () => clearInterval(interval);
    }, [viewMode]);

    // Real Blockchain Simulation: Generating SHA-256 like hashes from data
    const generateHash = (str: string) => {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = (hash << 5) - hash + char;
            hash = hash & hash;
        }
        return "0x" + Math.abs(hash).toString(16) + "e4b..."; // Mocking a 0x hex format
    }

    const logs = [
        { id: "LOG-8821033", hash: "0x8f2a91...", action: "ASSET_REGISTRATION", user: "Admin (RAJESH_K)", module: "Asset Core", timestamp: "02 Feb 2026, 14:22:10", status: "Verified" },
        { id: "LOG-8821032", hash: "0x3a11b2...", action: "WORKFLOW_APPROVAL", user: "System (AUTO)", module: "Procurement", timestamp: "02 Feb 2026, 14:15:05", status: "Verified" },
        { id: "LOG-8821031", hash: "0x7c99e1...", action: "LOGIN_ATTEMPT_FAIL", user: "Unknown (IP: 192.168.1.4)", module: "Identity", timestamp: "02 Feb 2026, 13:40:00", status: "Flagged" },
        { id: "LOG-8821030", hash: "0xe244f0...", action: "VENDOR_ PAYOUT", user: "Finance_Lead", module: "Payments", timestamp: "02 Feb 2026, 11:30:22", status: "Verified" },
        { id: "LOG-8821029", hash: "0x1bcc33...", action: "DOC_UPLOAD", user: "User_001", module: "Digilocker", timestamp: "02 Feb 2026, 10:05:15", status: "Verified" },
    ].map(log => ({
        ...log,
        // Simulation: If this was real, we'd hash (log.id + log.action + log.timestamp)
        // Here we just ensure the hash looks realistic
        hash: log.hash || generateHash(log.id + log.action)
    }));

    const filteredLogs = logs.filter(log => {
        const matchesSearch = log.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
            log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
            log.module.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesSeverity = filterSeverity === 'All' || (filterSeverity === 'Flagged' && log.status === 'Flagged');
        const matchesDate = filterDate === 'All'; // Simplified for mock data

        return matchesSearch && matchesSeverity && matchesDate;
    });

    const columns = [
        { header: "Log ID", accessor: "id", className: "text-[#00BFFF]" },
        { header: "Action", accessor: "action", className: "font-mono text-sm" },
        { header: "User / Actor", accessor: "user" },
        { header: "Module", accessor: "module" },
        { header: "Timestamp", accessor: "timestamp", className: "font-mono" },
        { header: "Merkle Hash", accessor: "hash", className: "font-mono text-xs text-white/30" },
        {
            header: "Integrity", accessor: "status", render: (row: any) => (
                <span className={`flex items-center gap-1 text-xs font-bold uppercase ${row.status === 'Verified' ? 'text-[#138808]' : 'text-red-500'
                    }`}>
                    {row.status === 'Verified' ? <ShieldCheck size={14} /> : <AlertOctagon size={14} />}
                    {row.status}
                </span>
            )
        },
    ];

    return (
        <main className="min-h-screen bg-[#050511] p-6 pt-24 pb-20 relative overflow-hidden">
            <header className="max-w-7xl mx-auto mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-rajdhani font-bold text-white mb-2 flex items-center gap-3">
                        <Lock className="text-[#138808]" size={36} /> COMPLIANCE AUDIT
                    </h1>
                    <p className="text-white/60 font-outfit">
                        {viewMode === 'audit' ? 'Immutable Ledger & CAG-Ready Audit Trails' : 'Hyperledger Fabric Network Explorer (v1.4)'}
                    </p>
                </div>
                <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
                    <button
                        onClick={() => setViewMode('audit')}
                        className={`px-4 py-2 rounded text-xs font-bold transition-all ${viewMode === 'audit' ? 'bg-[#138808] text-white' : 'text-white/40 hover:text-white'}`}
                    >
                        AUDIT LOGS
                    </button>
                    <button
                        onClick={() => setViewMode('blockchain')}
                        className={`px-4 py-2 rounded text-xs font-bold transition-all flex items-center gap-2 ${viewMode === 'blockchain' ? 'bg-indigo-600 text-white' : 'text-white/40 hover:text-white'}`}
                    >
                        <Block size={14} /> BLOCKCHAIN EXPLORER
                    </button>
                </div>
            </header>

            {viewMode === 'blockchain' ? (
                /* Hyperledger Explorer View */
                <div className="max-w-7xl mx-auto space-y-8">
                    {/* Network Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <GlassCard className="p-6 border-t-4 border-t-indigo-500">
                            <div className="text-white/40 text-xs uppercase font-bold mb-2 flex items-center gap-2">
                                <Activity size={14} /> Network Status
                            </div>
                            <div className="text-2xl font-bold text-white mb-1">HEALTHY</div>
                            <div className="text-xs text-white/50">Block Time: 2.4s</div>
                        </GlassCard>
                        <GlassCard className="p-6 border-t-4 border-t-indigo-500">
                            <div className="text-white/40 text-xs uppercase font-bold mb-2 flex items-center gap-2">
                                <Server size={14} /> Peers Online
                            </div>
                            <div className="text-2xl font-bold text-white mb-1">8 / 8</div>
                            <div className="text-xs text-white/50">Consensus: Raft</div>
                        </GlassCard>
                        <GlassCard className="p-6 border-t-4 border-t-purple-500">
                            <div className="text-white/40 text-xs uppercase font-bold mb-2 flex items-center gap-2">
                                <FileCode size={14} /> Smart Contracts
                            </div>
                            <div className="text-2xl font-bold text-white mb-1">12 Active</div>
                            <div className="text-xs text-white/50">Chaincode v2.1</div>
                        </GlassCard>
                        <GlassCard className="p-6 border-t-4 border-t-cyan-500">
                            <div className="text-white/40 text-xs uppercase font-bold mb-2 flex items-center gap-2">
                                <Radio size={14} /> Channel
                            </div>
                            <div className="text-2xl font-bold text-white mb-1">Private_Gov</div>
                            <div className="text-xs text-white/50">Encryption: Enabled</div>
                        </GlassCard>
                    </div>

                    {/* Live Blocks Stream */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <Block className="text-indigo-400" /> Latest Blocks
                            </h3>
                            <div className="space-y-4">
                                {blocks.map((block) => (
                                    <motion.div
                                        key={block.height}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center justify-between"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-indigo-500/10 rounded flex items-center justify-center text-indigo-400 font-bold">
                                                #{block.height}
                                            </div>
                                            <div>
                                                <div className="text-white font-mono text-sm">{block.hash}</div>
                                                <div className="text-white/40 text-xs">{block.txs} Transactions • Validated by {block.validator}</div>
                                            </div>
                                        </div>
                                        <div className="text-xs text-white/30 font-mono">{block.time}</div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Node Visualization (Static representation) */}
                        <div className="h-full">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <Server className="text-purple-400" /> Peer Nodes Map
                            </h3>
                            <GlassCard className="h-[300px] flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Hyperledger_logo.svg/1200px-Hyperledger_logo.svg.png')] bg-center bg-no-repeat bg-contain blur-sm"></div>
                                <div className="grid grid-cols-2 gap-12 z-10">
                                    {['Ministry of Finance', 'Home Affairs', 'Ext. Affairs', 'RBI Node'].map((node, i) => (
                                        <div key={i} className="flex flex-col items-center gap-2">
                                            <div className="w-16 h-16 rounded-full bg-black border-2 border-[#138808] flex items-center justify-center shadow-[0_0_20px_rgba(19,136,8,0.4)]">
                                                <Server size={24} className="text-[#138808]" />
                                            </div>
                                            <div className="text-xs font-bold text-white/80 bg-black/50 px-2 rounded">{node}</div>
                                        </div>
                                    ))}
                                </div>
                                {/* Connecting Lines (CSS simulation) */}
                                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                                    <div className="w-48 h-48 border border-white/10 rounded-full animate-pulse"></div>
                                </div>
                            </GlassCard>
                        </div>
                    </div>
                </div>
            ) : (
                /* Standard Audit View (Existing) */
                <div className="max-w-7xl mx-auto space-y-6">

                    {/* Audit Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <GlassCard className="p-6 border-l-4 border-l-[#138808]">
                            <div className="text-white/40 text-xs uppercase tracking-widest mb-1">Audit Score</div>
                            <div className="text-4xl font-rajdhani font-bold text-white">98.5% <span className="text-sm text-[#138808]">COMPLIANT</span></div>
                        </GlassCard>
                        <GlassCard className="p-6 border-l-4 border-l-[#00BFFF]">
                            <div className="text-white/40 text-xs uppercase tracking-widest mb-1">Total Logs</div>
                            <div className="text-4xl font-rajdhani font-bold text-white">4.2M <span className="text-sm text-[#00BFFF]">RECORDS</span></div>
                        </GlassCard>
                        <GlassCard className="p-6 border-l-4 border-l-red-500">
                            <div className="text-white/40 text-xs uppercase tracking-widest mb-1">Security Flags</div>
                            <div className="text-4xl font-rajdhani font-bold text-white">03 <span className="text-sm text-red-500">CRITICAL</span></div>
                        </GlassCard>
                    </div>

                    {/* Filter Bar */}
                    <div className="flex gap-4 items-center bg-white/5 p-4 rounded-xl border border-white/10">
                        <Filter className="text-white/40" size={20} />
                        <span className="text-white/40 text-sm font-bold uppercase">Filter By:</span>
                        <button className="px-3 py-1 rounded-full bg-[#00BFFF]/20 text-[#00BFFF] text-xs border border-[#00BFFF]/30">Module: All</button>

                        <button
                            onClick={() => setFilterDate(prev => prev === 'All' ? 'Today' : 'All')}
                            className={`px-3 py-1 rounded-full text-xs border transition-colors ${filterDate === 'Today' ? 'bg-[#FF9933] text-black border-transparent font-bold' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                        >
                            {filterDate === 'All' ? 'Date: All Time' : 'Date: Today Only'}
                        </button>

                        <button
                            onClick={() => setFilterSeverity(prev => prev === 'All' ? 'Flagged' : 'All')}
                            className={`px-3 py-1 rounded-full text-xs border transition-colors ${filterSeverity === 'Flagged' ? 'bg-red-500 text-white border-transparent font-bold' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                        >
                            {filterSeverity === 'All' ? 'Severity: All' : 'Severity: Critical Only'}
                        </button>

                        <div className="ml-auto relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={14} />
                            <input
                                type="text"
                                placeholder="Search Hash / User..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-black/20 border border-white/10 rounded-lg pl-9 pr-3 py-1.5 text-sm text-white focus:outline-none focus:border-[#00BFFF]"
                            />
                        </div>
                    </div>

                    {/* Log Table */}
                    <NeonTable columns={columns} data={filteredLogs} />
                </div>
            )}
        </main>
    );
}
