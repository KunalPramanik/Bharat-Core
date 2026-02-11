"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface Column {
    header: string;
    accessor: string;
    className?: string;
    render?: (row: any) => React.ReactNode;
}

interface NeonTableProps {
    columns: Column[];
    data: any[];
    onRowClick?: (row: any) => void;
}

export const NeonTable = ({ columns, data, onRowClick }: NeonTableProps) => {
    return (
        <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-md">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-white/10 bg-white/5">
                            {columns.map((col, i) => (
                                <th
                                    key={i}
                                    className={cn(
                                        "px-6 py-4 font-rajdhani font-bold uppercase tracking-wider text-white/40",
                                        col.className
                                    )}
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {data.map((row, i) => (
                            <motion.tr
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => onRowClick && onRowClick(row)}
                                className={cn(
                                    "group transition-colors hover:bg-white/5",
                                    onRowClick && "cursor-pointer"
                                )}
                            >
                                {columns.map((col, j) => (
                                    <td key={j} className="px-6 py-4 text-white/80 font-outfit">
                                        {col.render ? col.render(row) : row[col.accessor]}
                                    </td>
                                ))}
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {data.length === 0 && (
                <div className="p-8 text-center text-white/30 font-mono">No Records Found</div>
            )}
        </div>
    );
};
