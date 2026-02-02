import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Compass, ArrowLeft, Home } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-6">
            <div className="max-w-2xl w-full text-center space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative"
                >
                    <div className="text-[12rem] md:text-[18rem] font-display font-bold text-primary opacity-[0.03] leading-none select-none">
                        404
                    </div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="bg-accent/10 p-8 rounded-full mb-8"
                        >
                            <Compass className="w-20 h-20 text-accent" />
                        </motion.div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">Lost in the <span className="italic text-accent">Vaults?</span></h1>
                        <p className="text-slate-500 font-medium text-lg max-w-md mx-auto">
                            The coordinates you've provided don't match any of our recorded artifact storage locations.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <Button
                        variant="ghost"
                        onClick={() => navigate(-1)}
                        className="h-14 px-8 rounded-2xl gap-3 font-bold border border-neutral-200"
                    >
                        <ArrowLeft className="w-5 h-5" /> Go Back
                    </Button>
                    <Button
                        onClick={() => navigate('/')}
                        className="h-14 px-8 rounded-2xl gap-3 font-bold bg-primary text-white shadow-xl shadow-primary/20"
                    >
                        <Home className="w-5 h-5" /> Return home
                    </Button>
                </motion.div>

                <div className="pt-12 grid grid-cols-3 gap-8 opacity-20">
                    <div className="h-px bg-primary"></div>
                    <div className="text-[10px] font-black uppercase tracking-[0.5em] text-primary -mt-2">MARKETPLACE COORDINATES</div>
                    <div className="h-px bg-primary"></div>
                </div>
            </div>
        </div>
    );
}
