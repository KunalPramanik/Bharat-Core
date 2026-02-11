"use client";
import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, Search, ArrowRight, Zap, Database, CreditCard, Lock, Home, Mic } from "lucide-react";
import { useRouter } from "next/navigation";

export const IndraCommand = () => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [isListening, setIsListening] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };
        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    const handleVoiceCommand = () => {
        setIsListening(true);
        setQuery(""); // Clear current

        // Simulate "Listening" delay
        setTimeout(() => {
            setIsListening(false);
            setQuery("Pay electricity bill");
        }, 2000);
    };

    const commands = [
        { icon: Home, label: "Go to Dashboard", action: () => router.push("/dashboard"), type: "Navigation" },
        { icon: CreditCard, label: "Send Money", action: () => router.push("/payments"), type: "Action" },
        { icon: Database, label: "View Asset Registry", action: () => router.push("/assets"), type: "Navigation" },
        { icon: Search, label: "Find a Service", action: () => router.push("/services"), type: "Navigation" },
        { icon: Lock, label: "Audit Logs", action: () => router.push("/compliance"), type: "Governance" },
        { icon: Zap, label: "System Status", action: () => alert("INDRA: System All Green. CPU Load 12%."), type: "System" },
    ];

    // Knowledge Base Simulation
    const knowledgeBase = [
        { keywords: ["passport", "apply", "visa"], answer: "To apply for a Passport, visit the Passport Seva Service. Standard processing takes 15 days." },
        { keywords: ["tax", "itr", "filing", "deadline"], answer: "The ITR Filing Deadline for FY 2025-26 is July 31st. Late filing attracts a penalty of ₹5,000." },
        { keywords: ["metro", "card", "recharge"], answer: "You can recharge your Metro Smart Card via the 'Payments' module or directly at dmrcsmartcard.com." },
        { keywords: ["vaccine", "certificate", "cowin"], answer: "Download your vaccination certificate from the 'Health' category in Services or via CoWIN using your mobile number." },
        { keywords: ["audit", "compliance", "logs"], answer: "Access the Immutable Audit Logs by typing 'Log' or visiting the Compliance layer. All actions are hashed." },
        { keywords: ["indra", "who are you", "ai"], answer: "I am INDRA (Intelligent Neural Digital Response Agent), your Level 5 Assistant for BharatCore OS." },
        { keywords: ["asset", "register", "hardware"], answer: "New assets can be registered in the Asset Core module. Ensure you have the Vendor Invoice handy for the ledger." },

        // Voice Command Response
        { keywords: ["electricity", "bill", "pay", "power"], answer: "Consumer #73829 (BSES Rajdhani). Outstanding: ₹1,450. Click 'Send Money' to clear dues via UPI." },
    ];

    const aiResponse = useMemo(() => {
        if (!query) return null;
        const q = query.toLowerCase();
        const match = knowledgeBase.find(kb => kb.keywords.some(k => q.includes(k)));
        return match ? match.answer : `I am searching the global database for '${query}'...`;
    }, [query, knowledgeBase]);

    const filteredCommands = commands.filter(cmd =>
        cmd.label.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <>
            {/* Trigger Button - Floating Bottom Right */}
            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-8 right-8 w-14 h-14 bg-[#FF9933] rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,153,51,0.5)] z-50 hover:scale-110 transition-transform group"
            >
                <Zap size={24} className="text-black group-hover:rotate-12 transition-transform" />
            </button>

            <AnimatePresence>
                {open && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setOpen(false)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="w-full max-w-2xl bg-[#0a0a1a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative z-10"
                        >
                            <div className="p-4 border-b border-white/10 flex items-center gap-4 relative">
                                <Command className="text-white/40" />
                                <input
                                    autoFocus
                                    placeholder={isListening ? "Listening..." : "Ask INDRA (e.g., 'How to apply for passport')..."}
                                    className="flex-1 bg-transparent border-none outline-none text-xl text-white font-rajdhani placeholder:text-white/30"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    disabled={isListening}
                                />
                                {isListening && (
                                    <motion.div
                                        className="text-[#FF9933] text-xs font-mono absolute right-20 animate-pulse"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    >
                                        PROCESSING VOICE...
                                    </motion.div>
                                )}
                                <button
                                    onClick={handleVoiceCommand}
                                    className={`${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-white/5 text-white/60 hover:text-white'} p-2 rounded-full transition-all`}
                                >
                                    <Mic size={18} />
                                </button>
                                <div className="text-xs text-white/20 font-mono border border-white/10 px-2 py-1 rounded">ESC</div>
                            </div>
                            <div className="max-h-[60vh] overflow-y-auto p-2">
                                {query && (
                                    <div className="p-4 mb-2 rounded-lg bg-[#FF9933]/10 border border-[#FF9933]/20 flex gap-4">
                                        <div className="w-10 h-10 shrink-0 rounded-full bg-[#FF9933] flex items-center justify-center">
                                            <Zap size={20} className="text-black fill-black" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-[#FF9933] font-bold uppercase tracking-wider mb-1">INDRA AI RESPONSE</div>
                                            <div className="text-base text-white/90 font-outfit leading-relaxed">
                                                {aiResponse}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="text-xs text-white/30 font-bold uppercase tracking-widest px-3 py-2">Quick Commands</div>
                                {filteredCommands.map((cmd, i) => (
                                    <button
                                        key={i}
                                        onClick={() => { cmd.action(); setOpen(false); }}
                                        className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-white/5 group transition-colors text-left"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 rounded bg-white/5 text-white/60 group-hover:bg-[#00BFFF] group-hover:text-black transition-colors">
                                                <cmd.icon size={18} />
                                            </div>
                                            <div>
                                                <div className="text-white font-medium">{cmd.label}</div>
                                                <div className="text-[10px] text-white/40">{cmd.type}</div>
                                            </div>
                                        </div>
                                        <ArrowRight size={16} className="text-white/20 group-hover:text-white transition-colors" />
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};
