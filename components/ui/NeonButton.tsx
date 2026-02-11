"use client";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface NeonButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "secondary" | "accent";
}

export const NeonButton = ({ children, className, variant = "primary", ...props }: NeonButtonProps) => {
    const colors = {
        primary: "border-[#FF9933] text-[#FF9933] shadow-[0_0_10px_rgba(255,153,51,0.3)] hover:bg-[#FF9933]/10 hover:shadow-[0_0_20px_rgba(255,153,51,0.6)]",
        secondary: "border-[#138808] text-[#138808] shadow-[0_0_10px_rgba(19,136,8,0.3)] hover:bg-[#138808]/10 hover:shadow-[0_0_20px_rgba(19,136,8,0.6)]",
        accent: "border-[#00BFFF] text-[#00BFFF] shadow-[0_0_10px_rgba(0,191,255,0.3)] hover:bg-[#00BFFF]/10 hover:shadow-[0_0_20px_rgba(0,191,255,0.6)]",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "relative px-8 py-3 rounded-lg border font-rajdhani font-bold tracking-widest uppercase transition-all duration-300",
                colors[variant],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
};
