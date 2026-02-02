import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, CreditCard, ChevronRight, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { clearCart } from '../features/cartSlice';
import api from '../lib/axios';
import { toast } from 'react-hot-toast';

export default function Checkout() {
    const { items: cartItems } = useSelector((state) => state.cart);
    const { user } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [address, setAddress] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = subtotal > 5000 ? 0 : 250;
    const total = subtotal + shipping;

    const createOrderMutation = useMutation({
        mutationFn: (orderData) => api.post('/orders/create', orderData),
        onSuccess: () => {
            setIsSuccess(true);
            dispatch(clearCart());
            toast.success("Order placed successfully!", {
                style: { borderRadius: '20px', background: '#1e1b4b', color: '#fff' }
            });
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!address.trim()) return toast.error("Please provide a shipping address.");

        createOrderMutation.mutate({
            items: cartItems,
            totalAmount: total,
            shippingAddress: address
        });
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-neutral-50 pt-32 pb-24 flex items-center justify-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full bg-white rounded-[3rem] p-12 text-center shadow-2xl border border-neutral-100"
                >
                    <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
                        <Check className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-primary mb-4">Order Placed Successfully</h2>
                    <p className="text-slate-500 mb-10 font-medium italic">“Your order is pending and will be confirmed by the seller.”</p>
                    <Button
                        onClick={() => navigate('/products')}
                        className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/95 text-white font-bold"
                    >
                        Return to MarketPlace
                    </Button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-50 pt-32 pb-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                    <div className="space-y-2">
                        <span className="text-accent font-bold text-sm uppercase tracking-widest">
                            Procurement Department
                        </span>
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">Final <span className="italic text-accent">Validation.</span></h1>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-20">
                    <div className="space-y-10">
                        <section className="space-y-6">
                            <h3 className="text-xl font-bold text-primary flex items-center gap-3">
                                <Truck className="w-5 h-5 text-accent" /> Shipping Destination
                            </h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Full Address / Location</label>
                                    <textarea
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        placeholder="Vault address or courier coordinates..."
                                        className="w-full h-32 rounded-[2rem] border-neutral-100 bg-white p-6 shadow-sm focus:ring-2 focus:ring-accent outline-none resize-none"
                                        required
                                    />
                                </div>
                                <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-100 shadow-sm space-y-4">
                                    <div className="flex items-center gap-4 text-emerald-600">
                                        <ShieldCheck className="w-5 h-5" />
                                        <p className="text-sm font-bold">Secure Trade Protocols Active</p>
                                    </div>
                                    <p className="text-xs text-slate-400 leading-relaxed font-medium">Bazaar guarantees the authenticity of every artifact. All shipments are insured and tracked via global guilds.</p>
                                </div>
                                <Button
                                    type="submit"
                                    disabled={createOrderMutation.isPending}
                                    className="w-full h-16 rounded-2xl bg-primary hover:bg-primary/95 text-white font-bold text-lg shadow-xl shadow-primary/20 gap-3 group mt-4"
                                >
                                    {createOrderMutation.isPending ? "Validating..." : "Confirm Procurement"} <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </form>
                        </section>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-neutral-100">
                            <h3 className="text-xl font-bold text-primary mb-8 border-b border-neutral-50 pb-6">Investment Overview</h3>
                            <div className="space-y-4 mb-8">
                                {cartItems.map(item => (
                                    <div key={item._id} className="flex justify-between items-center">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl border border-neutral-50 overflow-hidden">
                                                <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-primary">{item.name}</p>
                                                <p className="text-xs text-slate-400">Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <p className="text-sm font-bold text-primary">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 pt-6 border-t border-neutral-50">
                                <div className="flex justify-between text-sm font-medium text-slate-500">
                                    <span>Subtotal</span>
                                    <span>Rs. {subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm font-medium text-slate-500">
                                    <span>Logistics</span>
                                    <span>{shipping === 0 ? "Free" : `Rs. ${shipping}`}</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold text-primary pt-3">
                                    <span>Total Investment</span>
                                    <span className="text-accent">Rs. {total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
