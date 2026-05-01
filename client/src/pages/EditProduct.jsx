import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import api from '../lib/axios';
import { motion } from 'framer-motion';
import { Save, ArrowLeft, Image as ImageIcon, Tag, Hash, FileText, Sparkles, RefreshCw } from 'lucide-react';

const productSchema = z.object({
    name: z.string().min(5, "Name must be at least 5 characters").max(50),
    description: z.string().min(20, "Description must be at least 20 characters").max(500),
    price: z.coerce.number().min(1, "Price must be at least 1"),
    category: z.string().min(1, "Category is required"),
    image: z.any().optional(),
});

export default function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(productSchema),
    });

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/getProduct/${id}`);
                reset(data.product);
                setIsLoading(false);
            } catch (err) {
                console.error(err);
                setError("Failed to fetch masterpiece details.");
                setIsLoading(false);
            }
        };
        fetchProduct();
    }, [id, reset]);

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

            await api.patch(`/products/updateProduct/${id}`, formData);
            navigate('/products');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to update the treasure. Please check your permissions.');
        }
    };

    if (isLoading) return (
        <div className="min-h-screen flex flex-col justify-center items-center gap-4 bg-neutral-50">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
            <p className="text-primary font-bold animate-pulse">Retrieving artifact details...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-neutral-50 pt-32 pb-24 px-6">
            <div className="container mx-auto max-w-4xl">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
                    <div className="space-y-4">
                        <Link to="/products" className="inline-flex items-center gap-2 text-slate-400 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest group">
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Vault
                        </Link>
                        <h1 className="text-5xl font-display font-bold text-primary">Edit Your <br /> <span className="text-accent italic">Masterpiece.</span></h1>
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
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">New Image Presentation (leave empty to keep current)</label>
                                    {watch('imageUrl') && (
                                        <div className="mb-4">
                                            <p className="text-xs text-slate-400 mb-2">Current Image:</p>
                                            <img src={watch('imageUrl')} alt="Current" className="w-32 h-32 object-cover rounded-2xl border border-neutral-200" />
                                        </div>
                                    )}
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
                                    Cancel
                                </Button>
                                <Button type="submit" className="flex-[2] h-14 rounded-2xl bg-primary hover:bg-primary/95 text-white font-bold text-lg shadow-xl shadow-primary/20 gap-3 group" disabled={isSubmitting}>
                                    {isSubmitting ? "Saving Changes..." : (
                                        <>Save Changes <Save className="w-5 h-5 group-hover:scale-110 transition-transform" /></>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </div>

                    {/* Side Panel */}
                    <div className="hidden lg:flex w-1/3 bg-neutral-50 p-12 flex-col justify-between border-l border-neutral-100">
                        <div className="space-y-10">
                            <div className="p-8 bg-blue-50 rounded-[2rem] border border-blue-100">
                                <RefreshCw className="w-8 h-8 text-blue-600 mb-4 animate-spin-slow" />
                                <h4 className="font-display font-bold text-xl text-primary mb-2">Refining History</h4>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">Updating your artifact ensures collectors see the most accurate and up-to-date heritage details.</p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"></div>
                                    <div>
                                        <h5 className="text-xs font-black uppercase tracking-widest text-primary mb-1">Authentic Updates</h5>
                                        <p className="text-[10px] text-slate-400 font-bold leading-normal">Maintain the integrity of the artisan narrative with precise descriptions.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
