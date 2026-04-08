import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Smartphone, Landmark, BrainCircuit } from 'lucide-react';

const techCircles = [
    {
        id: "web",
        label: "Web Core",
        icon: <Globe className="w-6 h-6 md:w-8 md:h-8"/>,
        subIcons: [
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
        ],
        xRange: ["5%", "55%"],
        yRange: ["15%", "45%"],
        duration: 15
    },
    {
        id: "banking",
        label: "FinTech Systems",
        icon: <Landmark className="w-6 h-6 md:w-8 md:h-8"/>,
        subIcons: [
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg"
        ],
        xRange: ["70%", "10%"],
        yRange: ["35%", "5%"],
        duration: 20
    },
    {
        id: "mobile",
        label: "Mobile Ecosystem",
        icon: <Smartphone className="w-6 h-6 md:w-8 md:h-8"/>,
        subIcons: [
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg"
        ],
        xRange: ["10%", "65%"],
        yRange: ["65%", "25%"],
        duration: 25
    },
    {
        id: "ai",
        label: "Intelligence Lab",
        icon: <BrainCircuit className="w-6 h-6 md:w-8 md:h-8"/>,
        subIcons: [
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg"
        ],
        xRange: ["65%", "15%"],
        yRange: ["10%", "70%"],
        duration: 18
    }
];

export default function TechMatrix() {
    return (
        /* FIX 1: Ensure 'relative' is present.
           Framer Motion needs this to calculate scroll offsets for children.
        */
        <section id="technology" className="relative py-32 bg-white overflow-hidden min-h-[800px] border-y border-slate-50">

            {/* Soft Ambient Blending Orbs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-50/40 blur-[140px] rounded-full animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-50/30 blur-[120px] rounded-full" />
            </div>

            {/* Section Header */}
            <div className="relative z-30 container mx-auto px-6 mb-20 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} // Helpful for performance
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl"
                >
                    <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.5em] mb-4 block">
                        Full-Stack Capability
                    </span>
                    <h3 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-none">
                        Engineering <br />
                        <span className="text-blue-600 italic">Matrix.</span>
                    </h3>
                </motion.div>
            </div>

            {/* Animation Canvas */}
            <div className="absolute inset-0 w-full h-full pt-32">
                {techCircles.map((circle) => (
                    <motion.div
                        key={circle.id}
                        initial={{ left: circle.xRange[0], top: circle.yRange[0] }}
                        animate={{
                            left: circle.xRange,
                            top: circle.yRange,
                        }}
                        transition={{
                            duration: circle.duration,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut"
                        }}
                        className="absolute flex flex-col items-center group cursor-default"
                    >
                        <motion.div
                            whileHover={{ scale: 1.05, rotate: 2 }}
                            className="relative w-32 h-32 md:w-56 md:h-56 rounded-[3rem] bg-white/70 backdrop-blur-2xl border border-white shadow-[0_30px_70px_-10px_rgba(0,0,0,0.1)] flex flex-col items-center justify-center transition-all duration-700 hover:border-blue-200 hover:bg-white/95"
                        >
                            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="hidden md:flex text-slate-300 mb-6 group-hover:text-blue-600 transition-colors duration-500">
                                {circle.icon}
                            </div>

                            <div className="flex gap-3 md:gap-5 px-4 flex-wrap justify-center items-center">
                                {circle.subIcons.map((url, index) => (
                                    <img
                                        key={index}
                                        src={url}
                                        alt="tech logo"
                                        loading="lazy"
                                        decoding="async"
                                        /* FIX 2: If you use fetchPriority, it must be camelCase */
                                        fetchPriority="low"
                                        className="w-6 h-6 md:w-10 md:h-10 object-contain transform group-hover:scale-110"
                                    />
                                ))}
                            </div>
                        </motion.div>

                        <div className="mt-8 text-center">
                            <span className="text-slate-400 text-[9px] md:text-[11px] font-black uppercase tracking-[0.4em] block transition-colors group-hover:text-blue-900">
                                {circle.label}
                            </span>
                            <div className="w-6 h-[2px] bg-slate-100 mx-auto mt-3 group-hover:w-12 group-hover:bg-blue-600 transition-all duration-700" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}