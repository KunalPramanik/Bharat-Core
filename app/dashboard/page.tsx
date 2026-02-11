"use client";
import { GlassCard } from "@/components/ui/GlassCard";
import Link from "next/link";
import {
    Activity,
    BarChart3,
    CloudRain,
    Cpu,
    CreditCard,
    FileText,
    Globe,
    LayoutGrid,
    Scan,
    Wifi,
    Database,
    GitPullRequest,
    LogOut,
    TrendingUp,
    TrendingDown,
    Search,
    Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { TradingViewWidget } from "@/components/dashboard/TradingViewWidget";
import { TickerTapeWidget } from "@/components/dashboard/TickerTapeWidget";

// Hydration Safe Clock Component
const ClientClock = () => {
    const [time, setTime] = useState<string | null>(null);
    useEffect(() => {
        setTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);
    return <>{time || "00:00 PM"}</>;
};

// Define Company Interface
interface CompanyData {
    id: string;
    name: string;
    symbol: string;
    tvSymbol: string; // TradingView Symbol
    sector: string;
    type: "STOCK" | "CRYPTO" | "INDEX" | "COMMODITY";
}

const INITIAL_COMPANIES: CompanyData[] = [
    // INDIAN STOCKS
    { id: "rel", name: "Reliance Industries", symbol: "RELIANCE", tvSymbol: "BSE:RELIANCE", sector: "Energy", type: "STOCK" },
    { id: "tcs", name: "Tata Consultancy Srv", symbol: "TCS", tvSymbol: "BSE:TCS", sector: "IT", type: "STOCK" },
    { id: "hdfc", name: "HDFC Bank", symbol: "HDFCBANK", tvSymbol: "BSE:HDFCBANK", sector: "Finance", type: "STOCK" },
    { id: "adanient", name: "Adani Enterprises", symbol: "ADANIENT", tvSymbol: "BSE:ADANIENT", sector: "Diversified", type: "STOCK" },
    { id: "infy", name: "Infosys Ltd", symbol: "INFY", tvSymbol: "BSE:INFY", sector: "IT", type: "STOCK" },

    // INDICES & COMMODITIES
    { id: "nifty", name: "Nifty 50", symbol: "NIFTY", tvSymbol: "NSE:NIFTY", sector: "Index", type: "INDEX" },
    { id: "gold", name: "Gold Futures", symbol: "GOLD", tvSymbol: "MCX:GOLD1!", sector: "Commodity", type: "COMMODITY" },

    // US TECH / GLOBAL
    { id: "aapl", name: "Apple Inc.", symbol: "AAPL", tvSymbol: "NASDAQ:AAPL", sector: "Tech", type: "STOCK" },
    { id: "tsla", name: "Tesla Inc.", symbol: "TSLA", tvSymbol: "NASDAQ:TSLA", sector: "Auto", type: "STOCK" },
    { id: "nvda", name: "NVIDIA Corp", symbol: "NVDA", tvSymbol: "NASDAQ:NVDA", sector: "Tech", type: "STOCK" },

    // CRYPTO
    { id: "btc", name: "Bitcoin", symbol: "BTC/USD", tvSymbol: "BITSTAMP:BTCUSD", sector: "Crypto", type: "CRYPTO" },
    { id: "eth", name: "Ethereum", symbol: "ETH/USD", tvSymbol: "BITSTAMP:ETHUSD", sector: "Crypto", type: "CRYPTO" },
];

export default function DashboardPage() {
    // --- State Management ---
    const [companies, setCompanies] = useState<CompanyData[]>(INITIAL_COMPANIES);
    const [selectedCompanyId, setSelectedCompanyId] = useState<string>("rel");
    const [searchTerm, setSearchTerm] = useState("");

    // Derived state for the selected company
    const selectedCompany = companies.find(c => c.id === selectedCompanyId) || companies[0];

    const [tradeMode, setTradeMode] = useState<'BUY' | 'SELL' | null>(null);

    const handleTrade = () => {
        // Simulation Alert
        setTimeout(() => {
            alert(`Simulation: ${tradeMode} Order Executed for ${selectedCompany.symbol}. \nMarket Order Placed. Transaction ID: #TXN-${Math.floor(Math.random() * 99999)}`);
            setTradeMode(null);
        }, 500);
    };

    // Live Weather & Location Simulation
    const [userLoc, setUserLoc] = useState("LOCATING...");
    const [weather, setWeather] = useState({
        location: "---",
        temp: 0,
        condition: "---",
        aqi: 0,
        humidity: 0
    });

    // Simulate GPS/IP Detection on Mount
    useEffect(() => {
        setTimeout(() => {
            setUserLoc("HYDERABAD, TS");
            setWeather({
                location: "Hyderabad",
                temp: 24,
                condition: "Cloudy",
                aqi: 95,
                humidity: 65
            });
        }, 2000);
    }, []);

    const filteredCompanies = companies.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#050511] p-6 pt-24 font-outfit">
            {/* Header / HUD Top */}
            <header className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                <div>
                    <h1 className="text-3xl font-rajdhani font-bold text-white tracking-widest flex items-center gap-3">
                        <LayoutGrid className="text-[#00BFFF]" />
                        CORE DASHBOARD <span className="text-[#138808] text-xs align-top border border-[#138808] px-2 rounded-full">OFFICER VIEW</span>
                    </h1>
                    <p className="text-white/40 font-mono text-xs mt-1 flex items-center gap-4">
                        <span>USER: ADM-001 // DEPT: IT SECTOR</span>
                        <span className="text-[#FF9933] flex items-center gap-1">
                            <Wifi size={10} className={userLoc === "LOCATING..." ? "animate-ping" : ""} />
                            {userLoc}
                        </span>
                    </p>
                </div>
                <div className="flex gap-4 items-center">
                    <div className="text-right">
                        <div className="text-[#FF9933] font-mono font-bold text-xl">
                            <ClientClock />
                        </div>
                        <div className="text-white/30 text-xs">IST // 02 FEB 2026</div>
                    </div>
                    <Link href="/login" className="bg-red-500/10 border border-red-500/30 p-2 rounded text-red-500 hover:bg-red-500 hover:text-white transition-colors">
                        <LogOut size={20} />
                    </Link>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[calc(100vh-200px)]">

                {/* Left Sidebar - Quick Actions */}
                <div className="col-span-1 space-y-4">
                    <GlassCard className="h-full flex flex-col gap-4">
                        <h2 className="text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">Officer Controls</h2>

                        {[
                            { icon: Database, label: "Asset Registry", color: "text-[#00BFFF]", href: "/assets" },
                            { icon: GitPullRequest, label: "Approvals", color: "text-[#FF9933]", href: "/workflows" },
                            { icon: FileText, label: "Compliance Audit", color: "text-[#138808]", href: "/compliance" },
                            { icon: BarChart3, label: "Analytics", color: "text-purple-400", href: "/analytics" },
                        ].map((item, i) => (
                            <Link key={i} href={item.href} className="block w-full">
                                <motion.button
                                    whileHover={{ x: 5, backgroundColor: "rgba(255,255,255,0.05)" }}
                                    className="w-full p-4 rounded-lg border border-white/5 flex items-center gap-4 transition-all text-left"
                                >
                                    <item.icon className={item.color} />
                                    <span className="font-outfit text-white/80">{item.label}</span>
                                </motion.button>
                            </Link>
                        ))}

                        <div className="mt-auto p-4 bg-white/5 rounded-xl border border-white/5 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-[#138808]" />
                            <div className="text-xs text-white/40 mb-1">SYSTEM STATUS</div>
                            <div className="text-[#138808] font-bold flex items-center gap-2">
                                <Wifi size={16} /> CONNECTED
                            </div>
                            <div className="text-[10px] text-white/30 mt-2 font-mono">
                                latency: 12ms <br />
                                encryption: AES-256
                            </div>
                        </div>
                    </GlassCard>
                </div>

                {/* Main Content Grid */}
                <div className="col-span-3 grid grid-cols-3 grid-rows-2 gap-6">

                    {/* LIVE MARKET ANALYTICS - EXPANDED */}
                    <GlassCard className="col-span-2 row-span-2 border-t-4 border-t-[#FF9933] relative overflow-hidden flex flex-col p-0">

                        {/* Ticker Tape */}
                        <div className="border-b border-white/5 bg-black/20">
                            <TickerTapeWidget />
                        </div>

                        {/* Title Bar */}
                        <div className="flex justify-between items-center px-6 py-4 z-10 bg-gradient-to-r from-[#FF9933]/10 to-transparent">
                            <h3 className="text-[#FF9933] font-rajdhani font-bold flex items-center gap-2">
                                <Activity size={18} /> PRO TERMINAL
                            </h3>
                            <div className="flex items-center gap-3">
                                <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                                <span className="text-xs text-green-500 font-mono tracking-wider">MARKET OPEN</span>
                            </div>
                        </div>

                        {/* Main Split View: List & Graph */}
                        <div className="flex flex-1 min-h-0 z-10">

                            {/* Company List */}
                            <div className="w-[30%] flex flex-col border-r border-white/5 bg-black/10 backdrop-blur-sm">
                                <div className="p-3 border-b border-white/10 relative">
                                    <Search className="absolute left-5 top-5 text-white/20" size={14} />
                                    <input
                                        type="text"
                                        placeholder="Search Asset..."
                                        className="w-full bg-black/40 border border-white/10 rounded-md pl-8 p-2 text-xs text-white focus:outline-none focus:border-[#FF9933]/50 transition-colors"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className="flex-1 overflow-y-auto custom-scrollbar">
                                    {filteredCompanies.map((company) => (
                                        <div
                                            key={company.id}
                                            onClick={() => setSelectedCompanyId(company.id)}
                                            className={`p-4 cursor-pointer transition-all border-b border-white/5 hover:bg-white/5 ${selectedCompanyId === company.id
                                                    ? "bg-white/5 border-l-2 border-l-[#FF9933]"
                                                    : "border-l-2 border-l-transparent"
                                                }`}
                                        >
                                            <div className="flex justify-between items-start mb-1">
                                                <span className="font-bold text-sm text-white font-rajdhani tracking-wide">{company.symbol}</span>
                                                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-white/50">{company.type}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-xs text-white/40">
                                                <span className="truncate pr-2">{company.name}</span>
                                                <Zap size={10} className={selectedCompanyId === company.id ? "text-[#FF9933]" : "opacity-0"} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Chart Area */}
                            <div className="flex-1 flex flex-col bg-[#050511]/50">
                                <div className="flex-1 relative">
                                    {/* Real-time TradingView Widget */}
                                    <TradingViewWidget symbol={selectedCompany.tvSymbol} />
                                </div>

                                {/* Trading Controls Bar */}
                                <div className="h-16 border-t border-white/10 bg-black/20 flex items-center px-6 gap-4 backdrop-blur-xl">
                                    <div className="flex-1">
                                        <div className="text-xs text-white/30 uppercase tracking-widest pl-1 mb-1">Quick Order</div>
                                        <div className="flex items-center gap-2 text-white/80 font-mono text-sm">
                                            <span>MKT</span>
                                            <span className="text-white/20">|</span>
                                            <span>QTY: 1</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => { setTradeMode('BUY'); handleTrade(); }}
                                            className="bg-[#138808] hover:bg-[#138808]/80 text-white px-6 py-2 rounded font-bold transition-all shadow-[0_0_15px_rgba(19,136,8,0.4)] hover:shadow-[0_0_25px_rgba(19,136,8,0.6)] flex items-center gap-2 text-sm"
                                        >
                                            <TrendingUp size={16} /> BUY
                                        </button>
                                        <button
                                            onClick={() => { setTradeMode('SELL'); handleTrade(); }}
                                            className="bg-red-600 hover:bg-red-600/80 text-white px-6 py-2 rounded font-bold transition-all shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:shadow-[0_0_25px_rgba(239,68,68,0.6)] flex items-center gap-2 text-sm"
                                        >
                                            <TrendingDown size={16} /> SELL
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </GlassCard>

                    {/* Right Column Stack */}
                    <div className="col-span-1 grid grid-rows-2 gap-6 h-full">

                        {/* Weather Widget (Compact) */}
                        <GlassCard className="border-t-4 border-t-[#00BFFF]">
                            <div className="flex justify-between items-start">
                                <div>
                                    <motion.h3
                                        key={weather.location}
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-white/60 text-sm"
                                    >
                                        {weather.location}
                                    </motion.h3>
                                    <div className="text-4xl font-light mt-2">{weather.temp}°C</div>
                                </div>
                                <CloudRain className="text-[#00BFFF]" size={32} />
                            </div>
                            <div className="mt-4 flex gap-2 text-xs text-white/40">
                                <span>AQI: {weather.aqi}</span>
                                <span>•</span>
                                <span>Humidity: {weather.humidity}%</span>
                            </div>
                        </GlassCard>


                        {/* System Telemetry */}
                        <GlassCard className="border-t-4 border-t-purple-500 relative overflow-hidden">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-purple-400 font-rajdhani font-bold flex items-center gap-2">
                                    <Cpu size={18} /> SYSTEM
                                </h3>
                                <div className="flex gap-1">
                                    <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="grid grid-cols-4 gap-1 h-8 items-end mb-2">
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map((core) => (
                                        <motion.div
                                            key={core}
                                            className="bg-purple-500/40 w-full rounded-sm"
                                            animate={{ height: `${Math.random() * 80 + 20}%` }}
                                            transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                                        />
                                    ))}
                                </div>
                                <div className="flex justify-between text-xs text-white/60 font-mono">
                                    <span>MEM: 8.2GB</span>
                                    <span>CPU: 12%</span>
                                </div>
                            </div>
                        </GlassCard>
                    </div>

                </div>
            </div>
        </div>
    )
}
