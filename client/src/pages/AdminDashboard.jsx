import React from 'react';
import { useSelector } from 'react-redux';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/axios';
import { motion } from 'framer-motion';
import { Package, DollarSign, ShoppingCart, TrendingUp, ArrowRight, Clock, CheckCircle, PackageCheck, PlusCircle, Edit3, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Input } from '../components/ui/input';

import { toast } from 'react-hot-toast';

const fetchAdminSales = async () => {
    const { data } = await api.get('/admin/my-sales');
    return data.orders;
};

const fetchMyProducts = async () => {
    const { data } = await api.get('/products/my-products');
    return data.products;
};

export default function AdminDashboard() {
    const { user } = useSelector((state) => state.user);
    const queryClient = useQueryClient();
    const [searchQuery, setSearchQuery] = React.useState('');

    const { data: sales, isLoading: salesLoading } = useQuery({
        queryKey: ['admin-sales'],
        queryFn: fetchAdminSales,
    });

    const { data: myProducts, isLoading: productsLoading } = useQuery({
        queryKey: ['my-products'],
        queryFn: fetchMyProducts,
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => api.delete(`/products/deleteProduct/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['my-products'] });
            toast.success("Product successfully deleted.");
        },
    });

    const orderStatusMutation = useMutation({
        mutationFn: ({ id, status }) => api.patch(`/admin/orders/${id}/status`, { status }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-sales'] });
            toast.success("Order status updated.");
        },
    });

    const handleStatusUpdate = async (id, status) => {
        try {
            await orderStatusMutation.mutateAsync({ id, status });
        } catch (err) {
            toast.error(err.response?.data?.message || "Status update failed.");
        }
    };

    const handleDelete = (id) => {
        toast((t) => (
            <div className="flex flex-col gap-3 max-w-sm">
                <p className="font-bold text-slate-800 text-sm">Delete Product?</p>
                <p className="text-xs text-slate-500">Are you sure you want to permanently delete this product? This action cannot be undone.</p>
                <div className="flex gap-2 justify-end mt-2">
                    <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => toast.dismiss(t.id)}>Cancel</Button>
                    <Button size="sm" className="h-8 text-xs bg-red-500 hover:bg-red-600 text-white" onClick={async () => {
                        toast.dismiss(t.id);
                        try {
                            await deleteMutation.mutateAsync(id);
                        } catch (err) {
                            toast.error(err.response?.data?.message || "Failed to delete product.");
                        }
                    }}>Yes, Delete</Button>
                </div>
            </div>
        ), { duration: Infinity, id: `delete-${id}` });
    };

    const filteredProducts = myProducts?.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

    const totalRevenue = sales?.reduce((acc, order) => acc + order.totalAmount, 0) || 0;

    const stats = [
        { label: "Active Listings", value: myProducts?.length || 0, icon: <Package className="w-5 h-5" />, color: "bg-blue-50 text-blue-600" },
        { label: "Total Revenue", value: `Rs. ${totalRevenue.toLocaleString()}`, icon: <DollarSign className="w-5 h-5" />, color: "bg-emerald-50 text-emerald-600" },
        { label: "Total Orders", value: sales?.length || 0, icon: <ShoppingCart className="w-5 h-5" />, color: "bg-amber-50 text-amber-600" },
        { label: "Avg. Sale", value: sales?.length ? `Rs. ${Math.round(totalRevenue / sales.length).toLocaleString()}` : '0', icon: <TrendingUp className="w-5 h-5" />, color: "bg-purple-50 text-purple-600" },
    ];

    if (salesLoading || productsLoading) return (
        <div className="min-h-screen flex flex-col justify-center items-center gap-4 bg-neutral-50">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
            <p className="text-primary font-bold animate-pulse">Syncing with the trade guild...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-neutral-50 pt-32 pb-24 px-6 font-inter">
            <div className="container mx-auto max-w-7xl">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                    <div className="space-y-2">
                        <span className="text-accent font-bold text-sm uppercase tracking-widest flex items-center gap-2">
                            Verified Merchant Dashboard
                        </span>
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">Merchant <span className="italic text-accent">Command.</span></h1>
                    </div>
                    <Link to="/add-product">
                        <Button className="rounded-full bg-primary hover:bg-primary/95 text-white px-8 h-12 shadow-xl shadow-primary/20 gap-2">
                            <PlusCircle className="w-4 h-4" /> List New Artifact
                        </Button>
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {stats.map((stat, i) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={i}
                            className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-primary/5 border border-neutral-100 flex items-center gap-6"
                        >
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${stat.color}`}>
                                {stat.icon}
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">{stat.label}</p>
                                <p className="text-xl font-bold text-primary">{stat.value}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Recent Orders List */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-[3rem] shadow-2xl shadow-primary/5 border border-neutral-100 overflow-hidden">
                            <div className="p-8 border-b border-neutral-100 flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-10">
                                <h3 className="text-xl font-bold text-primary flex items-center gap-3">
                                    <Clock className="w-5 h-5 text-accent" /> Recent Artifact Sales
                                </h3>
                                <Button variant="ghost" className="text-sm font-bold text-accent hover:text-accent/80">View All Archive</Button>
                            </div>

                            <div className="p-4">
                                {!sales || sales.length === 0 ? (
                                    <div className="py-20 text-center space-y-4">
                                        <ShoppingCart className="w-12 h-12 text-slate-200 mx-auto" />
                                        <p className="text-slate-400 font-medium italic">No recent transactions recorded in the scrolls.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {sales.slice(0, 5).map((order) => (
                                            <div key={order._id} className="group p-4 rounded-3xl hover:bg-neutral-50 border border-transparent hover:border-neutral-100 transition-all flex items-center justify-between">
                                                <div className="flex items-center gap-6">
                                                    <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                                                        <PackageCheck className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-3">
                                                            <p className="font-bold text-primary group-hover:text-accent transition-colors">Order #{order._id.slice(-6).toUpperCase()}</p>
                                                            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${order.status === 'delivered' ? 'bg-emerald-50 text-emerald-600' :
                                                                order.status === 'pending' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                                                                {order.status}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{order.buyerId?.name || "Anonymous Requester"}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right flex items-center gap-6">
                                                    <div className="mr-4">
                                                        <p className="font-bold text-primary text-sm">Rs. {order.totalAmount.toLocaleString()}</p>
                                                    </div>

                                                    {/* Seller Action Buttons */}
                                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        {order.status === 'pending' && (
                                                            <Button
                                                                onClick={() => handleStatusUpdate(order._id, 'confirmed')}
                                                                size="sm" className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white h-9 px-4 text-xs font-bold"
                                                            >
                                                                Confirm
                                                            </Button>
                                                        )}
                                                        {order.status === 'confirmed' && (
                                                            <Button
                                                                onClick={() => handleStatusUpdate(order._id, 'shipped')}
                                                                size="sm" className="rounded-xl bg-blue-500 hover:bg-blue-600 text-white h-9 px-4 text-xs font-bold"
                                                            >
                                                                Ship
                                                            </Button>
                                                        )}
                                                        {['pending', 'confirmed'].includes(order.status) && (
                                                            <Button
                                                                onClick={() => handleStatusUpdate(order._id, 'cancelled')}
                                                                variant="ghost" size="sm" className="rounded-xl text-red-500 hover:bg-red-50 h-9 px-4 text-xs font-bold"
                                                            >
                                                                Cancel
                                                            </Button>
                                                        )}
                                                    </div>
                                                    <Button variant="ghost" size="icon" className="rounded-xl">
                                                        <ArrowRight className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) || []}
                            </div>
                        </div>

                        {/* Inventory Quick View */}
                        <div className="bg-white rounded-[3rem] shadow-2xl shadow-primary/5 border border-neutral-100 overflow-hidden">
                            <div className="p-8 border-b border-neutral-100 bg-white/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <h3 className="text-xl font-bold text-primary">Your Artifact Inventory</h3>
                                <div className="relative w-full sm:w-64">
                                    <Input
                                        placeholder="Search artifacts..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="h-10 rounded-xl border-neutral-200 bg-white focus:ring-accent"
                                    />
                                </div>
                            </div>
                            <div className="p-4 space-y-3">
                                {filteredProducts.map(product => (
                                    <div key={product._id} className="group flex flex-col md:flex-row gap-6 p-4 rounded-3xl bg-neutral-50/50 border border-neutral-100 hover:border-accent/30 transition-all items-center">
                                        <div className="flex items-center gap-4 flex-1">
                                            <img src={product.imageUrl} alt={product.name} className="w-16 h-16 rounded-2xl object-cover shadow-sm" />
                                            <div>
                                                <h4 className="font-bold text-primary truncate w-40">{product.name}</h4>
                                                <p className="text-xs font-black uppercase text-accent tracking-tighter">Rs. {product.price.toLocaleString()} • {product.category}</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 w-full md:w-auto">
                                            <Link to={`/edit-product/${product._id}`} className="flex-1">
                                                <Button variant="outline" size="sm" className="w-full rounded-xl bg-white border-neutral-200 hover:bg-neutral-50 h-10 gap-2">
                                                    <Edit3 className="w-3.5 h-3.5" /> Edit
                                                </Button>
                                            </Link>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleDelete(product._id)}
                                                className="flex-1 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-600 border border-red-50 h-10 gap-2"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" /> Delete
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                                {filteredProducts.length === 0 && (
                                    <div className="py-12 text-center text-slate-400 italic">
                                        {searchQuery ? "No artifacts match your search." : "Your archive is currently empty."}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Side Sidebar - Profile & Actions */}
                    <div className="space-y-8">
                        <div className="bg-primary rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-primary/20">
                            <div className="relative z-10 space-y-8">
                                <div className="space-y-2">
                                    <h4 className="text-white/60 text-xs font-black uppercase tracking-widest">Master Merchant</h4>
                                    <p className="text-3xl font-display font-bold leading-tight">{user.name}</p>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 p-4 rounded-3xl bg-white/10 backdrop-blur-md border border-white/10">
                                        <CheckCircle className="w-5 h-5 text-accent" />
                                        <div>
                                            <p className="text-xs font-bold">Account Integrity</p>
                                            <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest">100% Verified</p>
                                        </div>
                                    </div>
                                    <Button className="w-full h-14 rounded-2xl bg-accent hover:bg-accent/95 text-white font-bold shadow-xl shadow-accent/20 border-none">
                                        Merchant Profile
                                    </Button>
                                    <Button variant="ghost" className="w-full h-14 rounded-2xl border border-white/10 text-white/60 hover:text-white transition-colors">
                                        Security Vault
                                    </Button>
                                </div>
                            </div>
                            {/* Bg Decoration */}
                            <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-accent/20 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                        </div>

                        <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-primary/5 border border-neutral-100">
                            <h4 className="font-bold text-primary mb-6">Guild Notifications</h4>
                            <div className="space-y-6">
                                {[
                                    { msg: "Artifact appraisal pending for Copper Urn.", time: "2h ago" },
                                    { msg: "New collection request from the Northern Isles.", time: "1d ago" },
                                ].map((notif, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 "></div>
                                        <div>
                                            <p className="text-xs font-bold text-primary">{notif.msg}</p>
                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-1">{notif.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
