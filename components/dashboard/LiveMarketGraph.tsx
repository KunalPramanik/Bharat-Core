"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface LiveMarketGraphProps {
    data: number[];
    color?: string;
    height?: number;
    width?: number;
    label?: string;
    currentValue?: string;
    change?: number;
}

export const LiveMarketGraph = ({
    data,
    color = "#138808",
    height = 200,
    width = 100, // percentage or relative unit usually, but let's assume we use full width of container
    label,
    currentValue,
    change = 0
}: LiveMarketGraphProps) => {

    const pathDefinition = useMemo(() => {
        if (data.length < 2) return "";

        const max = Math.max(...data);
        const min = Math.min(...data);
        const range = max - min || 1;

        // Create points for SVG path
        // X distributed evenly from 0 to 100%
        // Y scaled from 0 (bottom) to 100 (top) - wait, SVG Y is top-down
        
        const points = data.map((val, i) => {
            const x = (i / (data.length - 1)) * 100; // 0 to 100
            const y = 100 - ((val - min) / range) * 80 - 10; // keep some padding
            return `${x},${y}`;
        });

        return `M ${points.join(" L ")}`;
    }, [data]);

    return (
        <div className="w-full h-full flex flex-col">
            {(label || currentValue) && (
                <div className="flex justify-between items-end mb-2 px-2">
                    <div>
                        <div className="text-xs text-white/40 uppercase tracking-wider">{label}</div>
                        <div className="text-xl font-mono font-bold text-white">{currentValue}</div>
                    </div>
                    <div className={`text-sm font-mono ${change >= 0 ? "text-[#138808]" : "text-red-500"}`}>
                        {change > 0 ? "+" : ""}{change.toFixed(2)}%
                    </div>
                </div>
            )}
            
            <div className="flex-1 relative w-full overflow-hidden bg-white/5 rounded-lg border border-white/5">
                <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full"
                >
                    {/* Gradient Fill - Optional */}
                     <defs>
                        <linearGradient id={`gradient-${label}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={color} stopOpacity="0.2" />
                            <stop offset="100%" stopColor={color} stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    
                    {/* Area path would need to close the loop, let's stick to line for now or simple area */}
                    
                    <motion.path
                        d={pathDefinition}
                        fill="none"
                        stroke={color}
                        strokeWidth="2"
                        initial={false}
                        animate={{ d: pathDefinition }}
                        transition={{ duration: 0.5, ease: "linear" }}
                    />
                </svg>
                
                {/* Current Price Indicator Line */}
                 <motion.div 
                    className="absolute right-0 top-0 bottom-0 border-l border-white/10 border-dashed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                />
            </div>
        </div>
    );
};
