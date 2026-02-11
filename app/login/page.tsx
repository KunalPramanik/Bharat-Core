"use client";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { Fingerprint, ScanFace, ShieldCheck, Lock, ChevronRight, Terminal, Cpu, Wifi } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function LoginPage() {
    const router = useRouter();

    // System Boot State
    const [isSystemReady, setIsSystemReady] = useState(false);
    const [bootLogs, setBootLogs] = useState<string[]>([]);

    // Auth State
    const [authStep, setAuthStep] = useState<'login' | 'mfa'>('login');
    const [loginMode, setLoginMode] = useState<'biometric' | 'password'>('biometric');
    const [authStatus, setAuthStatus] = useState<'idle' | 'scanning' | 'success' | 'failed'>('idle');
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");

    // Simulate Secure Boot Sequence
    useEffect(() => {
        const sequence = [
            "Initializing BharatCore Secure Kernel v2.4...",
            "Verifying Integrity of Encrypted Storage (AES-256)...",
            "Establishing Secure Tunnel to National Gateway...",
            "Loading Biometric Drivers (Aadhaar API v4)...",
            "Checking Geo-Location Compliance...",
            "SYSTEM SECURE. LAUNCHING GATEWAY."
        ];

        let delay = 0;
        sequence.forEach((log, index) => {
            delay += Math.random() * 800 + 400;
            setTimeout(() => {
                setBootLogs(prev => [...prev, log]);
                if (index === sequence.length - 1) {
                    setTimeout(() => setIsSystemReady(true), 800);
                }
            }, delay);
        });
    }, []);

    const handleBiometricAuth = async () => {
        setAuthStatus('scanning');
        setTimeout(() => {
            setAuthStatus('success');
            setTimeout(() => {
                setAuthStep('mfa'); // Move to 2FA
                setAuthStatus('idle'); // Reset for MFA view
            }, 1000);
        }, 2000);
    };

    const handlePasswordLogin = () => {
        setAuthStatus('scanning');
        setTimeout(() => {
            setAuthStatus('success');
            setTimeout(() => {
                setAuthStep('mfa'); // Move to 2FA
                setAuthStatus('idle');
            }, 1000);
        }, 1500);
    };

    const handleMFAVerify = () => {
        if (otp.length === 6) {
            router.push('/dashboard');
        } else {
            alert("Please enter a valid 6-digit OTP (Simulated: Any 6 digits)");
        }
    };

    // Rendering Boot Sequence
    if (!isSystemReady) {
        return (
            <main className="min-h-screen bg-black font-mono text-green-500 p-8 flex flex-col justify-end pb-20">
                <div className="max-w-2xl">
                    {bootLogs.map((log, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="mb-2 flex items-center gap-2"
                        >
                            <span className="text-white/40">[{new Date().toLocaleTimeString()}]</span>
                            {i === bootLogs.length - 1 && !isSystemReady ? <span className="animate-pulse">_</span> : <ShieldCheck size={14} />}
                            {log}
                        </motion.div>
                    ))}
                </div>
                <div className="absolute top-8 right-8 text-right space-y-2">
                    <div className="flex items-center gap-2 text-blue-400"><Cpu size={16} /> CORE: ONLINE</div>
                    <div className="flex items-center gap-2 text-blue-400"><Wifi size={16} /> NET: ENCRYPTED</div>
                    <div className="flex items-center gap-2 text-yellow-500"><Lock size={16} /> BOOT: SECURE</div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#050511] flex flex-col items-center justify-center p-6 relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF9933]/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#00BFFF]/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="mb-12 text-center z-10">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-3 mb-4 border border-white/10 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md"
                >
                    <ShieldCheck className="text-[#138808]" size={20} />
                    <span className="text-white/60 text-sm font-rajdhani tracking-widest uppercase">Secure Government Gateway v2.4</span>
                </motion.div>
                <h1 className="text-5xl font-rajdhani font-bold text-white mb-2 tracking-wide">BHARAT<span className="text-[#FF9933]">CORE</span></h1>
                <p className="text-white/40 font-outfit text-lg">Next-Gen Governance Operating System</p>
            </div>

            <div className="relative z-10 w-full max-w-md">
                {/* Floating Lock Icon - Outside Card to avoid clipping */}
                <div className="absolute left-1/2 -translate-x-1/2 -top-10 z-20">
                    <div className="w-20 h-20 bg-[#050511] rounded-full flex items-center justify-center border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                        <Lock className="text-[#FF9933]" size={32} />
                    </div>
                </div>

                <GlassCard className="p-8 pt-16 border-t-4 border-t-[#FF9933]">
                    <div className="text-center space-y-6">
                        <AnimatePresence mode="wait">
                            {authStep === 'login' ? (
                                <motion.div
                                    key="login-step"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                >
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-1">Identity Verification</h2>
                                        <p className="text-white/40 text-sm mb-6">
                                            {loginMode === 'biometric' ? "Scan Biometrics Level-4" : "Enter Secure Credentials"}
                                        </p>
                                    </div>

                                    {loginMode === 'biometric' ? (
                                        <>
                                            <div className="py-4 relative flex justify-center">
                                                {authStatus === 'idle' && (
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={handleBiometricAuth}
                                                        className="w-24 h-24 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/30 flex items-center justify-center relative group cursor-pointer"
                                                    >
                                                        <Fingerprint size={48} className="text-[#00BFFF] group-hover:opacity-100 transition-opacity opacity-80" />
                                                        <div className="absolute inset-0 rounded-full border border-[#00BFFF] opacity-20 group-hover:animate-ping" />
                                                    </motion.button>
                                                )}

                                                {authStatus === 'scanning' && (
                                                    <div className="w-24 h-24 rounded-full bg-[#FF9933]/10 border border-[#FF9933]/30 flex items-center justify-center relative">
                                                        <ScanFace size={48} className="text-[#FF9933]" />
                                                        <motion.div
                                                            className="absolute w-full h-[2px] bg-[#FF9933] top-0 shadow-[0_0_10px_#FF9933]"
                                                            animate={{ top: ["0%", "100%", "0%"] }}
                                                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                                        />
                                                    </div>
                                                )}

                                                {authStatus === 'success' && (
                                                    <div className="w-24 h-24 rounded-full bg-[#138808]/10 border border-[#138808]/30 flex items-center justify-center">
                                                        <ShieldCheck size={48} className="text-[#138808]" />
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    ) : (
                                        <div className="space-y-4 py-4">
                                            <input
                                                type="text"
                                                defaultValue="officer@bharat.gov.in"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-[#FF9933] outline-none"
                                            />
                                            <input
                                                type="password"
                                                placeholder="Secure Password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-[#FF9933] outline-none"
                                            />
                                            <NeonButton
                                                onClick={handlePasswordLogin}
                                                className="w-full justify-center"
                                                disabled={!password || authStatus === 'success'}
                                            >
                                                {authStatus === 'success' ? "Authenticating..." : "Login"}
                                            </NeonButton>
                                        </div>
                                    )}

                                    <div className="pt-6 border-t border-white/5 mt-4">
                                        <button
                                            onClick={() => setLoginMode(prev => prev === 'biometric' ? 'password' : 'biometric')}
                                            className="w-full flex items-center justify-center gap-2 text-sm text-[#00BFFF] hover:underline"
                                        >
                                            {loginMode === 'biometric' ? "Use Password" : "Use Biometrics"} <ChevronRight size={14} />
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="mfa-step"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="space-y-6"
                                >
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-1">Two-Factor Auth</h2>
                                        <p className="text-white/40 text-sm">Enter the One-Time-Password sent to your secure device.</p>
                                    </div>

                                    <div className="flex justify-center gap-2">
                                        <input
                                            type="text"
                                            maxLength={6}
                                            placeholder="000000"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            className="w-48 text-center text-3xl tracking-[0.5em] bg-black/50 border border-[#00BFFF] rounded-lg py-3 text-[#00BFFF] outline-none placeholder:text-white/10 font-mono"
                                            autoFocus
                                        />
                                    </div>

                                    <NeonButton
                                        onClick={handleMFAVerify}
                                        className="w-full justify-center"
                                        disabled={otp.length !== 6}
                                    >
                                        Verify & Access Core
                                    </NeonButton>

                                    <div className="text-xs text-white/30">
                                        Resend Code in 24s...
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </GlassCard>
            </div>

            <div className="mt-8 text-white/20 text-xs font-mono text-center">
                SESSION ID: {Math.random().toString(36).substring(7).toUpperCase()} • MILITARY GRADE ENCRYPTION
            </div>
        </main>
    )
}
