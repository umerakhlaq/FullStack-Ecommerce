import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import api from '../lib/axios';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../features/userSlice';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, ArrowRight } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const from = location.state?.from?.pathname || "/";

  // const onSubmit = async (data) => {
  //   setError('');
  //   try {
  //     const { data: responseData } = await api.post('/auth/login', data);
  //     dispatch(setCredentials(responseData.data));
  //     navigate(from, { replace: true });
  //   } catch (err) {
  //     console.error(err);
  //     setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
  //   }
  // };

const onSubmit = async (data) => {
  setError('');
  try {
    const { data: responseData } = await api.post('/auth/login', data);
    
    // 🔴 Token ko localStorage mein save karo
    if (responseData.token) {
      localStorage.setItem('token', responseData.token);
    }

    dispatch(setCredentials(responseData.data));
    navigate(from, { replace: true });
  } catch (err) {
    console.error(err);
    setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
  }
};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold font-display text-primary mb-3 underline decoration-accent/30 decoration-4 underline-offset-8">Welcome Back</h2>
        <p className="text-slate-500 font-medium">Continue your journey in the world of heritage.</p>
      </div>

      <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-primary/5 border border-neutral-100">
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-50 text-red-600 p-4 rounded-2xl mb-6 text-sm font-medium border border-red-100 flex items-center gap-3"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-red-600"></div>
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                {...register('email')}
                placeholder="e.g., curator@bazaar.com"
                className={`pl-11 h-12 rounded-2xl border-neutral-200 focus:ring-accent ${errors.email ? "border-red-500" : ""}`}
              />
            </div>
            {errors.email && <p className="text-xs text-red-500 font-bold ml-1">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Secure Password</label>
              <Link to="/forgot-password" title="Lost access?" className="text-xs font-bold text-accent hover:underline">Lost access?</Link>
            </div>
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

          <Button type="submit" className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-xl shadow-primary/20 group" disabled={isSubmitting}>
            {isSubmitting ? "Authenticating..." : (
              <>Sign In <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
            )}
          </Button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-sm font-medium text-slate-500">
            New to our collection? {" "}
            <Link to="/signup" className="text-primary font-black hover:text-accent transition-colors">
              Join the Market
            </Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
