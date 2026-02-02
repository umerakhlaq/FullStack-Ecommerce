import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../lib/axios';
import { Button } from '../components/ui/button';
import { Filter, Search, ArrowUpRight } from 'lucide-react';

const fetchProducts = async () => {
    const { data } = await api.get('/products/getAllProducts');
    return data.products;
};

const Products = () => {
    const { data: products, isLoading, isError } = useQuery({
        queryKey: ['products'],
        queryFn: fetchProducts,
    });

    const [filter, setFilter] = useState('all');

    const categories = ['Electronics', 'Accessories', 'Home Decor', 'Food & Beverage', 'Lifestyle'];

    const filteredProducts = products?.filter(p => filter === 'all' || p.category === filter);

    if (isLoading) return (
        <div className="min-h-screen flex flex-col justify-center items-center gap-4 bg-neutral-50">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
            <p className="text-primary font-bold animate-pulse">Curating your collection...</p>
        </div>
    );

    if (isError) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-neutral-50 px-4 text-center">
                <div className="p-12 bg-white rounded-3xl shadow-xl max-w-md border border-red-100">
                    <h2 className="text-2xl font-display font-bold text-red-600 mb-4">Connection Failed</h2>
                    <p className="text-slate-500 mb-8">We encountered an issue while reaching the Bazaar vault. Please refresh your journey.</p>
                    <Button onClick={() => window.location.reload()} className="w-full rounded-full">Try Again</Button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-neutral-50 pt-32 pb-24">
            <div className="container mx-auto px-6">
                {/* Page Header */}
                <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-16">
                    <div className="max-w-2xl space-y-4">
                        <span className="text-accent font-bold text-sm uppercase tracking-widest">Heritage Vault</span>
                        <h1 className="text-5xl md:text-7xl font-display font-bold text-primary">Discover Singular <br /> <span className="italic">Masterpieces.</span></h1>
                        <p className="text-slate-500 text-lg leading-relaxed">
                            Each item in our curated selection is a testament to timeless artistry and enduring quality.
                        </p>
                    </div>

                    <div className="flex flex-col items-end gap-4 w-full lg:w-auto">
                        <div className="flex bg-white p-1 rounded-full shadow-sm border border-neutral-100 items-center">
                            <Button
                                variant={filter === 'all' ? 'primary' : 'ghost'}
                                size="sm"
                                className="rounded-full px-6 text-xs h-9"
                                onClick={() => setFilter('all')}
                            >
                                All Pieces
                            </Button>
                            {categories.map(cat => (
                                <Button
                                    key={cat}
                                    variant={filter === cat ? 'primary' : 'ghost'}
                                    size="sm"
                                    onClick={() => setFilter(cat)}
                                    className="rounded-full px-6 text-xs h-9 capitalize"
                                >
                                    {cat}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
                    <AnimatePresence>
                        {filteredProducts?.map((product, index) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                key={product._id}
                                className="group relative"
                            >
                                <Link to={`/products/${product._id}`} className="block">
                                    <div className="aspect-[4/5] bg-neutral-200 rounded-[2.5rem] overflow-hidden relative shadow-md transition-shadow hover:shadow-2xl">
                                        <img
                                            src={product.imageUrl || "https://placehold.co/400x500?text=Heritage+Piece"}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />

                                        {/* Overlay Details */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
                                            <div className="flex justify-between items-center bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                                <span className="text-white font-bold">View Details</span>
                                                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white">
                                                    <ArrowUpRight className="w-4 h-4" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Category Badge */}
                                        <span className="absolute top-6 left-6 px-4 py-2 bg-white/80 backdrop-blur-sm shadow-sm rounded-full text-[10px] uppercase font-black text-primary tracking-widest border border-white/50">
                                            {product.category}
                                        </span>
                                    </div>

                                    <div className="mt-8 px-2">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="font-display text-2xl font-bold text-primary group-hover:text-accent transition-colors truncate pr-4">
                                                {product.name}
                                            </h3>
                                            <span className="text-xl font-bold text-primary whitespace-nowrap">
                                                Rs. {product.price.toLocaleString()}
                                            </span>
                                        </div>
                                        <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed font-medium">
                                            {product.description}
                                        </p>
                                    </div>
                                </Link>

                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Empty State */}
                {(!filteredProducts || filteredProducts.length === 0) && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        className="text-center py-40 flex flex-col items-center gap-6"
                    >
                        <div className="w-24 h-24 bg-neutral-200 rounded-full flex items-center justify-center">
                            <Search className="w-10 h-10 text-neutral-400" />
                        </div>
                        <p className="text-2xl font-display font-bold text-primary italic">No pieces found in this chamber.</p>
                        <Button variant="outline" onClick={() => setFilter('all')} className="rounded-full">View Full Collection</Button>
                    </motion.div>
                )}
            </div>
        </div>
    )
}

export default Products