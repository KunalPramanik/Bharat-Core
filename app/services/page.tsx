"use client";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonInput } from "@/components/ui/NeonInput";
import { NeonButton } from "@/components/ui/NeonButton";
import { Search, Building2, Zap, HeartPulse, GraduationCap, Train, FileText, ShoppingBag } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ServicesPage() {
    const categories = ["All", "Government", "Utilities", "Health", "Education", "Travel"];
    const [activeCat, setActiveCat] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const services = [
        { icon: Building2, name: "Birth Certificate", category: "Government", desc: "Apply or download digital copy", url: "https://crsorgi.gov.in" },
        { icon: Zap, name: "Electricity Bill", category: "Utilities", desc: "Pay state electricity board bills", url: "https://www.bharatbillpay.com/" },
        { icon: HeartPulse, name: "Vaccination Record", category: "Health", desc: "Download universal health ID", url: "https://www.cowin.gov.in" },
        { icon: GraduationCap, name: "Scholarship Portal", category: "Education", desc: "Central sector schemes", url: "https://scholarships.gov.in" },
        { icon: Train, name: "Metro Ticketing", category: "Travel", desc: "QR tickets for all metro lines", url: "https://www.dmrcsmartcard.com" },
        { icon: FileText, name: "Tax Filing", category: "Government", desc: "File ITR for FY 2025-26", url: "https://www.incometax.gov.in" },
        { icon: ShoppingBag, name: "ONDC Market", category: "Utilities", desc: "Hyperlocal commerce network", url: "https://www.ondc.org" },
        { icon: Building2, name: "Property Tax", category: "Government", desc: "Municipal corporation payments", url: "https://mcdonline.nic.in" },
    ];

    const filteredServices = services.filter(s =>
        (activeCat === "All" || s.category === activeCat) &&
        (s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.desc.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <main className="min-h-screen bg-[#050511] p-6 pt-24 pb-20 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00BFFF]/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#138808]/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-6xl mx-auto z-10 relative">
                <header className="mb-12">
                    <h1 className="text-4xl font-rajdhani font-bold text-white mb-2">SERVICES MARKETPLACE</h1>
                    <p className="text-white/60 font-outfit">Access over 500+ government and private services in one tap.</p>
                </header>

                {/* Search and Filters */}
                <div className="flex flex-col md:flex-row gap-6 mb-12">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                            <input
                                type="text"
                                placeholder="Search for services (e.g. 'Electricity', 'Passport')..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-[#FF9933] transition-colors"
                            />
                        </div>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((cat, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveCat(cat)}
                                className={`px-6 py-3 rounded-full border text-sm font-bold tracking-wide whitespace-nowrap transition-all ${activeCat === cat ? 'bg-[#FF9933] border-[#FF9933] text-black' : 'border-white/10 text-white/60 hover:border-white/30 hover:text-white'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredServices.map((service, i) => (
                        <GlassCard key={i} className="group hover:bg-white/5 cursor-pointer flex flex-col h-full">
                            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:bg-[#FF9933] group-hover:text-black transition-colors duration-300">
                                <service.icon size={24} />
                            </div>
                            <h3 className="text-xl font-rajdhani font-bold text-white mb-2">{service.name}</h3>
                            <p className="text-white/40 text-sm font-outfit mb-4 flex-1">{service.desc}</p>
                            <div className="flex justify-between items-center mt-auto">
                                <span className="text-xs uppercase tracking-wider text-white/20 border border-white/10 px-2 py-1 rounded">{service.category}</span>
                                <NeonButton
                                    variant="accent"
                                    className="!py-1 !px-3 text-xs"
                                    onClick={() => window.open(service.url, '_blank')}
                                >
                                    Open
                                </NeonButton>
                            </div>
                        </GlassCard>
                    ))}
                    {filteredServices.length === 0 && (
                        <div className="col-span-full text-center text-white/40 py-12">
                            No services found matching "{searchQuery}"
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
