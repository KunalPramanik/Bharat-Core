import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { MoveRight, ShieldCheck, Globe, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-grid-white relative overflow-hidden flex flex-col items-center justify-center p-4">
      <Navbar />

      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#FF9933] rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#138808] rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse-slow" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="z-10 text-center max-w-5xl mx-auto space-y-8 mt-20 md:mt-32">
        <h1 className="text-7xl md:text-9xl font-rajdhani font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 drop-shadow-2xl">
          DIGITAL <br />
          <span className="text-glow text-[#FF9933]">BHARAT</span>
        </h1>

        <p className="text-xl md:text-2xl text-blue-100/60 font-outfit max-w-2xl mx-auto">
          The unified operating system for the next generation of Indian governance, commerce, and identity.
        </p>

        <div className="flex gap-4 justify-center pt-8">
          <Link href="/login">
            <NeonButton variant="primary" type="button">Access Core <MoveRight className="inline ml-2 w-5 h-5" /></NeonButton>
          </Link>
          <NeonButton variant="accent">Documentation</NeonButton>
        </div>
      </div>

      {/* Grid of Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-6xl w-full z-10 px-4 mb-20">
        <GlassCard className="h-64 flex flex-col justify-between group border-l-4 border-l-[#00BFFF]">
          <div className="p-3 bg-white/5 w-fit rounded-lg"><ShieldCheck className="text-[#00BFFF]" size={32} /></div>
          <div>
            <h3 className="text-2xl font-rajdhani font-bold mb-2 group-hover:text-[#00BFFF] transition-colors">Secure Identity</h3>
            <p className="text-white/60 text-sm font-outfit">Biometric integration with next-gen encryption for seamless citizen access.</p>
          </div>
        </GlassCard>

        <GlassCard className="h-64 flex flex-col justify-between group md:mt-12 border-l-4 border-l-[#FF9933]">
          <div className="p-3 bg-white/5 w-fit rounded-lg"><Globe className="text-[#FF9933]" size={32} /></div>
          <div>
            <h3 className="text-2xl font-rajdhani font-bold mb-2 group-hover:text-[#FF9933] transition-colors">Global Trade</h3>
            <p className="text-white/60 text-sm font-outfit">Real-time market connectors and cross-border payment gateways.</p>
          </div>
        </GlassCard>

        <GlassCard className="h-64 flex flex-col justify-between group border-l-4 border-l-[#138808]">
          <div className="p-3 bg-white/5 w-fit rounded-lg"><Zap className="text-[#138808]" size={32} /></div>
          <div>
            <h3 className="text-2xl font-rajdhani font-bold mb-2 group-hover:text-[#138808] transition-colors">Infra-Speed</h3>
            <p className="text-white/60 text-sm font-outfit">Low-latency government service delivery powered by edge computing.</p>
          </div>
        </GlassCard>
      </div>

      <footer className="mt-auto mb-10 text-white/20 text-sm font-rajdhani tracking-widest uppercase">
        Powered by BharatCore Systems © 2026
      </footer>
    </main>
  );
}
