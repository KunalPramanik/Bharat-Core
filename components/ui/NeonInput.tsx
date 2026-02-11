"use client";
import { cn } from "@/lib/utils";

interface NeonInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const NeonInput = ({ className, label, ...props }: NeonInputProps) => {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && (
                <label className="text-xs font-rajdhani uppercase tracking-widest text-slate-400 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                <input
                    className={cn(
                        "w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 outline-none text-slate-100 placeholder:text-slate-600 font-outfit transition-all duration-300 focus:border-[#FF9933] focus:shadow-[0_0_15px_rgba(255,153,51,0.2)]",
                        className
                    )}
                    {...props}
                />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#FF9933]/0 via-[#FF9933]/10 to-[#FF9933]/0 opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity duration-500" />
            </div>
        </div>
    );
};
