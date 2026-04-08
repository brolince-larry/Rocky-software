import React from 'react';
import { motion } from 'framer-motion';
import {
    Globe, Monitor, Smartphone,
    BrainCircuit, BarChart3, ShieldCheck, ArrowUpRight
} from 'lucide-react';

// Optimized imports (Assuming you are using the Vite Image Optimizer)
import enterprise from '../assets/gellary/enterprise.png';
import data from '../assets/gellary/data.png';
import mobile from '../assets/gellary/mobile.png';
import secure from '../assets/gellary/secure.png';
import ui from '../assets/gellary/ui.png';
import Ai from '../assets/gellary/ai.png';

const services = [
    {
        title: "Enterprise Web Systems",
        desc: "High-availability ecosystems using React and Laravel. Engineered to secure operations 99% from unauthorized access.",
        icon: <Globe size={24} />,
        img: enterprise,
        tag: "Scalable",
        color: "group-hover:bg-blue-600"
    },
    {
        title: "UI/UX Lab",
        desc: "Visually breathtaking interfaces crafted for high conversion, user retention, and emotional resonance.",
        icon: <Monitor size={24} />,
        img: ui,
        tag: "Modern",
        color: "group-hover:bg-purple-600"
    },
    {
        title: "Native Mobile Apps",
        desc: "High-performance iOS and Android solutions utilizing Swift, Flutter, and the latest hardware capabilities.",
        icon: <Smartphone size={24} />,
        img: mobile,
        tag: "Cross-Platform",
        color: "group-hover:bg-emerald-600"
    },
    {
        title: "Cognitive AI",
        desc: "Seamless integration of LLMs and custom RAG pipelines to provide your business a definitive intelligent edge.",
        icon: <BrainCircuit size={24} />,
        img: Ai,
        tag: "AI First",
        color: "group-hover:bg-orange-600"
    },
    {
        title: "Data Intelligence",
        desc: "Real-time analytics dashboards providing deep-layer insights for precise, data-driven executive decisions.",
        icon: <BarChart3 size={24} />,
        img: data,
        tag: "Analytics",
        color: "group-hover:bg-blue-500"
    },
    {
        title: "Fintech Architectures",
        desc: "PCI-DSS compliant financial systems with native M-Pesa, Stripe, and global payment gateway integrations.",
        icon: <ShieldCheck size={24} />,
        img: secure,
        tag: "Secure",
        color: "group-hover:bg-slate-900"
    }
];

export default function Services() {
    return (
        <section id="services" className="relative py-32 bg-white overflow-hidden">
            {/* Subtle Aesthetic Accents */}
            <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-blue-50/50 blur-[120px] rounded-full -z-10" />

            <div className="max-w-7xl mx-auto px-6">
                {/* Modern Header Section */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-block px-4 py-1.5 mb-6 text-[11px] font-bold tracking-[0.4em] uppercase text-blue-600 bg-blue-50 rounded-full">
                                Capabilities
                            </span>
                            <h3 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[0.95]">
                                Engineering for <br />
                                <span className="text-blue-600">Digital Leaders.</span>
                            </h3>
                        </motion.div>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-slate-500 text-xl font-medium max-w-sm leading-relaxed border-l-2 border-blue-100 pl-8"
                    >
                        Precision engineering meets creative strategy to build products that redefine industries.
                    </motion.p>
                </div>

                {/* Evolutionized Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -15 }}
                            className="group relative bg-slate-50 rounded-[3rem] p-5 border border-slate-200/60 hover:border-blue-300 transition-all duration-700"
                        >
                            {/* Image Container with Premium Blending */}
                            <div className="relative h-72 overflow-hidden rounded-[2.2rem] mb-10 shadow-inner bg-slate-200">
                                <img
                                    src={service.img}
                                    alt={service.title}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out grayscale-[20%] group-hover:grayscale-0"
                                />
                                {/* Glass Tag */}
                                <div className="absolute top-5 right-5 bg-white/70 backdrop-blur-md border border-white/50 text-slate-900 px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                                    {service.tag}
                                </div>
                                {/* Darkening Overlay on Hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>

                            <div className="px-4 pb-6">
                                {/* Morphing Icon */}
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-xl transition-all duration-500 bg-white text-slate-400 group-hover:text-white ${service.color} group-hover:rotate-[360deg]`}>
                                    {service.icon}
                                </div>

                                <h4 className="text-2xl font-black text-slate-900 mb-4 flex items-center justify-between group-hover:text-blue-600 transition-colors">
                                    {service.title}
                                    <div className="p-2 rounded-full bg-slate-200/50 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                        <ArrowUpRight size={18} />
                                    </div>
                                </h4>

                                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                                    {service.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}