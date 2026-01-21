"use client";
import { motion } from "framer-motion";

interface SphereProps {
    color?: string; // e.g., "from-yellow-400 to-orange-500"
    size?: number | string;
    className?: string;
    blur?: boolean;
    delay?: number;
}

export function Sphere({ color = "from-brand-yellow to-brand-orange", size = 100, className = "", blur = false, delay = 0 }: SphereProps) {
    return (
        <motion.div
            initial={{ y: 0 }}
            animate={{ y: [-20, 0, -20] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay: delay }}
            className={`rounded-full bg-gradient-to-br ${color} shadow-xl ${className}`}
            style={{
                width: size,
                height: size,
                filter: blur ? "blur(4px)" : "none",
                backdropFilter: blur ? "blur(2px)" : "none", // glass effect attempt
            }}
        >
            {/* Shine effect */}
            <div className="absolute top-[15%] left-[15%] w-[20%] h-[20%] bg-white/40 rounded-full blur-[2px]" />
            {/* Bottom shadow reflection simulation */}
            <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[30%] bg-black/10 rounded-full blur-[8px]" />
        </motion.div>
    );
}
