import React, {
    useState,
    useEffect,
    useRef,
    lazy,
    Suspense,
    useCallback,
} from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Phone, MapPin, Zap, X, ArrowRight, ChevronDown, Star, Users, Code2, Rocket } from 'lucide-react';

// ─── Lazy-loaded Section Components ─────────────────────────────────────────
const ContactForm        = lazy(() => import('./components/ContactForm.jsx'));
const Services           = lazy(() => import('./components/services.jsx'));
const Products           = lazy(() => import('./components/Products.jsx'));
const TechMatrix         = lazy(() => import('./components/TechMatrix.jsx'));
const PaymentIntegration = lazy(() => import('./components/PaymentIntegration.jsx'));

// ─── Image Constants (Unsplash CDN – production-safe, free-to-use) ───────────
const IMAGES = {
    hero:      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80&auto=format&fit=crop',
    aboutBg:   'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=75&auto=format&fit=crop',
    teamWork:  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=75&auto=format&fit=crop',
    nairobi:   'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=800&q=75&auto=format&fit=crop',
    code:      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=75&auto=format&fit=crop',
};

// ─── Stat Data ───────────────────────────────────────────────────────────────
const STATS = [
    { icon: Users,  value: '50+',  label: 'Startups Launched'  },
    { icon: Code2,  value: '200+', label: 'Projects Delivered' },
    { icon: Star,   value: '4.9',  label: 'Client Rating'      },
    { icon: Rocket, value: '3x',   label: 'Avg. Growth'        },
];

// ─── Footer Link Details ─────────────────────────────────────────────────────
const FOOTER_DETAILS = {
    About:              'Rocky Software is a boutique engineering firm specializing in high-performance digital architecture.',
    Services:           'We offer end-to-end development from initial wireframes to global cloud deployment.',
    Reviews:            'Trusted by 50+ startups to deliver unshakable code and breathtaking UI.',
    Pricing:            'Project-based pricing tailored to your specific technical requirements and timeline.',
    'Privacy Policy':   'We strictly adhere to global data protection standards. Your vision is safe with us.',
    'Terms & Condition':'Standard professional service agreements with a focus on IP ownership for our clients.',
    FAQ:                'Answers regarding our sprint cycles, stack recommendations, and post-launch support.',
    Contact:            'Get in touch via our inquiry form or direct line for immediate partnership discussions.',
};

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeUp = {
    hidden:  { opacity: 0, y: 48 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
    visible: { transition: { staggerChildren: 0.12 } },
};

// ─── Reusable Section Skeleton ────────────────────────────────────────────────
const SectionSkeleton = () => (
    <div className="w-full py-24 px-6 animate-pulse">
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="h-8 w-48 bg-slate-200 rounded-full mx-auto" />
            <div className="h-4 w-full max-w-xl bg-slate-100 rounded mx-auto" />
            <div className="h-4 w-3/4 max-w-lg bg-slate-100 rounded mx-auto" />
            <div className="grid sm:grid-cols-3 gap-6 pt-8">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-48 bg-slate-100 rounded-3xl" />
                ))}
            </div>
        </div>
    </div>
);

// ─── Scroll-reveal hook ───────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
            { threshold }
        );
        const el = ref.current;
        if (el) observer.observe(el);
        return () => { if (el) observer.unobserve(el); };
    }, [threshold]);

    return [ref, inView];
}

// ─── Lazy Section Wrapper ─────────────────────────────────────────────────────
function LazySection({ children, id }) {
    const [ref, inView] = useInView(0.05);

    return (
        <div ref={ref} id={id}>
            {inView ? (
                <Suspense fallback={<SectionSkeleton />}>
                    {children}
                </Suspense>
            ) : (
                <SectionSkeleton />
            )}
        </div>
    );
}

// ─── Animated Counter ─────────────────────────────────────────────────────────
function AnimatedStat({ icon: Icon, value, label }) {
    return (
        <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/15"
        >
            <div className="p-3 bg-blue-500/20 rounded-2xl text-blue-300">
                <Icon size={22} />
            </div>
            <span className="text-4xl font-black text-white tracking-tight">{value}</span>
            <span className="text-xs font-semibold text-blue-200 uppercase tracking-widest">{label}</span>
        </motion.div>
    );
}

// ─── App Root ────────────────────────────────────────────────────────────────
export default function App() {
    const [activeFooterInfo, setActiveFooterInfo]   = useState(null);
    const [scrolled, setScrolled]                   = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen]       = useState(false);

    const heroRef                     = useRef(null);
    const { scrollYProgress }         = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
    const heroY                       = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const heroOpacity                 = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const [statsRef, statsInView] = useInView(0.2);

    // ── Scroll listener for sticky nav ──────────────────────────────────────
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // ── Smooth scroll helper ─────────────────────────────────────────────────
    const scrollTo = useCallback((id) => {
        setMobileMenuOpen(false);
        const el = document.getElementById(id);
        if (!el) return;
        const y = el.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }, []);

    const navLinks = ['services', 'products', 'technology', 'contact'];

    return (
        <div className="bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">

            {/* ── NAVIGATION ─────────────────────────────────────────────── */}
            <nav className={`fixed w-full z-50 transition-all duration-500 ${
                scrolled
                    ? 'bg-white/90 backdrop-blur-2xl shadow-sm shadow-slate-100/80 border-b border-slate-100'
                    : 'bg-transparent border-b border-white/10'
            }`}>
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

                    {/* Logo */}
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="flex items-center gap-2.5 focus:outline-none"
                        aria-label="Rocky Software – back to top"
                    >
                        <div className="relative w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/40">
                            <span className="text-white font-serif italic text-xl font-bold select-none">R</span>
                            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white" />
                        </div>
                        <span className={`text-xl font-black tracking-tighter transition-colors ${scrolled ? 'text-slate-900' : 'text-white'}`}>
                            ROCKY <span className="text-blue-500">SOFTWARE</span>
                        </span>
                    </button>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollTo(item)}
                                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-200 hover:bg-blue-600/10 hover:text-blue-600 ${
                                    scrolled ? 'text-slate-500' : 'text-white/80 hover:text-white hover:bg-white/10 hover:!text-white'
                                }`}
                            >
                                {item}
                            </button>
                        ))}
                        <button
                            onClick={() => scrollTo('contact')}
                            className="ml-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all duration-200 shadow-md shadow-blue-500/30 hover:shadow-blue-500/50 hover:shadow-lg"
                        >
                            Start Project →
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`lg:hidden flex flex-col gap-1.5 p-2 rounded-lg transition-colors ${scrolled ? 'text-slate-900' : 'text-white'}`}
                        onClick={() => setMobileMenuOpen(o => !o)}
                        aria-label="Toggle menu"
                    >
                        {[0, 1, 2].map(i => (
                            <span
                                key={i}
                                className={`block h-0.5 bg-current rounded transition-all duration-300 ${
                                    mobileMenuOpen
                                        ? i === 0 ? 'w-6 translate-y-2 rotate-45'
                                            : i === 1 ? 'w-0 opacity-0'
                                                : 'w-6 -translate-y-2 -rotate-45'
                                        : 'w-6'
                                }`}
                            />
                        ))}
                    </button>
                </div>

                {/* Mobile Dropdown */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="lg:hidden overflow-hidden bg-white border-t border-slate-100 shadow-xl"
                        >
                            <div className="px-6 py-4 flex flex-col gap-1">
                                {navLinks.map(item => (
                                    <button
                                        key={item}
                                        onClick={() => scrollTo(item)}
                                        className="text-left px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-widest text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors capitalize"
                                    >
                                        {item}
                                    </button>
                                ))}
                                <button
                                    onClick={() => scrollTo('contact')}
                                    className="mt-2 px-5 py-3 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-xl text-center"
                                >
                                    Start Project →
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* ── HERO ──────────────────────────────────────────────────────── */}
            <header ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">

                {/* Parallax background */}
                <motion.div style={{ y: heroY }} className="absolute inset-0 z-0 scale-110">
                    <img
                        src={IMAGES.hero}
                        alt=""
                        role="presentation"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="w-full h-full object-cover"
                    />
                    {/* Multi-layer overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-900/55 to-blue-950/90" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(59,130,246,0.25),transparent)]" />
                </motion.div>

                {/* Floating grid decoration */}
                <div className="absolute inset-0 z-0 opacity-[0.04]"
                     style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

                <motion.div
                    style={{ opacity: heroOpacity }}
                    initial="hidden"
                    animate="visible"
                    variants={stagger}
                    className="relative z-10 max-w-5xl flex flex-col items-center gap-8"
                >
                    {/* Badge */}
                    <motion.div variants={fadeUp}>

                    </motion.div>

                    {/* Headline */}
                    <motion.h1 variants={fadeUp}
                               className="text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tight leading-[1.05]"
                    >
                        Unshakable Code<br />
                        for <em className="text-blue-400 not-italic">Modern Startups.</em>
                    </motion.h1>

                    {/* Subline */}
                    <motion.p variants={fadeUp}
                              className="text-lg text-blue-100/70 max-w-2xl leading-relaxed font-light"
                    >
                        From Nairobi to the world — we architect digital products that scale, perform, and inspire.
                    </motion.p>

                    {/* CTA Row */}
                    <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
                        <button
                            onClick={() => scrollTo('contact')}
                            className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black text-base shadow-xl shadow-blue-700/40 hover:shadow-blue-600/60 transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Initiate Project
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => scrollTo('services')}
                            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-2xl font-black text-base backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Explore Work
                        </button>
                    </motion.div>

                    {/* Stats Row */}
                    <motion.div
                        ref={statsRef}
                        variants={stagger}
                        initial="hidden"
                        animate={statsInView ? 'visible' : 'hidden'}
                        className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl mt-8"
                    >
                        {STATS.map(s => <AnimatedStat key={s.label} {...s} />)}
                    </motion.div>
                </motion.div>

                {/* Scroll hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5, duration: 1 }}
                    className="absolute bottom-10 z-10 flex flex-col items-center gap-2 text-white/40"
                >
                    <span className="text-[10px] tracking-[0.3em] uppercase font-bold">Scroll</span>
                    <motion.div
                        animate={{ y: [0, 6, 0] }}
                        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                    >
                        <ChevronDown size={18} />
                    </motion.div>
                </motion.div>
            </header>

            {/* ── SOCIAL PROOF STRIP ────────────────────────────────────────── */}
            <div className="bg-slate-950 text-white/50 py-6 px-6 border-y border-white/5">
                <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-16">
                    {['React', 'Node.js', 'AWS', 'Flutter', 'PostgreSQL', 'TypeScript', 'Docker', 'Next.js'].map(tech => (
                        <span key={tech} className="text-xs font-black tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity">{tech}</span>
                    ))}
                </div>
            </div>

            {/* ── ABOUT STRIP ───────────────────────────────────────────────── */}
            <LazySection id="about">
                <section className="py-28 px-6 bg-white overflow-hidden">
                    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                        {/* Text side */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={stagger}
                            className="space-y-6"
                        >
                            <motion.span variants={fadeUp}
                                         className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full"
                            >
                                Who We Are
                            </motion.span>
                            <motion.h2 variants={fadeUp}
                                       className="text-4xl md:text-5xl font-black text-slate-900 leading-tight"
                            >
                                Engineering excellence,<br />
                                <span className="text-blue-600">born in Nairobi.</span>
                            </motion.h2>
                            <motion.p variants={fadeUp} className="text-lg text-slate-500 leading-relaxed">
                                We're a tight-knit team of engineers and designers who believe great software changes lives. Every project we ship is production-hardened, security-first, and built to scale globally.
                            </motion.p>
                            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                                {['Security-First', 'Mobile-Ready', 'Cloud-Native', 'AI-Powered'].map(tag => (
                                    <span key={tag} className="px-4 py-1.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-full">{tag}</span>
                                ))}
                            </motion.div>
                            <motion.button variants={fadeUp}
                                           onClick={() => scrollTo('services')}
                                           className="inline-flex items-center gap-2 text-blue-600 font-black text-sm hover:gap-3 transition-all"
                            >
                                See our services <ArrowRight size={16} />
                            </motion.button>
                        </motion.div>

                        {/* Image grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                                className="rounded-3xl overflow-hidden aspect-[3/4]"
                            >
                                <img src={IMAGES.teamWork} alt="Team collaborating" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                            </motion.div>
                            <div className="flex flex-col gap-4 pt-10">
                                <motion.div
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.25 }}
                                    className="rounded-3xl overflow-hidden aspect-square"
                                >
                                    <img src={IMAGES.code} alt="Code on screen" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.4 }}
                                    className="rounded-3xl overflow-hidden aspect-video"
                                >
                                    <img src={IMAGES.nairobi} alt="Nairobi skyline" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </section>
            </LazySection>

            {/* ── CORE SECTIONS (lazy + code-split) ─────────────────────────── */}
            <main>
                <LazySection id="services">
                    <Services />
                </LazySection>

                <LazySection id="products">
                    <Products />
                </LazySection>

                <LazySection id="technology">
                    <TechMatrix />
                </LazySection>

                <LazySection id="payment">
                    <PaymentIntegration />
                </LazySection>

                {/* ── CONTACT SECTION ─────────────────────────────────────── */}
                <section id="contact" className="relative py-32 px-6 overflow-hidden">
                    {/* Background image */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src={IMAGES.aboutBg}
                            alt=""
                            role="presentation"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover opacity-10"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50" />
                    </div>

                    <div className="relative z-10 max-w-7xl mx-auto">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={stagger}
                            className="grid lg:grid-cols-2 gap-16 items-start"
                        >
                            {/* Contact Details */}
                            <div className="space-y-8">
                                <motion.span variants={fadeUp}
                                             className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full"
                                >
                                    Get In Touch
                                </motion.span>
                                <motion.h3 variants={fadeUp}
                                           className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.05]"
                                >
                                    Let's build your<br />
                                    <span className="text-blue-600">next big thing.</span>
                                </motion.h3>
                                <motion.p variants={fadeUp} className="text-lg text-slate-500 leading-relaxed">
                                    We respond within 24 hours. Share your idea — even rough notes — and we'll shape it into a technical roadmap.
                                </motion.p>

                                <motion.div variants={stagger} className="space-y-4">
                                    {[
                                        { icon: Phone,  color: 'blue',   label: 'Direct Line', value: '+254 710 138 172',  bg: 'bg-blue-50 text-blue-600'   },
                                        { icon: MapPin, color: 'orange', label: 'HQ Location',  value: 'Nairobi, Kenya',   bg: 'bg-orange-50 text-orange-500' },
                                    ].map(({ icon: Icon, label, value, bg }) => (
                                        <motion.div
                                            key={label}
                                            variants={fadeUp}
                                            className="flex items-center gap-5 p-5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-100 transition-all duration-300 cursor-default"
                                        >
                                            <div className={`p-4 ${bg} rounded-xl flex-shrink-0`}>
                                                <Icon size={22} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{label}</p>
                                                <p className="text-xl font-black text-slate-900">{value}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </motion.div>

                                {/* Trust badges */}
                                <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
                                    {['Response < 24h', 'NDA Available', '100% IP Ownership', 'Agile Sprints'].map(badge => (
                                        <span key={badge} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg">
                                            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block" /> {badge}
                                        </span>
                                    ))}
                                </motion.div>
                            </div>

                            {/* Form */}
                            <motion.div variants={fadeUp} className="relative">
                                <div className="absolute -inset-4 bg-blue-600/5 rounded-4xl blur-3xl pointer-events-none" />
                                <div className="relative bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 p-8">
                                    <Suspense fallback={
                                        <div className="space-y-4 animate-pulse">
                                            {[1,2,3,4].map(i => <div key={i} className="h-12 bg-slate-100 rounded-xl" />)}
                                            <div className="h-32 bg-slate-100 rounded-xl" />
                                            <div className="h-12 bg-blue-100 rounded-xl" />
                                        </div>
                                    }>
                                        <ContactForm />
                                    </Suspense>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>
            </main>

            {/* ── FOOTER ────────────────────────────────────────────────────── */}
            <footer className="bg-[#03071e] text-white pt-24 pb-10 px-6 relative overflow-hidden">
                {/* Ambient glow */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-700/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-indigo-700/10 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">

                    {/* CTA Banner */}
                    <div className="relative rounded-3xl overflow-hidden border border-white/10 mb-20">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 to-indigo-950/80 backdrop-blur-sm" />
                        <div className="relative z-10 text-center py-16 px-8">
                            <span className="inline-block bg-white/10 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest mb-6">🚀 ALWAYS ON — 24/7 SUPPORT</span>
                            <h2 className="text-4xl md:text-5xl font-black mb-4">Have a project in mind?</h2>
                            <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">Join 50+ startups that trusted Rocky Software to ship world-class products.</p>
                            <a
                                href="tel:+254710138172"
                                className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black text-base shadow-xl shadow-blue-700/40 transition-all hover:-translate-y-0.5 hover:shadow-blue-600/60"
                            >
                                <Phone size={18} fill="currentColor" /> +254 710 138 172
                            </a>
                        </div>
                    </div>

                    {/* Footer Grid */}
                    <div className="relative grid sm:grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/8 pt-16">

                        {/* Brand */}
                        <div className="space-y-5">
                            <div className="flex items-center gap-2.5">
                                <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center font-serif italic text-white font-bold shadow-lg shadow-blue-700/30">R</div>
                                <span className="text-2xl font-black tracking-tight">Rocky <span className="text-blue-400">Software</span></span>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed">A trusted engineering partner helping startups ship faster, scale smarter, and grow bigger.</p>
                            <div className="flex gap-3">
                                {['TW', 'LI', 'GH'].map(s => (
                                    <div key={s} className="w-9 h-9 bg-white/5 hover:bg-blue-600/30 border border-white/10 rounded-xl flex items-center justify-center text-[10px] font-black text-white/50 hover:text-white cursor-pointer transition-all">{s}</div>
                                ))}
                            </div>
                        </div>

                        {/* Useful Links */}
                        <div>
                            <h4 className="font-black mb-6 text-[10px] uppercase tracking-[0.3em] text-white/40">Useful Links</h4>
                            <ul className="space-y-3">
                                {['About', 'Services', 'Reviews', 'Pricing'].map(link => (
                                    <li key={link}>
                                        <button
                                            onClick={() => setActiveFooterInfo(link)}
                                            className="text-slate-400 text-sm hover:text-blue-400 transition-colors flex items-center gap-2 group"
                                        >
                                            <span className="w-1 h-1 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                            {link}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Support */}
                        <div>
                            <h4 className="font-black mb-6 text-[10px] uppercase tracking-[0.3em] text-white/40">Support</h4>
                            <ul className="space-y-3">
                                {['Privacy Policy', 'Terms & Condition', 'FAQ', 'Contact'].map(link => (
                                    <li key={link}>
                                        <button
                                            onClick={() => setActiveFooterInfo(link)}
                                            className="text-slate-400 text-sm hover:text-blue-400 transition-colors flex items-center gap-2 group"
                                        >
                                            <span className="w-1 h-1 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                            {link}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h4 className="font-black mb-6 text-[10px] uppercase tracking-[0.3em] text-white/40">Find Us</h4>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs text-white/30 font-bold uppercase tracking-widest mb-1">Contact Person</p>
                                    <p className="text-white font-bold">LARRY</p>
                                </div>
                                <div>
                                    <p className="text-xs text-white/30 font-bold uppercase tracking-widest mb-1">Email</p>
                                    <a href="mailto:rocky@support.com" className="text-blue-400 hover:text-blue-300 font-bold text-sm transition-colors">rocky@support.com</a>
                                </div>
                                <div>
                                    <p className="text-xs text-white/30 font-bold uppercase tracking-widest mb-1">Location</p>
                                    <p className="text-slate-300 text-sm">Nairobi, Kenya 🇰🇪</p>
                                </div>
                            </div>
                        </div>

                        {/* Footer Overlay Modal */}
                        <AnimatePresence>
                            {activeFooterInfo && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.96, y: 12 }}
                                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                    className="absolute inset-0 bg-[#03071e]/95 backdrop-blur-2xl z-50 rounded-2xl border border-blue-500/20 flex flex-col justify-center items-center text-center p-10 min-h-[280px]"
                                >
                                    <button
                                        onClick={() => setActiveFooterInfo(null)}
                                        className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/60 hover:text-white transition-all"
                                        aria-label="Close"
                                    >
                                        <X size={18} />
                                    </button>
                                    <span className="text-blue-500 font-black tracking-[0.3em] uppercase text-[10px] mb-4">{activeFooterInfo}</span>
                                    <p className="text-2xl md:text-3xl font-light leading-snug max-w-2xl text-white/90">
                                        {FOOTER_DETAILS[activeFooterInfo]}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Bottom Bar */}
                    <div className="mt-16 pt-8 border-t border-white/8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/30 font-medium">
                        <span>© {new Date().getFullYear()} Rocky Software. All rights reserved.</span>
                        <span className="flex items-center gap-1.5">
                            Built with <span className="text-red-400 text-base">♥</span> in Nairobi, Kenya
                        </span>
                    </div>
                </div>
            </footer>
        </div>
    );
}