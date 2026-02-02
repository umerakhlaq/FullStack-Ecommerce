import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, Globe } from 'lucide-react';

export default function Home() {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8 }
    };

    const categories = [
  {
    title: 'Handwoven Textiles',
    img: 'https://images.unsplash.com/photo-1584184924103-e310d9dc82fc?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Artisan Ceramics',
    img: 'https://images.unsplash.com/photo-1601049676869-702ea24cfd58?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Heritage Jewelry',
    img: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800'
  }
]


    return (
        <div className="flex flex-col w-full overflow-hidden bg-neutral-50">
            {/* Hero Section */}
            <section className="relative h-screen w-full overflow-hidden flex items-center">
                {/* Abstract Background Elements */}
                <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[70%] bg-accent/10 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[60%] bg-primary/5 rounded-full blur-[100px]"></div>

                <div className="container mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div {...fadeInUp} className="max-w-xl space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-neutral-100 text-xs font-bold uppercase tracking-widest text-accent">
                            <Star className="w-4 h-4 fill-accent" /> Discover Heritage
                        </div>

                        <h1 className="text-6xl md:text-8xl font-bold font-display leading-[1.1] text-primary">
                            The Art of <br /> <span className="text-accent italic">Craftsmanship.</span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
                            Curating exceptional handcrafted treasures from across the globe. Each piece tells a story of tradition, passion, and timeless beauty.
                        </p>

                        <div className="flex flex-wrap gap-5 pt-4">
                            <Link to="/products">
                                <Button size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 text-lg px-10 py-7 shadow-xl shadow-primary/20">
                                    Shop Collection <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                            <Link to="/about">
                                <Button size="lg" variant="ghost" className="rounded-full text-primary font-bold text-lg px-10 py-7 hover:bg-neutral-100">
                                    Our Legacy
                                </Button>
                            </Link>
                        </div>

                        <div className="flex items-center gap-8 pt-6 border-t border-neutral-200">
                            <div>
                                <p className="text-3xl font-display font-bold text-primary">500+</p>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Artisans</p>
                            </div>
                            <div className="w-px h-10 bg-neutral-200"></div>
                            <div>
                                <p className="text-3xl font-display font-bold text-primary">1200+</p>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Products</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Hero Images Grid */}
                    <div className="relative hidden lg:grid grid-cols-2 gap-6 h-[600px]">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, x: 20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full pt-12"
                        >
                            <img
                                // src="https://images.unsplash.com/photo-1513519245088-0e12902e35ca?q=80&w=800&auto=format&fit=crop"
                                src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800"
                                alt="Heritage 1"
                                className="w-full h-full object-cover rounded-3xl shadow-2xl transition-transform hover:scale-[1.02] duration-500"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, x: -20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 1, delay: 0.4 }}
                            className="h-full pb-12"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1582201942988-13e60e4556ee?q=80&w=800&auto=format&fit=crop"
                                alt="Heritage 2"
                                className="w-full h-full object-cover rounded-3xl shadow-2xl transition-transform hover:scale-[1.02] duration-500"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Trust Badges */}
            <section className="bg-white py-12 border-y border-neutral-100">
                <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: <ShieldCheck className="w-6 h-6" />, title: "Authentic Crafts", sub: "100% genuine artifacts" },
                        { icon: <Truck className="w-6 h-6" />, title: "Secure Delivery", sub: "Global tracked shipping" },
                        { icon: <Star className="w-6 h-6" />, title: "Curated Choice", sub: "Selected by experts" },
                        { icon: <Globe className="w-6 h-6" />, title: "Fair Trade", sub: "Direct artisan support" }
                    ].map((badge, i) => (
                        <div key={i} className="flex items-center gap-4 group cursor-default">
                            <div className="p-3 bg-neutral-50 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-all">
                                {badge.icon}
                            </div>
                            <div>
                                <h4 className="font-bold text-primary text-sm">{badge.title}</h4>
                                <p className="text-xs text-neutral-400 font-medium">{badge.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Categories */}
            <section className="py-24 container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 text-center md:text-left">
                    <div className="space-y-4">
                        <span className="text-accent font-bold text-sm uppercase tracking-widest tracking-[0.3em]">Signature Collections</span>
                        <h2 className="text-4xl md:text-6xl font-display font-bold text-primary">Explore by Category</h2>
                    </div>
                    <Link to="/products">
                        <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white px-8">
                            Browse All Collections
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {categories.map((cat, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="group relative h-[450px] rounded-[2.5rem] overflow-hidden shadow-xl"
                        >
                            <img src={cat.img} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent p-10 flex flex-col justify-end">
                                <h3 className="text-white font-display text-3xl font-bold mb-4">{cat.title}</h3>
                                <div className="flex items-center text-accent font-bold text-sm tracking-wider uppercase transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    Explore <ArrowRight className="ml-2 w-4 h-4" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-24 bg-primary text-white">
                <div className="container mx-auto px-6 text-center max-w-3xl space-y-8">
                    <h2 className="text-4xl md:text-5xl font-display font-bold">Join the Bazaar Circle</h2>
                    <p className="text-white/60 text-lg">Subscribe to our monthly journal and gain early access to signature collection drops and artisan stories.</p>
                    <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white/5 rounded-full backdrop-blur-md border border-white/10">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 bg-transparent px-6 py-4 outline-none text-white placeholder:text-white/30 font-medium"
                        />
                        <Button size="lg" className="rounded-full bg-accent text-white px-10 py-7">
                            Join Now
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
