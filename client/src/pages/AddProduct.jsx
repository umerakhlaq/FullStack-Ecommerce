import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import api from '../lib/axios';
import { motion } from 'framer-motion';
import { PackagePlus, ArrowLeft, Image as ImageIcon, Tag, Hash, FileText, Sparkles } from 'lucide-react';

const productSchema = z.object({
    name: z.string().min(5, "Name must be at least 5 characters").max(50),
    description: z.string().min(20, "Description must be at least 20 characters").max(500),
    price: z.coerce.number().min(1, "Price must be at least 1"),
    category: z.string().min(1, "Category is required"),
    image: z.any().optional(),
});

export default function AddProduct() {
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(productSchema),
    });

    const onSubmit = async (data) => {
        setError('');
        try {
            const formData = new FormData();
            formData.append('name', data.name);
            formData.append('description', data.description);
            formData.append('price', data.price);
            formData.append('category', data.category);

            if (data.image && data.image.length > 0) {
                formData.append('image', data.image[0]);
            }

            await api.post('/products/addProduct', formData);
            navigate('/products');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to list the treasure. Please check your permissions.');
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50 pt-32 pb-24 px-6">
            <div className="container mx-auto max-w-4xl">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
                    <div className="space-y-4">
                        <Link to="/products" className="inline-flex items-center gap-2 text-slate-400 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest group">
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Vault
                        </Link>
                        <h1 className="text-5xl font-display font-bold text-primary">List a New <br /> <span className="text-accent italic">Masterpiece.</span></h1>
                    </div>
                    <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-primary/5 border border-neutral-100 hidden md:flex items-center gap-4">
                        <div className="p-3 bg-accent/10 rounded-2xl text-accent">
                            <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs font-black uppercase tracking-widest text-slate-400">Merchant Status</p>
                            <p className="text-sm font-bold text-primary">Verified Artisan Admin</p>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[3rem] shadow-2xl shadow-primary/5 border border-neutral-100 overflow-hidden lg:flex"
                >
                    {/* Form Side */}
                    <div className="flex-1 p-8 md:p-16">
                        {error && (
                            <div className="bg-red-50 text-red-600 p-6 rounded-[2rem] mb-10 text-sm font-bold border border-red-100 flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Treasure Name</label>
                                    <div className="relative">
                                        <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <Input
                                            {...register('name')}
                                            placeholder="Hand-hammered Copper Urn"
                                            className={`pl-11 h-14 rounded-2xl border-neutral-100 bg-neutral-50/50 focus:ring-accent ${errors.name ? "border-red-500" : ""}`}
                                        />
                                    </div>
                                    {errors.name && <p className="text-xs text-red-500 font-bold ml-1">{errors.name.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Valuation (Rs.)</label>
                                    <div className="relative">
                                        <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <Input
                                            type="number"
                                            {...register('price')}
                                            placeholder="0,000"
                                            className={`pl-11 h-14 rounded-2xl border-neutral-100 bg-neutral-50/50 focus:ring-accent ${errors.price ? "border-red-500" : ""}`}
                                        />
                                    </div>
                                    {errors.price && <p className="text-xs text-red-500 font-bold ml-1">{errors.price.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Artisan Narrative (Description)</label>
                                <div className="relative">
                                    <FileText className="absolute left-4 top-5 w-4 h-4 text-slate-400" />
                                    <textarea
                                        {...register('description')}
                                        placeholder="Tell the story of this artifact, its origins, and the hands that shaped it..."
                                        rows={6}
                                        className={`flex w-full rounded-2xl border border-neutral-100 bg-neutral-50/50 pl-11 pr-4 py-4 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus:ring-2 focus:ring-accent transition-all ${errors.description ? "border-red-500" : ""}`}
                                    />
                                </div>
                                {errors.description && <p className="text-xs text-red-500 font-bold ml-1">{errors.description.message}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Collection Category</label>
                                    <select
                                        {...register('category')}
                                        className={`flex h-14 w-full rounded-2xl border border-neutral-100 bg-neutral-50/50 px-6 py-2 text-sm font-bold text-primary focus:ring-2 focus:ring-accent appearance-none capitalize ${errors.category ? "border-red-500" : ""}`}
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Accessories">Accessories</option>
                                        <option value="Electronics">Electronics</option>
                                        <option value="Home Decor">Home Decor</option>
                                        <option value="Food & Beverage">Food & Beverage</option>
                                        <option value="Lifestyle">Lifestyle</option>
                                    </select>
                                    {errors.category && <p className="text-xs text-red-500 font-bold ml-1">{errors.category.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Image Presentation</label>
                                    <div className="relative">
                                        <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <Input
                                            type="file"
                                            accept="image/*"
                                            {...register('image')}
                                            className="pl-11 h-14 rounded-2xl border-neutral-100 bg-neutral-50/50 pt-3 focus:ring-accent"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 flex gap-6">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    className="flex-1 h-14 rounded-2xl font-bold text-slate-400 hover:bg-neutral-50"
                                    onClick={() => navigate('/products')}
                                    disabled={isSubmitting}
                                >
                                    Discard
                                </Button>
                                <Button type="submit" className="flex-[2] h-14 rounded-2xl bg-primary hover:bg-primary/95 text-white font-bold text-lg shadow-xl shadow-primary/20 gap-3 group" disabled={isSubmitting}>
                                    {isSubmitting ? "Processing Treasure..." : (
                                        <>Publish to Vault <PackagePlus className="w-5 h-5 group-hover:scale-110 transition-transform" /></>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </div>

                    {/* Informational Side */}
                    <div className="hidden lg:flex w-1/3 bg-neutral-50 p-12 flex-col justify-between border-l border-neutral-100">
                        <div className="space-y-10">
                            <div>
                                <h4 className="font-display font-bold text-xl text-primary mb-4">Merchant Rituals</h4>
                                <p className="text-xs text-slate-400 font-medium leading-relaxed">Please ensure all artifacts listed in the Bazaar follow our high standards of heritage and quality curation.</p>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { title: "High-Fidelity Imagery", sub: "Use professional studio photography for best presentation." },
                                    { title: "The Artisan Narrative", sub: "Detailed descriptions help collectors connect with the piece." },
                                    { title: "Authentic Valuation", sub: "Price fairly according to craft intensity and material worth." }
                                ].map((rule, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"></div>
                                        <div>
                                            <h5 className="text-xs font-black uppercase tracking-widest text-primary mb-1">{rule.title}</h5>
                                            <p className="text-[10px] text-slate-400 font-bold leading-normal">{rule.sub}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 bg-white rounded-[2rem] shadow-lg shadow-primary/5">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-2">Heritage Guarantee</p>
                            <p className="text-xs text-primary font-bold leading-relaxed">Every piece added reflects our commitment to the global artisan community.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
