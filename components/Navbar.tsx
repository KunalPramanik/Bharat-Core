"use client";
import { Home, Database, GitPullRequest, Activity, LayoutGrid } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass-panel rounded-full px-8 py-3 flex items-center gap-12"
        >
            <Link href="/dashboard" className="flex items-center gap-2 cursor-pointer">
                <LayoutGrid className="text-[#FF9933] animate-pulse-slow" />
                <div className="font-rajdhani font-bold text-2xl text-white tracking-widest hidden md:block">
                    BHARAT<span className="text-[#FF9933]">CORE</span>
                </div>
            </Link>

            <div className="flex gap-8 items-center">
                {[
                    { icon: Home, label: "Home", href: "/dashboard" },
                    { icon: Database, label: "Assets", href: "/assets" },
                    { icon: GitPullRequest, label: "Workflows", href: "/workflows" },
                    { icon: Activity, label: "Audit", href: "/dashboard" } // Audit linked to dash for now
                ].map((item, i) => (
                    <Link key={i} href={item.href}>
                        <motion.button
                            whileHover={{ scale: 1.2, color: "#00BFFF" }}
                            className="text-white/60 hover:text-white transition-colors flex flex-col items-center gap-1 group relative"
                        >
                            <item.icon size={20} />
                            <span className="text-[10px] uppercase tracking-wider opacity-0 group-hover:opacity-100 absolute -bottom-5 transition-all whitespace-nowrap">
                                {item.label}
                            </span>
                        </motion.button>
                    </Link>
                ))}
            </div>
        </motion.nav>
    )
}
