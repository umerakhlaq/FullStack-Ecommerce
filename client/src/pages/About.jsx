import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Globe, Award, Sparkles, Coffee } from 'lucide-react';

export default function About() {
    const stats = [
        { label: "Active Artisans", value: "1,200+", icon: <Users className="w-5 h-5" /> },
        { label: "Curated Artifacts", value: "50,000+", icon: <Sparkles className="w-5 h-5" /> },
        { label: "Global Presence", value: "50+ Countries", icon: <Globe className="w-5 h-5" /> },
        { label: "Quality Awards", value: "24", icon: <Award className="w-5 h-5" /> },
    ];

    return (
        <div className="min-h-screen bg-neutral-50 overflow-hidden pt-20">
            {/* Hero Section */}
            <section className="relative py-24 px-6 md:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-8"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-black text-[10px] uppercase tracking-widest">
                                <Sparkles className="w-4 h-4" /> Our Legacy
                            </div>
                            <h1 className="text-5xl md:text-7xl font-display font-bold text-primary leading-tight">
                                Bridging <span className="italic text-accent">Heritage</span> & Modernity.
                            </h1>
                            <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-xl">
                                Marketplace was born out of a desire to preserve and promote the world's most exquisite craftsmanship. We connect master artisans directly with collectors who appreciate the soul behind every artifact.
                            </p>
                            <div className="flex gap-4">
                                <div className="p-4 rounded-3xl bg-neutral-50 border border-neutral-100 flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-accent">
                                        <ShieldCheck className="w-6 h-6" />
                                    </div>
                                    <p className="text-sm font-bold text-primary">Certified Artifacts Only</p>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
                                <img
                                    src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=2070&auto=format&fit=crop"
                                    alt="Artisan at work"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-accent/20 rounded-[3rem] blur-3xl -z-10"></div>
                            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-[3rem] blur-3xl -z-10"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 px-6 bg-primary">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center space-y-3"
                            >
                                <div className="text-accent/60 flex justify-center">{stat.icon}</div>
                                <p className="text-3xl md:text-5xl font-display font-bold text-white">{stat.value}</p>
                                <p className="text-[10px] font-black uppercase tracking-widest text-white/40">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center space-y-12">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">Our Triple <span className="text-accent italic">Axiom.</span></h2>
                        <div className="grid md:grid-cols-3 gap-12">
                            <div className="space-y-4">
                                <div className="w-16 h-16 bg-white rounded-[2rem] shadow-xl flex items-center justify-center text-accent mx-auto mb-6">
                                    <Sparkles className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-primary">Authenticity</h3>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">Every piece is verified for its origin, heritage, and artisan lineage.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="w-16 h-16 bg-white rounded-[2rem] shadow-xl flex items-center justify-center text-accent mx-auto mb-6">
                                    <Users className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-primary">Empowerment</h3>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">Supporting livelihoods of master craftsmen through fair trade and global visibility.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="w-16 h-16 bg-white rounded-[2rem] shadow-xl flex items-center justify-center text-accent mx-auto mb-6">
                                    <Globe className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-primary">Continuity</h3>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">Ensuring traditional techniques survive for future generations of artisans.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
