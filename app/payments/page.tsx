"use client";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonInput } from "@/components/ui/NeonInput";
import { NeonButton } from "@/components/ui/NeonButton";
import { ArrowUpRight, History, CreditCard, Send, Smartphone, QrCode, CheckCircle2, Plus, Trash2, X } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function PaymentsPage() {
    const router = useRouter();
    const [payState, setPayState] = useState<'idle' | 'processing' | 'success'>('idle');
    const [isBankModalOpen, setIsBankModalOpen] = useState(false);
    const [mode, setMode] = useState<'personal' | 'corporate'>('personal');

    // Account Management State
    const [accounts, setAccounts] = useState([
        { bank: "HDFC Bank", ac: "XXXX-8892", logo: "🏦", color: "from-[#004c8f] to-[#003461]", balance: null },
        { bank: "State Bank of India", ac: "XXXX-4412", logo: "🏛️", color: "from-[#280071] to-[#120033]", balance: null },
    ]);
    const [showAddAccount, setShowAddAccount] = useState(false);

    // Balance Check State
    const [pinModalOpen, setPinModalOpen] = useState(false);
    const [pin, setPin] = useState("");
    const [activeAccountIndex, setActiveAccountIndex] = useState<number | null>(null);

    const handlePayment = () => {
        setPayState('processing');
        setTimeout(() => {
            setPayState('success');
            setTimeout(() => {
                setPayState('idle');
                alert(mode === 'corporate' ? "Vendor Payout Scheduled! (Audit Log Generated)" : "Transaction Successful!");
            }, 2000);
        }, 1500);
    };

    const handleCheckBalance = (index: number) => {
        setActiveAccountIndex(index);
        setPin("");
        setPinModalOpen(true);
    };

    const verifyPinAndShowBalance = () => {
        if (pin.length < 4) return;

        // Close modal
        setPinModalOpen(false);

        // Show loading state then balance on the card
        if (activeAccountIndex !== null) {
            const updatedAccounts = [...accounts];
            // @ts-ignore
            updatedAccounts[activeAccountIndex].balance = "Fetching...";
            setAccounts(updatedAccounts);

            setTimeout(() => {
                const finalAccounts = [...accounts];
                // @ts-ignore - Mock random balance
                finalAccounts[activeAccountIndex].balance = `₹ ${(Math.random() * 100000).toFixed(2)}`;
                setAccounts(finalAccounts);
            }, 1500);
        }
    };

    const deleteAccount = (index: number) => {
        if (confirm("Are you sure you want to unlink this account?")) {
            setAccounts(prev => prev.filter((_, i) => i !== index));
        }
    };

    const addNewAccount = () => {
        setAccounts(prev => [...prev, {
            bank: "New Bank Linked",
            ac: `XXXX-${Math.floor(1000 + Math.random() * 9000)}`,
            logo: "💳",
            color: "from-gray-800 to-black",
            balance: null
        }]);
        setShowAddAccount(false);
        alert("Bank Account Linked Successfully!");
    };

    return (
        <main className="min-h-screen bg-[#050511] p-6 pt-24 pb-20 relative overflow-hidden">
            <div className="max-w-5xl mx-auto z-10 relative grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column: Send Money */}
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <div className="flex justify-between items-center mb-6">
                            <h1 className="text-4xl font-rajdhani font-bold text-white flex items-center gap-3">
                                <CreditCard className="text-[#FF9933]" size={36} /> PAYMENTS CORE
                            </h1>
                            <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
                                <button
                                    onClick={() => setMode('personal')}
                                    className={`px-4 py-1.5 rounded text-xs font-bold transition-all ${mode === 'personal' ? 'bg-[#00BFFF] text-black' : 'text-white/40 hover:text-white'}`}
                                >
                                    PERSONAL
                                </button>
                                <button
                                    onClick={() => setMode('corporate')}
                                    className={`px-4 py-1.5 rounded text-xs font-bold transition-all ${mode === 'corporate' ? 'bg-[#FF9933] text-black' : 'text-white/40 hover:text-white'}`}
                                >
                                    CORPORATE
                                </button>
                            </div>
                        </div>

                        <GlassCard className={`p-8 transition-colors duration-500 ${mode === 'corporate' ? 'border-t-4 border-t-[#FF9933]' : ''}`}>
                            <h3 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-4">
                                {mode === 'corporate' ? "Vendor Payout" : "Send Money"}
                            </h3>

                            {mode === 'corporate' && (
                                <div className="mb-6 p-4 bg-[#FF9933]/10 border border-[#FF9933]/20 rounded-lg text-xs text-[#FF9933] flex items-center gap-2">
                                    <CheckCircle2 size={14} /> Corporate Mode Active: All disbursements are subject to Audit Rule 4.2
                                </div>
                            )}

                            <div className="grid grid-cols-3 gap-4 mb-8">
                                <div className={`aspect-video rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-colors ${mode === 'personal' ? 'bg-[#FF9933]/10 border-[#FF9933]' : 'bg-white/5 border-white/10'}`}>
                                    <Smartphone className={mode === 'personal' ? "text-[#FF9933] mb-2" : "text-white/60 mb-2"} />
                                    <span className={`text-sm font-bold ${mode === 'personal' ? "text-[#FF9933]" : "text-white/60"}`}>To Mobile</span>
                                </div>
                                <div
                                    onClick={() => router.push("/scan")}
                                    className="aspect-video rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-colors"
                                >
                                    <QrCode className="text-white/60 mb-2" />
                                    <span className="text-sm font-bold text-white/60">Scan QR</span>
                                </div>
                                <div
                                    onClick={() => setIsBankModalOpen(true)}
                                    className="aspect-video rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-colors"
                                >
                                    <ArrowUpRight className="text-white/60 mb-2" />
                                    <span className="text-sm font-bold text-white/60">To Bank</span>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <NeonInput label="Payee Name or UPI ID" placeholder="e.g. aditya@okhdfcbank" />
                                <NeonInput label="Amount (₹)" placeholder="0.00" type="number" className="text-2xl font-mono text-[#138808]" />
                                <NeonButton
                                    onClick={handlePayment}
                                    disabled={payState !== 'idle'}
                                    className="w-full flex items-center justify-center gap-2 font-bold py-4 disabled:opacity-50"
                                >
                                    {payState === 'idle' && (
                                        <>PROCEED TO PAY <Send size={18} /></>
                                    )}
                                    {payState === 'processing' && (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1 }}
                                                className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
                                            />
                                            PROCESSING...
                                        </>
                                    )}
                                    {payState === 'success' && (
                                        <>SUCCESS <CheckCircle2 size={18} /></>
                                    )}
                                </NeonButton>
                            </div>
                        </GlassCard>
                    </section>

                    {/* Linked Accounts & Balance */}
                    <section>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-white">Linked Accounts & Balance</h3>
                            <button
                                onClick={() => setShowAddAccount(true)}
                                className="text-xs text-[#00BFFF] border border-[#00BFFF]/30 px-3 py-1 rounded-full hover:bg-[#00BFFF]/10 flex items-center gap-1"
                            >
                                <Plus size={14} /> Add New
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {accounts.map((bank, i) => (
                                <GlassCard key={i} className={`p-4 relative overflow-hidden group hover:scale-[1.02] transition-transform`}>
                                    <div className={`absolute inset-0 bg-gradient-to-br ${bank.color} opacity-40`} />
                                    <div className="relative z-10 flex flex-col justify-between h-32">
                                        <div className="flex justify-between items-start">
                                            <div className="text-2xl">{bank.logo}</div>
                                            <div className="flex gap-2">
                                                <button onClick={() => deleteAccount(i)} className="p-1 hover:bg-white/10 rounded text-white/40 hover:text-red-500 transition-colors">
                                                    <Trash2 size={14} />
                                                </button>
                                                {i === 0 && <div className="text-xs font-mono bg-black/20 px-2 py-1 rounded text-white/60">Primary</div>}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-white/60 text-xs mb-1">{bank.bank}</div>
                                            <div className="text-lg font-mono text-white mb-2">{bank.ac}</div>
                                            <button
                                                onClick={() => handleCheckBalance(i)}
                                                className="text-xs text-[#00BFFF] font-bold hover:underline"
                                            >
                                                {/* @ts-ignore */}
                                                {bank.balance ? bank.balance : "Check Balance"}
                                            </button>
                                        </div>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Column: History */}
                <div className="lg:col-span-1">
                    <GlassCard className="h-full">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2"><History size={20} /> History</h3>
                            <button onClick={() => alert("Loading full transaction history...")} className="text-xs text-[#00BFFF] hover:underline">View All</button>
                        </div>

                        <div className="space-y-4">
                            {[
                                { name: "Zomato Ltd", amount: "- ₹452.00", date: "Today, 8:40 PM", icon: "🍔" },
                                { name: "Rahul Sharma", amount: "+ ₹2,000.00", date: "Yesterday", icon: "👤" },
                                { name: "Jio Fiber", amount: "- ₹1,178.00", date: "30 Jan", icon: "📡" },
                                { name: "Starbucks", amount: "- ₹350.00", date: "28 Jan", icon: "☕" },
                                { name: "Salary Credited", amount: "+ ₹1,45,000.00", date: "28 Jan", icon: "💼" },
                            ].map((tx, i) => (
                                <div key={i} className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg cursor-pointer transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-lg">{tx.icon}</div>
                                        <div>
                                            <div className="text-sm font-bold text-white">{tx.name}</div>
                                            <div className="text-[10px] text-white/40">{tx.date}</div>
                                        </div>
                                    </div>
                                    <div className={`font-mono font-bold ${tx.amount.startsWith("+") ? "text-[#138808]" : "text-white"}`}>
                                        {tx.amount}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </GlassCard>
                </div>

                {/* Bank Transfer Modal */}
                <Modal isOpen={isBankModalOpen} onClose={() => setIsBankModalOpen(false)} title="Bank Transfer">
                    <div className="space-y-4">
                        <NeonInput label="Account Number" placeholder="XXXXXXXXXXXX" />
                        <NeonInput label="Re-enter Account Number" placeholder="XXXXXXXXXXXX" />
                        <NeonInput label="IFSC Code" placeholder="SBIN000XXXX" />
                        <NeonInput label="Beneficiary Name" placeholder="Full Name" />
                        <NeonButton onClick={() => {
                            setIsBankModalOpen(false);
                            alert("Beneficiary added successfully!");
                        }} className="w-full mt-4">
                            Verify & Proceed
                        </NeonButton>
                    </div>
                </Modal>

                {/* Add Account Modal */}
                <Modal isOpen={showAddAccount} onClose={() => setShowAddAccount(false)} title="Link New Account">
                    <div className="space-y-4">
                        <NeonInput label="Account Number" placeholder="XXXXXXXXXXXX" />
                        <NeonInput label="IFSC Code" placeholder="SBIN000XXXX" />
                        <NeonInput label="Registered Mobile" placeholder="+91 99999 99999" />
                        <NeonButton onClick={addNewAccount} className="w-full mt-4">
                            Secure Link
                        </NeonButton>
                    </div>
                </Modal>

                {/* PIN Verification Modal */}
                <AnimatePresence>
                    {pinModalOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setPinModalOpen(false)} />
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                className="bg-[#0a0a1a] border border-white/10 p-6 rounded-2xl w-full max-w-sm relative z-10"
                            >
                                <button onClick={() => setPinModalOpen(false)} className="absolute top-4 right-4 text-white/40 hover:text-white"><X size={20} /></button>
                                <h3 className="text-xl font-bold text-white mb-6 text-center">Verify Identity</h3>
                                <p className="text-white/40 text-sm text-center mb-6">Enter your 4-digit UPI PIN to view balance.</p>

                                <div className="flex justify-center gap-4 mb-8">
                                    <input
                                        type="password"
                                        maxLength={4}
                                        value={pin}
                                        onChange={(e) => setPin(e.target.value)}
                                        className="bg-transparent text-center text-4xl text-white tracking-[1em] focus:outline-none w-40 border-b border-[#00BFFF]"
                                        autoFocus
                                    />
                                </div>

                                <NeonButton
                                    onClick={verifyPinAndShowBalance}
                                    className="w-full justify-center"
                                >
                                    Verify PIN
                                </NeonButton>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

            </div>
        </main>
    );
}
