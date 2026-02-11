"use client";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { Modal } from "@/components/ui/Modal";
import { GitPullRequest, CheckCircle2, XCircle, Clock, FileText, User } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function WorkflowsPage() {
    const [selectedReq, setSelectedReq] = useState<any>(null);

    const requests = [
        { id: "REQ-9921", type: "Procurement", subject: "5x High-Performance GPU Nodes", requester: "Dr. A. Verma (Research)", dept: "AI Lab", date: "02 Feb 2026", status: "Pending", priority: "High" },
        { id: "REQ-9920", type: "Transfer", subject: "Transfer 10x Monitors to Lab B", requester: "R. Singh (Admin)", dept: "IT Support", date: "01 Feb 2026", status: "Approved", priority: "Low" },
        { id: "REQ-9918", type: "Maintenance", subject: "Server Room A/C Repair", requester: "System Admin", dept: "Infrastructure", date: "30 Jan 2026", status: "Rejected", priority: "Critical" },
    ];

    return (
        <main className="min-h-screen bg-[#050511] p-6 pt-24 pb-20 relative overflow-hidden">

            <header className="max-w-5xl mx-auto mb-8">
                <h1 className="text-4xl font-rajdhani font-bold text-white mb-2 flex items-center gap-3">
                    <GitPullRequest className="text-[#FF9933]" size={36} /> WORKFLOW ENGINE
                </h1>
                <p className="text-white/60 font-outfit">
                    Intelligent Automated Approvals & Audit Trail
                </p>
            </header>

            <div className="max-w-5xl mx-auto space-y-4">
                {requests.map((req, i) => (
                    <GlassCard
                        key={i}
                        className={`p-0 flex flex-col md:flex-row overflow-hidden border-l-4 ${req.priority === 'Critical' ? 'border-l-red-500' :
                                req.priority === 'High' ? 'border-l-[#FF9933]' : 'border-l-[#00BFFF]'
                            }`}
                    >
                        <div className="p-6 flex-1">
                            <div className="flex justify-between items-start mb-2">
                                <div className="text-xs font-mono text-white/40 uppercase tracking-wider">{req.id} • {req.date}</div>
                                <div className={`px-2 py-0.5 rounded text-xs uppercase font-bold ${req.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-500' :
                                        req.status === 'Approved' ? 'bg-green-500/20 text-green-500' :
                                            'bg-red-500/20 text-red-500'
                                    }`}>
                                    {req.status}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-1">{req.subject}</h3>
                            <div className="flex items-center gap-4 text-sm text-white/60">
                                <span className="flex items-center gap-1"><User size={14} /> {req.requester}</span>
                                <span className="flex items-center gap-1"><FileText size={14} /> {req.type}</span>
                            </div>
                        </div>

                        {req.status === 'Pending' && (
                            <div className="bg-white/5 p-6 flex flex-col justify-center gap-3 w-full md:w-48 border-t md:border-t-0 md:border-l border-white/10">
                                <NeonButton
                                    onClick={() => setSelectedReq(req)}
                                    className="!py-2 !text-xs w-full flex items-center justify-center gap-2"
                                >
                                    Review
                                </NeonButton>
                            </div>
                        )}
                        {req.status !== 'Pending' && (
                            <div className="bg-white/5 p-6 flex items-center justify-center w-full md:w-48 border-t md:border-t-0 md:border-l border-white/10">
                                <span className="text-white/30 text-sm italic">Closed</span>
                            </div>
                        )}
                    </GlassCard>
                ))}
            </div>

            {/* Review Modal */}
            <Modal isOpen={!!selectedReq} onClose={() => setSelectedReq(null)} title={`Review Request: ${selectedReq?.id}`}>
                <div className="space-y-6">
                    <div className="bg-white/5 p-4 rounded-lg space-y-2">
                        <div className="flex justify-between border-b border-white/10 pb-2">
                            <span className="text-white/60">Type</span>
                            <span className="text-white font-bold">{selectedReq?.type}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/10 pb-2">
                            <span className="text-white/60">Department</span>
                            <span className="text-white">{selectedReq?.dept}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-white/60">Estimated Cost</span>
                            <span className="text-white font-mono">₹8,50,000</span>
                        </div>
                    </div>

                    <div className="text-sm text-white/60 bg-blue-500/10 p-3 rounded border border-blue-500/20">
                        <div className="flex gap-2 mb-1 text-blue-400 font-bold"><Clock size={16} /> Compliance Check</div>
                        Request adheres to Procurement Rule 12.B (RUSA Guidelines). No prior rejections found.
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <NeonButton
                            variant="secondary"
                            onClick={() => { setSelectedReq(null); alert("Request Approved & P.O. Generated"); }}
                            className="bg-[#138808]/10 border-[#138808] text-[#138808] hover:bg-[#138808]/20 flex justify-center gap-2"
                        >
                            <CheckCircle2 size={18} /> Approve
                        </NeonButton>
                        <button
                            onClick={() => { setSelectedReq(null); alert("Request Returned for Clarification"); }}
                            className="border border-red-500 text-red-500 rounded-lg font-bold hover:bg-red-500/10 transition-colors flex items-center justify-center gap-2"
                        >
                            <XCircle size={18} /> Reject
                        </button>
                    </div>
                </div>
            </Modal>

        </main>
    )
}
