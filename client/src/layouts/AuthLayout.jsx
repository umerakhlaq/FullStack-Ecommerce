import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Sparkles, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

export function AuthLayout() {
     return (
          <div className="min-h-screen grid lg:grid-cols-2 bg-neutral-50 overflow-hidden">
               {/* Left: Decorative / Brand */}
               <div className="hidden lg:flex flex-col justify-between items-start bg-primary text-white p-16 relative overflow-hidden">
                    {/* Background Decoration */}
                    <div className="absolute top-0 right-0 w-[80%] h-full opacity-10 pointer-events-none translate-x-1/4">
                         <svg width="100%" height="100%" viewBox="0 0 400 800" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M100 0L400 300L100 800L-200 300L100 0Z" fill="white" />
                         </svg>
                    </div>

                    <div className="relative z-10 w-full">
                         <Link to="/" className="inline-flex items-center gap-2 group">
                              <div className="w-10 h-10 rounded-xl bg-white text-primary flex items-center justify-center font-display font-bold text-xl group-hover:bg-accent group-hover:text-white transition-all">
                                   M
                              </div>
                              <span className="text-2xl font-bold font-display tracking-tight">MarketPlace</span>
                         </Link>
                    </div>

                    <div className="relative z-10 max-w-md">
                         <div className="flex items-center gap-3 mb-6">
                              <div className="h-px w-12 bg-accent"></div>
                              <span className="text-accent font-bold text-xs uppercase tracking-[0.3em]">The Heritage Journey</span>
                         </div>
                         <h1 className="text-6xl font-bold font-display mb-8 leading-tight">
                              Where Every <span className="italic text-accent">Stitch</span> Tells a Story.
                         </h1>
                         <p className="text-xl text-white/60 leading-relaxed font-medium">
                              "Art washes away from the soul the dust of everyday life." — Join our exclusive community of heritage curators.
                         </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-4 pt-12 text-sm font-bold text-white/40 uppercase tracking-widest">
                         <Sparkles className="w-4 h-4 text-accent" />
                         Premium Artisan Collection 2026
                    </div>
               </div>

               {/* Right: Form Area */}
               <div className="flex flex-col min-h-screen relative">
                    <div className="absolute top-8 left-8 lg:hidden">
                         <Link to="/" className="text-2xl font-bold font-display text-primary">MarketPlace</Link>
                    </div>

                    <div className="absolute top-8 right-8">
                         <Link to="/">
                              <Button variant="ghost" size="sm" className="rounded-full text-slate-400 hover:text-primary gap-2">
                                   <ArrowLeft className="w-4 h-4" /> Back to Store
                              </Button>
                         </Link>
                    </div>

                    <div className="flex-1 flex flex-col justify-center items-center p-8 sm:p-16">
                         <Outlet />
                    </div>
               </div>
          </div>
     );
}
