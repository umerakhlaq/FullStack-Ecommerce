import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Shield, Calendar, LogOut, Package, Settings, Bell, CreditCard, ArrowRight, Camera, Save, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { logout as logoutAction, setCredentials } from '../features/userSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import api from '../lib/axios';
import { toast } from 'react-hot-toast';
import { UserAvatar } from '../components/UserAvatar';

export default function Profile() {
    const { user } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({
        name: user?.name || '',
        photoUrl: user?.photoUrl || '',
        about: user?.about || '',
        gender: user?.gender || 'other',
        age: user?.age || 18,
    });

    if (!user) {
        navigate('/login');
        return null;
    }

    const handleLogout = () => {
        dispatch(logoutAction());
        navigate('/login');
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.patch('/auth/profile/update', editData);
            dispatch(setCredentials(data.user));
            setIsEditing(false);
            toast.success("Identity updated in the archives.");
        } catch (error) {
            const errorMsg = error.response?.data?.error || error.response?.data?.message || "Failed to update profile";
            toast.error(errorMsg);
        }
    };

    const dashboardItems = [
        { icon: <Package className="w-5 h-5" />, label: "Order History", sub: "View and track your orders", color: "bg-blue-50 text-blue-600", path: '/orders' },
        { icon: <CreditCard className="w-5 h-5" />, label: "Payment Methods", sub: "Manage your saved cards", color: "bg-purple-50 text-purple-600" },
        { icon: <Bell className="w-5 h-5" />, label: "Notifications", sub: "Newsletter & alert preferences", color: "bg-amber-50 text-amber-600" },
        { icon: <Settings className="w-5 h-5" />, label: "Account Settings", sub: "Update security and info", color: "bg-emerald-50 text-emerald-600" },
    ];

    return (
        <div className="min-h-screen bg-neutral-50 pt-32 pb-24 px-6">
            <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Perspective Column - Profile Info */}
                    <aside className="lg:w-1/3 space-y-8">
                        <div className="bg-white rounded-[3rem] shadow-2xl shadow-primary/5 p-10 border border-neutral-100 relative overflow-hidden group">
                            {/* Decorative Background */}
                            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-primary to-slate-800 -z-0"></div>

                            <div className="relative z-10 flex flex-col items-center">
                                <div className="relative mb-8">
                                    <UserAvatar user={user} size="lg" />
                                </div>

                                <div className="text-center space-y-1 mb-10">
                                    <h2 className="text-3xl font-bold font-display text-primary">{user.name}</h2>
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">{user.role}</p>
                                </div>

                                <div className="w-full space-y-3">
                                    <Button
                                        onClick={() => setIsEditing(!isEditing)}
                                        className={cn(
                                            "w-full rounded-2xl h-14 gap-3 font-bold transition-all shadow-lg",
                                            isEditing ? "bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/20" : "bg-primary hover:bg-primary/95 text-white shadow-primary/20"
                                        )}
                                    >
                                        {isEditing ? <><X className="w-5 h-5" /> Cancel Edit</> : <><Settings className="w-5 h-5" /> Edit Identity</>}
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        className="w-full rounded-2xl h-14 gap-3 border border-neutral-100 hover:bg-red-50 hover:text-red-500 font-bold transition-colors"
                                        onClick={handleLogout}
                                    >
                                        <LogOut className="w-5 h-5" /> Sign Out
                                    </Button>
                                </div>

                                <div className="mt-12 pt-10 border-t border-neutral-100 w-full space-y-8">
                                    <div className="flex items-center gap-5">
                                        <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center text-slate-400">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Primary Scroll</span>
                                            <span className="text-sm font-bold text-primary truncate max-w-[150px] block">{user.email}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-5">
                                        <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center text-slate-400">
                                            <Calendar className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Initiation Date</span>
                                            <span className="text-sm font-bold text-primary">
                                                {new Date(user.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Action Column - Form or Dashboard */}
                    <main className="flex-1">
                        <AnimatePresence mode="wait">
                            {isEditing ? (
                                <motion.div
                                    key="edit-form"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="bg-white rounded-[3rem] shadow-2xl p-12 border border-neutral-100"
                                >
                                    <div className="flex justify-between items-center mb-12 pb-6 border-b border-neutral-50">
                                        <h3 className="text-3xl font-display font-bold text-primary italic">Refining Your <span className="text-accent">Legend.</span></h3>
                                    </div>

                                    <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Full Moniker</label>
                                            <input
                                                type="text"
                                                value={editData.name}
                                                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                                                className="w-full h-14 px-6 rounded-2xl bg-neutral-50 border border-transparent focus:bg-white focus:border-accent outline-none font-bold text-primary transition-all"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Artifact Icon URL</label>
                                            <input
                                                type="url"
                                                value={editData.photoUrl}
                                                onChange={(e) => setEditData({ ...editData, photoUrl: e.target.value })}
                                                className="w-full h-14 px-6 rounded-2xl bg-neutral-50 border border-transparent focus:bg-white focus:border-accent outline-none font-bold text-primary transition-all"
                                                placeholder="https://example.com/photo.jpg"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Chronological Age</label>
                                            <input
                                                type="number"
                                                value={editData.age}
                                                onChange={(e) => setEditData({ ...editData, age: parseInt(e.target.value) })}
                                                className="w-full h-14 px-6 rounded-2xl bg-neutral-50 border border-transparent focus:bg-white focus:border-accent outline-none font-bold text-primary transition-all"
                                                min="18"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Affiliation Gender</label>
                                            <select
                                                value={editData.gender}
                                                onChange={(e) => setEditData({ ...editData, gender: e.target.value })}
                                                className="w-full h-14 px-6 rounded-2xl bg-neutral-50 border border-transparent focus:bg-white focus:border-accent outline-none font-bold text-primary transition-all"
                                            >
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                        <div className="col-span-1 md:col-span-2 space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Your Lore / About</label>
                                            <textarea
                                                value={editData.about}
                                                onChange={(e) => setEditData({ ...editData, about: e.target.value })}
                                                className="w-full h-32 p-6 rounded-3xl bg-neutral-50 border border-transparent focus:bg-white focus:border-accent outline-none font-bold text-primary transition-all resize-none"
                                            />
                                        </div>
                                        <div className="col-span-1 md:col-span-2 pt-6">
                                            <Button type="submit" className="w-full h-16 rounded-3xl bg-accent hover:bg-accent/90 text-white font-bold text-lg shadow-2xl shadow-accent/20 gap-3">
                                                <Save className="w-6 h-6" /> Commit Changes
                                            </Button>
                                        </div>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="dashboard"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-12"
                                >
                                    <div className="bg-white rounded-[3rem] shadow-2xl p-12 border border-neutral-100">
                                        <h3 className="text-3xl font-display font-bold text-primary mb-12 pb-6 border-b border-neutral-50">Command Console</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            {dashboardItems.map((item, i) => (
                                                <motion.button
                                                    key={i}
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    onClick={() => item.path && navigate(item.path)}
                                                    className="group flex items-center gap-6 p-6 rounded-[2.5rem] border border-neutral-100 hover:border-accent/30 hover:shadow-2xl hover:shadow-primary/5 transition-all text-left"
                                                >
                                                    <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform", item.color)}>
                                                        {item.icon}
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="font-bold text-primary text-xl leading-tight">{item.label}</h4>
                                                        <p className="text-sm text-slate-400 font-medium">{item.sub}</p>
                                                    </div>
                                                    <ArrowRight className="w-6 h-6 text-neutral-100 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                                                </motion.button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Promotional Banner */}
                                    <div className="p-12 bg-gradient-to-br from-primary via-slate-900 to-black rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden shadow-2xl">
                                        <div className="absolute right-0 top-0 w-1/3 h-full bg-accent/20 blur-[100px]"></div>
                                        <div className="relative z-10 max-w-md">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                                                <Sparkles className="w-4 h-4 text-accent" /> Exclusive Access
                                            </div>
                                            <h4 className="text-3xl font-display font-bold mb-4 italic">Premier Curator Status</h4>
                                            <p className="text-white/50 font-medium leading-relaxed">Elevate your collection. Unlock master artisan direct channels, early vault access, and insured courier prioritization.</p>
                                        </div>
                                        <Button className="relative z-10 bg-accent hover:bg-accent/90 text-white rounded-[2rem] px-12 h-16 font-bold text-lg shadow-2xl shadow-accent/40 group">
                                            Forge Path <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </main>
                </div>
            </div>
        </div>
    );
}

const Sparkles = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        <path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" />
    </svg>
);
