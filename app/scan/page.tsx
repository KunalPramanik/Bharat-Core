"use client";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScanLine, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ScanPage() {
    const router = useRouter();
    const [scanned, setScanned] = useState(false);

    useEffect(() => {
        // Mock scan delay
        const timer = setTimeout(() => {
            setScanned(true);
            setTimeout(() => {
                alert("QR Code Detected: Redirecting to Payment...");
                router.push("/payments");
            }, 1000);
        }, 4000);
        return () => clearTimeout(timer);
    }, [router]);

    return (
        <main className="fixed inset-0 bg-black flex flex-col items-center justify-center p-4 z-50">
            <button
                onClick={() => router.back()}
                className="absolute top-6 right-6 p-4 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-50"
            >
                <X size={24} />
            </button>

            <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl border-2 border-white/20 overflow-hidden bg-slate-900/50 backdrop-blur-sm">
                {/* Camera Feed Simulation */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550645612-83f5d594b671')] bg-cover bg-center opacity-30" />

                {/* Scanner Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 border-2 border-[#FF9933] rounded-2xl relative shadow-[0_0_100px_rgba(255,153,51,0.2)]">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-[#FF9933] -mt-1 -ml-1" />
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-[#FF9933] -mt-1 -mr-1" />
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-[#FF9933] -mb-1 -ml-1" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-[#FF9933] -mb-1 -mr-1" />

                        <motion.div
                            animate={{ top: ["0%", "100%", "0%"] }}
                            transition={{ duration: 2, ease: "linear", repeat: Infinity }}
                            className="absolute left-0 w-full h-[2px] bg-red-500 shadow-[0_0_15px_red]"
                        />
                    </div>
                </div>

                <div className="absolute bottom-10 w-full text-center">
                    <div className="bg-black/60 px-6 py-2 rounded-full inline-flex items-center gap-2 text-white font-mono text-sm border border-white/10">
                        <ScanLine className="animate-pulse text-[#FF9933]" size={16} />
                        {scanned ? "QR DETECTED" : "SEARCHING..."}
                    </div>
                </div>
            </div>
        </main>
    );
}
