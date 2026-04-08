import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Zap, CheckCircle2, Globe, ArrowRight } from 'lucide-react';

// Using optimized imports - Vite Image Optimizer will handle these
import PAYMENT from '../assets/gellary/payment.png';
import paypalLogo from '../assets/gellary/paypal.png';
import visaLogo from '../assets/gellary/visa.png';
import mpesaLogo from '../assets/gellary/mpesa.png';

const logos = [
    { id: 1, src: mpesaLogo, alt: "M-Pesa", color: "text-emerald-600", accent: "bg-emerald-50" },
    { id: 2, src: paypalLogo, alt: "PayPal", color: "text-blue-600", accent: "bg-blue-50" },
    { id: 3, src: visaLogo, alt: "Visa", color: "text-indigo-800", accent: "bg-indigo-50" }
];

export default function PaymentIntegration() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % logos.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="payments" className="relative py-32 bg-white px-6 overflow-hidden">
            {/* Background Aesthetic Blur */}
            <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-blue-50 blur-[120px] rounded-full pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* LEFT CONTENT */}
                    <div className="space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <span className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.3em]">
                                <ShieldCheck size={14} className="text-blue-400" /> PCI-DSS Compliant
                            </span>

                            <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] lg:max-w-md">
                                Unified <br />
                                <span className="text-blue-600 italic">Checkout.</span>
                            </h2>
                        </motion.div>

                        {/* Animated Logo Display */}
                        <div className="relative h-16 flex items-center group">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={logos[currentIndex].id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className={`flex items-center gap-4 px-6 py-3 rounded-2xl border border-transparent transition-all duration-500 ${logos[currentIndex].accent}`}
                                >
                                    <img
                                        src={logos[currentIndex].src}
                                        alt={logos[currentIndex].alt}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-7 md:h-9 w-auto object-contain grayscale group-hover:grayscale-0 transition-all"
                                    />
                                    <div className="h-4 w-[1px] bg-slate-300 mx-2" />
                                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${logos[currentIndex].color}`}>
                                        {logos[currentIndex].alt} Gateway Active
                                    </span>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-slate-500 text-xl leading-relaxed max-w-lg font-medium"
                        >
                            Engineered for high-throughput mobile money and global card processing. We build the bridges for multi-currency scale.
                        </motion.p>

                        {/* Feature Tags with Stagger */}
                        <div className="flex flex-wrap gap-4">
                            {[
                                { icon: <Globe size={18} />, text: "Global Reach", color: "text-blue-500" },
                                { icon: <Zap size={18} />, text: "Real-time Settlement", color: "text-orange-500" }
                            ].map((tag, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    className="flex items-center gap-3 bg-white px-6 py-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-default"
                                >
                                    <span className={tag.color}>{tag.icon}</span>
                                    <span className="text-xs font-black uppercase tracking-widest text-slate-700">{tag.text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT CONTENT: UI Showcase */}
                    <div className="relative group">
                        {/* Decorative background element */}
                        <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[4rem] blur-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-700" />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
                            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className="relative perspective-1000"
                        >
                            <div className="relative rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-[8px] border-white bg-slate-200">
                                <img
                                    src={PAYMENT}
                                    alt="Secure Transaction UI"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                                    style={{ aspectRatio: '4/5' }} // Stabilize layout
                                />
                            </div>

                            {/* Floating Verified Badge */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
                                className="absolute -bottom-6 -left-6 md:-left-12 bg-slate-900 p-6 md:p-8 rounded-[2.5rem] shadow-2xl flex items-center gap-6 z-20"
                            >
                                <div className="relative">
                                    <div className="absolute inset-0 bg-emerald-500 blur-lg opacity-40 animate-pulse" />
                                    <div className="relative w-12 h-12 md:w-14 md:h-14 bg-emerald-500 rounded-full flex items-center justify-center text-white">
                                        <CheckCircle2 size={28} />
                                    </div>
                                </div>
                                <div>
                                    <p className="text-[9px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-1">Security</p>
                                    <h4 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Verified</h4>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}