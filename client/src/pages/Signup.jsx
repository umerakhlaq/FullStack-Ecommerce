import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import api from '../lib/axios';
import { motion } from 'framer-motion';
import { UserPlus, Mail, Lock, User, Shield, ArrowRight } from 'lucide-react';

const signupSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    role: z.enum(["user", "admin"]).optional(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

export default function Signup() {
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(signupSchema),
    });

    const onSubmit = async (data) => {
        setError('');
        try {
            await api.post('/auth/signup', {
                name: data.name,
                email: data.email,
                password: data.password,
                role: data.role || "user",
            });
            navigate('/login');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Signup failed. Please try again.');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-xl mx-auto"
        >
            <div className="text-center mb-10">
                <h2 className="text-4xl font-bold font-display text-primary mb-3">Join the Collection</h2>
                <p className="text-slate-500 font-medium italic underline decoration-accent/30 decoration-2 underline-offset-4">Begin your curated journey with Bazaar.</p>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-primary/5 border border-neutral-100">
                {error && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-red-50 text-red-600 p-4 rounded-2xl mb-8 text-sm font-bold border border-red-100 flex items-center gap-3"
                    >
                        <Shield className="w-4 h-4" />
                        {error}
                    </motion.div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input
                                    {...register('name')}
                                    placeholder="Curator Name"
                                    className={`pl-11 h-12 rounded-2xl border-neutral-200 focus:ring-accent ${errors.name ? "border-red-500" : ""}`}
                                />
                            </div>
                            {errors.name && <p className="text-xs text-red-500 font-bold ml-1">{errors.name.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Role</label>
                            <div className="relative">
                                <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <select
                                    {...register('role')}
                                    className="flex h-12 w-full rounded-2xl border border-neutral-200 bg-background pl-11 pr-4 py-2 text-sm font-medium focus-visible:outline-none focus:ring-2 focus:ring-accent appearance-none capitalize"
                                >
                                    <option value="user">Explorer</option>
                                    <option value="admin">Artisan Admin</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                {...register('email')}
                                placeholder="curator@bazaar.com"
                                className={`pl-11 h-12 rounded-2xl border-neutral-200 focus:ring-accent ${errors.email ? "border-red-500" : ""}`}
                            />
                        </div>
                        {errors.email && <p className="text-xs text-red-500 font-bold ml-1">{errors.email.message}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input
                                    type="password"
                                    {...register('password')}
                                    placeholder="••••••••"
                                    className={`pl-11 h-12 rounded-2xl border-neutral-200 focus:ring-accent ${errors.password ? "border-red-500" : ""}`}
                                />
                            </div>
                            {errors.password && <p className="text-xs text-red-500 font-bold ml-1">{errors.password.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Confirm</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input
                                    type="password"
                                    {...register('confirmPassword')}
                                    placeholder="••••••••"
                                    className={`pl-11 h-12 rounded-2xl border-neutral-200 focus:ring-accent ${errors.confirmPassword ? "border-red-500" : ""}`}
                                />
                            </div>
                            {errors.confirmPassword && <p className="text-xs text-red-500 font-bold ml-1">{errors.confirmPassword.message}</p>}
                        </div>
                    </div>

                    <Button type="submit" className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-xl shadow-primary/20 group mt-4" disabled={isSubmitting}>
                        {isSubmitting ? "Generating Vault Access..." : (
                            <>Initialize Membership <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                        )}
                    </Button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-sm font-medium text-slate-500">
                        Already have access? {" "}
                        <Link to="/login" className="text-primary font-black hover:text-accent transition-colors">
                            Sign In to Bazaar
                        </Link>
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
