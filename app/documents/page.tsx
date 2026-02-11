"use client";
import { GlassCard } from "@/components/ui/GlassCard";
import { Copy, Download, Share2, FileCheck, ShieldCheck, Search, Upload, Eye } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { NeonButton } from "@/components/ui/NeonButton";
import { motion } from "framer-motion";

export default function DocumentsPage() {
    const [selectedDoc, setSelectedDoc] = useState<any>(null);
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [isDownloading, setIsDownloading] = useState<string | null>(null);

    const docs = [
        { name: "Aadhaar Card", id: "XXXX-XXXX-9021", status: "Verified", type: "Identity" },
        { name: "PAN Card", id: "ABCDE1234F", status: "Verified", type: "Tax" },
        { name: "Driving License", id: "KA-01-2022-004512", status: "Active", type: "Transport" },
        { name: "COVID-19 Vaccination", id: "Beneficiary #5541", status: "Verified", type: "Health" },
        { name: "Class XII Marksheet", id: "CBSE/2018/55124", status: "Verified", type: "Education" },
    ];

    const handleDownload = (name: string) => {
        setIsDownloading(name);
        setTimeout(() => {
            setIsDownloading(null);
            alert(`Downloaded ${name} successfully!`);
        }, 2000);
    };

    return (
        <main className="min-h-screen bg-[#050511] p-6 pt-24 pb-20 relative overflow-hidden">
            <div className="max-w-4xl mx-auto z-10 relative">
                <header className="mb-8 flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl font-rajdhani font-bold text-white mb-2 flex items-center gap-3">
                            <ShieldCheck className="text-[#138808]" size={36} /> DIGILOCKER
                        </h1>
                        <p className="text-white/60 font-outfit">Secure cloud storage for all your verified government documents.</p>
                    </div>
                    <div className="flex gap-3">
                        <NeonButton
                            variant="secondary"
                            onClick={() => setIsUploadOpen(true)}
                            className="!py-2 !px-4 flex items-center gap-2"
                        >
                            <Upload size={18} /> Upload Doc
                        </NeonButton>
                        <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition-colors flex items-center gap-2">
                            <Share2 size={18} /> Share Locker
                        </button>
                    </div>
                </header>

                <div className="grid gap-4">
                    {docs.map((doc, i) => (
                        <GlassCard key={i} className="flex flex-col md:flex-row md:items-center justify-between p-6 group">
                            <div className="flex items-start gap-4 mb-4 md:mb-0">
                                <div className="p-4 rounded-xl bg-white/5 border border-white/10 group-hover:border-[#00BFFF]/50 transition-colors">
                                    <FileCheck size={28} className="text-white/60 group-hover:text-[#00BFFF]" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white font-rajdhani">{doc.name}</h3>
                                    <div className="flex items-center gap-3 mt-1 text-sm text-white/40 font-mono">
                                        <span>{doc.id}</span>
                                        <button title="Copy ID" onClick={() => alert("Copied to clipboard!")}>
                                            <Copy size={12} className="hover:text-white" />
                                        </button>
                                    </div>
                                    <div className="mt-2 text-xs text-[#138808] border border-[#138808]/30 bg-[#138808]/10 px-2 py-0.5 rounded w-fit uppercase tracking-wider">
                                        {doc.status}
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setSelectedDoc(doc)}
                                    className="flex-1 md:flex-none px-4 py-2 rounded-lg border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition-colors text-sm font-outfit flex items-center gap-2 justify-center">
                                    <Eye size={16} /> View
                                </button>
                                <button
                                    onClick={() => handleDownload(doc.name)}
                                    className="flex-1 md:flex-none px-4 py-2 rounded-lg bg-[#FF9933] text-black font-bold hover:bg-[#ffaa4f] transition-colors text-sm font-outfit flex items-center gap-2 justify-center"
                                >
                                    {isDownloading === doc.name ? (
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ repeat: Infinity, duration: 1 }}
                                            className="w-4 h-4 border-2 border-black border-t-transparent rounded-full"
                                        />
                                    ) : (
                                        <Download size={16} />
                                    )}
                                    Download
                                </button>
                            </div>
                        </GlassCard>
                    ))}
                </div>

                {/* View Document Modal */}
                <Modal isOpen={!!selectedDoc} onClose={() => setSelectedDoc(null)} title={selectedDoc?.name || "Document Viewer"}>
                    <div className="flex flex-col items-center gap-6">
                        <div className="w-full h-64 bg-slate-900 rounded-lg flex items-center justify-center border border-white/10 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('https://www.india.gov.in/sites/upload_files/npi/files/aadhaar_logo.png')] bg-contain bg-center bg-no-repeat opacity-20 grayscale group-hover:grayscale-0 transition-all duration-500" />
                            <div className="z-10 text-center">
                                <ShieldCheck size={48} className="text-[#138808] mx-auto mb-2" />
                                <h4 className="text-white font-bold text-xl uppercase tracking-widest">Verified Document</h4>
                                <p className="text-white/40 text-sm font-mono mt-1">Digital Signature Present</p>
                            </div>
                        </div>
                        <div className="w-full space-y-2">
                            <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                                <span className="text-white/40">Document ID</span>
                                <span className="text-white font-mono">{selectedDoc?.id}</span>
                            </div>
                            <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                                <span className="text-white/40">Issuer</span>
                                <span className="text-white">Govt of India</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-white/40">Date of Issue</span>
                                <span className="text-white">01 Jan 2024</span>
                            </div>
                        </div>
                        <NeonButton onClick={() => setSelectedDoc(null)} className="w-full">Close Viewer</NeonButton>
                    </div>
                </Modal>

                {/* Upload Modal */}
                <Modal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} title="Upload Document">
                    <div className="space-y-6">
                        <div className="border-2 border-dashed border-white/20 rounded-xl p-10 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors cursor-pointer">
                            <Upload size={32} className="text-[#00BFFF] mb-4" />
                            <p className="text-white font-bold">Click to upload or drag & drop</p>
                            <p className="text-white/40 text-sm mt-1">PDF, JPG, PNG (Max 5MB)</p>
                        </div>
                        <NeonButton onClick={() => {
                            setIsUploadOpen(false);
                            alert("Document queued for verification!");
                        }} className="w-full">
                            Submit for Verification
                        </NeonButton>
                    </div>
                </Modal>
            </div>
        </main>
    );
}
