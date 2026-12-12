import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Globe, Smartphone, Landmark, BrainCircuit } from 'lucide-react';

// Using your imported local assets
import react from "../assets/gellary/react.jpg";
import next from "../assets/gellary/next.jpg";
import typescript from "../assets/gellary/typescript.jpg";
import flutter from "../assets/gellary/flutter.jpg";
import java from "../assets/gellary/java.jpg";
import postgresql from "../assets/gellary/postgresql.jpg";
import spring from "../assets/gellary/spring.jpg";
import swift from "../assets/gellary/swift.jpg";
import python from "../assets/gellary/python.jpg";
import pytorch from "../assets/gellary/pytorch.jpg";

const techCircles = [
    {
        id: "web",
        label: "Web Core",
        icon: <Globe className="w-6 h-6 md:w-8 md:h-8"/>,
        subIcons: [react, next, typescript],
        // Use viewport units (vw/vh) with x/y for GPU acceleration
        initialPos: { x: '5vw', y: '10vh' },
        animatePos: { x: '50vw', y: '40vh' },
        duration: 15
    },
    {
        id: "banking",
        label: "FinTech Systems",
        icon: <Landmark className="w-6 h-6 md:w-8 md:h-8"/>,
        subIcons: [java, postgresql, spring],
        initialPos: { x: '70vw', y: '30vh' },
        animatePos: { x: '10vw', y: '5vh' },
        duration: 20
    },
    {
        id: "mobile",
        label: "Mobile Ecosystem",
        icon: <Smartphone className="w-6 h-6 md:w-8 md:h-8"/>,
        subIcons: [flutter, swift],
        initialPos: { x: '10vw', y: '60vh' },
        animatePos: { x: '60vw', y: '20vh' },
        duration: 25
    },
    {
        id: "ai",
        label: "Intelligence Lab",
        icon: <BrainCircuit className="w-6 h-6 md:w-8 md:h-8"/>,
        subIcons: [python, pytorch],
        initialPos: { x: '60vw', y: '5vh' },
        animatePos: { x: '15vw', y: '65vh' },
        duration: 18
    }
];

export default function TechMatrix() {
    // Memoize the circles to prevent unnecessary re-renders
    const renderedCircles = useMemo(() => techCircles.map((circle) => (
        <motion.div
            key={circle.id}
            initial={circle.initialPos}
            animate={circle.animatePos}
            transition={{
                duration: circle.duration,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear" // Linear is easier on the CPU for continuous loops
            }}
            style={{
                willChange: "transform", // Hints GPU optimization
                position: 'absolute'
            }}
            className="flex flex-col items-center group cursor-default"
        >
            <motion.div
                whileHover={{ scale: 1.05, rotate: 1 }}
                className="relative w-28 h-28 md:w-52 md:h-52 rounded-[2.5rem] bg-white/80 backdrop-blur-xl border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center transition-all duration-500 hover:border-blue-200"
            >
                <div className="hidden md:flex text-slate-300 mb-4 group-hover:text-blue-600 transition-colors duration-500">
                    {circle.icon}
                </div>

                <div className="flex gap-3 md:gap-4 px-4 flex-wrap justify-center items-center">
                    {circle.subIcons.map((imgSrc, index) => (
                        <img
                            key={index}
                            src={imgSrc}
                            alt="technology icon"
                            loading="lazy"
                            className="w-6 h-6 md:w-10 md:h-10 object-contain rounded-md"
                        />
                    ))}
                </div>
            </motion.div>

            <div className="mt-6 text-center">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] block group-hover:text-blue-900 transition-colors">
                    {circle.label}
                </span>
            </div>
        </motion.div>
    )), []);

    return (
        <section id="technology" className="relative py-32 bg-white overflow-hidden min-h-[850px] border-y border-slate-50 contain-paint">

            {/* Background Orbs - Reduced blur radius for better GPU performance */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-50/50 blur-[100px] rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-50/40 blur-[80px] rounded-full" />
            </div>

            <div className="relative z-10 container mx-auto px-6 mb-20 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.5em] mb-4 block">
                        Full-Stack Capability
                    </span>
                    <h3 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
                        Engineering <br />
                        <span className="text-blue-600 italic">Matrix.</span>
                    </h3>
                </motion.div>
            </div>

            {/* Animation Canvas */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                {renderedCircles}
            </div>
        </section>
    );
}