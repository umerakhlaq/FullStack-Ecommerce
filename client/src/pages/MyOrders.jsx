import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Package, Clock, CheckCircle, Truck, XCircle, ChevronRight, ShoppingBag } from 'lucide-react';
import api from '../lib/axios';

const fetchMyOrders = async () => {
    const { data } = await api.get('/orders/my-orders');
    return data.orders;
};

export default function MyOrders() {
    const { data: orders, isLoading } = useQuery({
        queryKey: ['my-orders'],
        queryFn: fetchMyOrders,
    });

    const getStatusStyles = (status) => {
        switch (status) {
            case 'pending': return 'bg-amber-50 text-amber-600 border-amber-100';
            case 'confirmed': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'shipped': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'delivered': return 'bg-primary text-white border-primary';
            case 'cancelled': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-slate-50 text-slate-600 border-slate-100';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending': return <Clock className="w-4 h-4" />;
            case 'confirmed': return <CheckCircle className="w-4 h-4" />;
            case 'shipped': return <Truck className="w-4 h-4" />;
            case 'delivered': return <Package className="w-4 h-4" />;
            case 'cancelled': return <XCircle className="w-4 h-4" />;
            default: return <Package className="w-4 h-4" />;
        }
    };

    if (isLoading) return (
        <div className="min-h-screen flex flex-col justify-center items-center gap-4 bg-neutral-50">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-primary font-bold animate-pulse">Retrieving your investment history...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-neutral-50 pt-32 pb-24 px-6 font-inter">
            <div className="container mx-auto max-w-5xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                    <div className="space-y-2">
                        <span className="text-accent font-bold text-sm uppercase tracking-widest flex items-center gap-2">
                            Personal Collection logs
                        </span>
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">Your <span className="italic text-accent">Artifacts.</span></h1>
                    </div>
                </div>

                {!orders || orders.length === 0 ? (
                    <div className="bg-white rounded-[3rem] p-20 text-center shadow-2xl border border-neutral-100 space-y-6">
                        <div className="w-24 h-24 bg-neutral-50 text-slate-200 rounded-full flex items-center justify-center mx-auto">
                            <ShoppingBag className="w-10 h-10" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold text-primary">No artifacts in your history.</h3>
                            <p className="text-slate-400 font-medium">Your collection is currently empty. Start exploring the marketplace to find your first masterpiece.</p>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                key={order._id}
                                className="bg-white rounded-[2.5rem] shadow-xl shadow-primary/5 border border-neutral-100 overflow-hidden group hover:border-accent/30 transition-all"
                            >
                                <div className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 bg-neutral-50 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                            <Package className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <p className="font-bold text-primary text-lg">Order #{order._id.slice(-6).toUpperCase()}</p>
                                                <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border flex items-center gap-2 ${getStatusStyles(order.status)}`}>
                                                    {getStatusIcon(order.status)}
                                                    {order.status}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest italic">{new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-8 w-full md:w-auto border-t md:border-t-0 pt-6 md:pt-0">
                                        <div className="text-left md:text-right">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Amount</p>
                                            <p className="text-xl font-bold text-primary">Rs. {order.totalAmount.toLocaleString()}</p>
                                        </div>
                                        <div className="ml-auto md:ml-0">
                                            <ChevronRight className="w-6 h-6 text-slate-200 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-neutral-50/50 p-6 flex gap-4 overflow-x-auto">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex-shrink-0 flex items-center gap-4 bg-white p-3 rounded-2xl border border-neutral-100 shadow-sm">
                                            <img src={item.productId?.imageUrl} alt="" className="w-12 h-12 rounded-xl object-cover" />
                                            <div>
                                                <p className="text-xs font-bold text-primary truncate w-24">{item.productId?.name || "Artifact"}</p>
                                                <p className="text-[10px] text-slate-400 font-bold">Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
