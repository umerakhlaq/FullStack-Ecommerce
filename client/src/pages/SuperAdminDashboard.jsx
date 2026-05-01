import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Users, Package, ShoppingCart, Search, Filter, Trash2, Edit2, CheckCircle, XCircle, MoreVertical, Globe, Settings, Eye, PlusCircle, Edit3, Save, X, Crown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { toast } from 'react-hot-toast';
import { UserAvatar } from '../components/UserAvatar';

const fetchAllUsers = async () => {
    const { data } = await api.get('/admin/users');
    console.log(data);
    return data.users;
};

const fetchAllAdmins = async () => {
    const { data } = await api.get('/admin/admins');
    console.log(data);
    return data.users;
};

const fetchAllOrders = async () => {
    const { data } = await api.get('/admin/all-orders');
    return data.orders;
};

const fetchAllProducts = async () => {
    const { data } = await api.get('/products/getAllProducts');
    return data.products;
};

export default function SuperAdminDashboard() {
    const { user } = useSelector((state) => state.user);
    const navigate = useNavigate();

    React.useEffect(() => {
        if (!user || user.role !== 'superadmin') {
            navigate('/login');
        }
    }, [user, navigate]);
    const [activeTab, setActiveTab] = useState('users');
    const [searchQuery, setSearchQuery] = useState('');
    const [openDropdownId, setOpenDropdownId] = useState(null);
    const [editingUser, setEditingUser] = useState(null);
    const queryClient = useQueryClient();

    const { data: users, isLoading: usersLoading } = useQuery({ queryKey: ['admin-users'], queryFn: fetchAllUsers, enabled: !!user });
    const { data: admins, isLoading: adminsLoading } = useQuery({ queryKey: ['admin-admins'], queryFn: fetchAllAdmins, enabled: !!user });
    const { data: orders, isLoading: ordersLoading } = useQuery({ queryKey: ['admin-orders'], queryFn: fetchAllOrders, enabled: !!user });
    const { data: products, isLoading: productsLoading } = useQuery({ queryKey: ['admin-products'], queryFn: fetchAllProducts, enabled: !!user });

    const userDeleteMutation = useMutation({
        mutationFn: (id) => api.delete(`/admin/users/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-users'] });
            toast.success("User deleted successfully.");
        },
    });

    const userUpdateMutation = useMutation({
        mutationFn: ({ id, data }) => api.patch(`/admin/users/${id}`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-users'] });
            toast.success("User updated successfully.");
            setEditingUser(null);
        },
    });

    const productDeleteMutation = useMutation({
        mutationFn: (id) => api.delete(`/products/deleteProduct/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-products'] });
            toast.success("Product deleted successfully.");
        },
    });

    const orderStatusMutation = useMutation({
        mutationFn: ({ id, status }) => api.patch(`/admin/orders/${id}/status`, { status }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
            toast.success("Order status updated.");
        },
    });

    const handleUserDelete = (id) => {
        toast((t) => (
            <div className="flex flex-col gap-3 max-w-sm">
                <p className="font-bold text-slate-800 text-sm">Delete User?</p>
                <p className="text-xs text-slate-500">Are you sure you want to permanently delete this user? Their access will be revoked.</p>
                <div className="flex gap-2 justify-end mt-2">
                    <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => toast.dismiss(t.id)}>Cancel</Button>
                    <Button size="sm" className="h-8 text-xs bg-red-500 hover:bg-red-600 text-white" onClick={async () => {
                        toast.dismiss(t.id);
                        try {
                            await userDeleteMutation.mutateAsync(id);
                        } catch (err) {
                            toast.error(err.response?.data?.message || "Failed to delete user.");
                        }
                    }}>Yes, Delete</Button>
                </div>
            </div>
        ), { duration: Infinity, id: `delete-user-${id}` });
    };

    const handleUserUpdate = async (e) => {
        e.preventDefault();
        try {
            const { name, email, role, gender, age, about, photoUrl } = editingUser;
            await userUpdateMutation.mutateAsync({
                id: editingUser._id,
                data: { name, email, role, gender, age, about, photoUrl }
            });
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to update user.");
        }
    };

    const handleProductDelete = (id) => {
        toast((t) => (
            <div className="flex flex-col gap-3 max-w-sm">
                <p className="font-bold text-slate-800 text-sm">Delete Product?</p>
                <p className="text-xs text-slate-500">Are you sure you want to permanently delete this product? This action cannot be undone.</p>
                <div className="flex gap-2 justify-end mt-2">
                    <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => toast.dismiss(t.id)}>Cancel</Button>
                    <Button size="sm" className="h-8 text-xs bg-red-500 hover:bg-red-600 text-white" onClick={async () => {
                        toast.dismiss(t.id);
                        try {
                            await productDeleteMutation.mutateAsync(id);
                        } catch (err) {
                            toast.error(err.response?.data?.message || "Failed to delete product.");
                        }
                    }}>Yes, Delete</Button>
                </div>
            </div>
        ), { duration: Infinity, id: `delete-product-${id}` });
    };

    // Filtering Logic
    const filteredUsers = users?.filter(u =>
        u.role === 'user' && u._id !== user?._id && (
            u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            u.email.toLowerCase().includes(searchQuery.toLowerCase())
        )
    ) || [];

    const filteredAdmins = admins?.filter(a =>
        a.role === 'admin' && a._id !== user?._id && (
            a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.email.toLowerCase().includes(searchQuery.toLowerCase())
        )
    ) || [];




    const filteredProducts = products?.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

    const filteredOrders = orders?.filter(o =>
        o._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.buyerId?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.status.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

    const stats = [
        { label: "Global Users", value: users?.length || 0, icon: <Users className="w-5 h-5" />, color: "bg-blue-50 text-blue-600" },
        { label: "Admins", value: admins?.length || 0, icon: <Crown className="w-5 h-5" />, color: "bg-blue-50 text-blue-600" },
        { label: "Active Products", value: products?.length || 0, icon: <Package className="w-5 h-5" />, color: "bg-emerald-50 text-emerald-600" },
        { label: "Total Orders", value: orders?.length || 0, icon: <ShoppingCart className="w-5 h-5" />, color: "bg-amber-50 text-amber-600" },
        { label: "System Health", value: "Optimal", icon: <Globe className="w-5 h-5" />, color: "bg-primary text-white" },
    ];

    if (usersLoading || ordersLoading || productsLoading) return (
        <div className="min-h-screen flex flex-col justify-center items-center gap-4 bg-neutral-50">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-primary font-bold animate-pulse">Initializing System Command...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-neutral-50 pt-32 pb-24 px-6 font-inter">
            <div className="container mx-auto max-w-7xl">
                {/* System Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20">
                            <Shield className="w-3 h-3" /> System Overseer Mode
                        </div>
                        <h1 className="text-5xl md:text-6xl font-display font-bold text-primary italic">Command <span className="not-italic text-slate-300">Center.</span></h1>
                    </div>

                    <div className="flex flex-wrap gap-2 bg-white p-2 rounded-3xl shadow-xl shadow-primary/5 border border-neutral-100 items-center">
                        {[
                            { id: 'users', label: 'Guild Users', icon: <Users className="w-4 h-4" /> },
                            { id: 'admins', label: 'Guild Admins', icon: <Shield className="w-4 h-4" /> },
                            { id: 'products', label: 'Vault Items', icon: <Package className="w-4 h-4" /> },
                            { id: 'orders', label: 'Global Logs', icon: <ShoppingCart className="w-4 h-4" /> },
                        ].map(tab => (
                            <Button
                                key={tab.id}
                                variant={activeTab === tab.id ? 'primary' : 'ghost'}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    setSearchQuery('');
                                    setOpenDropdownId(null);
                                }}
                                className="rounded-2xl px-6 h-12 font-bold gap-2 text-sm"
                            >
                                {tab.icon} {tab.label}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
                    {stats.map((stat, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-primary/5 border border-neutral-100 flex items-center justify-between transition-transform hover:scale-[1.02]">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{stat.label}</p>
                                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                            </div>
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.color}`}>
                                {stat.icon}
                            </div>
                        </div>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="bg-white rounded-[3rem] shadow-2xl shadow-primary/5 border border-neutral-100 overflow-visible"
                    >
                        {/* Search & Filter Header */}
                        <div className="p-8 border-b border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-6 bg-neutral-50/30">
                            <div className="relative w-full md:w-96">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input
                                    className="pl-12 h-14 rounded-2xl border-neutral-200 bg-white shadow-sm focus:ring-primary"
                                    placeholder={`Search ${activeTab}...`}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="flex items-center gap-4">
                                <Button className="h-14 rounded-2xl px-6 bg-slate-900 border-none shadow-xl shadow-slate-900/10 text-white">
                                    <Globe className="w-4 h-4" />
                                </Button>
                                {activeTab === 'products' && (
                                    <Link to="/add-product">
                                        <Button className="h-14 rounded-2xl px-8 bg-accent text-white font-bold shadow-xl shadow-accent/20 gap-2">
                                            <PlusCircle className="w-4 h-4" /> Global List
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* List Content */}
                        <div className="overflow-visible">
                            <table className="w-full text-left">
                                <thead className="bg-neutral-50/50 text-[10px] uppercase font-black tracking-widest text-slate-400">
                                    <tr>
                                        {(activeTab === 'users' || activeTab === 'admins') && <>
                                            <th className="p-8">Identity</th>
                                            <th className="p-8">Contact</th>
                                            <th className="p-8">Account Rank</th>
                                            <th className="p-8 text-right">Actions</th>
                                        </>}
                                        {activeTab === 'products' && <>
                                            <th className="p-8">Masterpiece</th>
                                            <th className="p-8">Artisan</th>
                                            <th className="p-8">Status</th>
                                            <th className="p-8 text-right">Audit</th>
                                        </>}
                                        {activeTab === 'orders' && <>
                                            <th className="p-8">Order ID</th>
                                            <th className="p-8">Recipient</th>
                                            <th className="p-8">Total Value</th>
                                            <th className="p-8 text-right">Update Progression</th>
                                        </>}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-100">


                                    {activeTab === 'users' && filteredUsers.map(u => (
                                        <tr key={u._id} className="hover:bg-neutral-50 transition-colors group">
                                            <td className="p-8">
                                                <div className="flex items-center gap-4">
                                                    <UserAvatar user={u} size="md" />
                                                    <div>
                                                        <p className="font-bold text-primary">{u.name}</p>
                                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Joined {new Date(u.createdAt).toLocaleDateString()}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-8 text-sm font-medium text-slate-500">{u.email}</td>
                                            <td className="p-8">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${u.role === 'superadmin' ? 'bg-primary text-white' :
                                                    u.role === 'admin' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                                                    }`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td className="p-8 text-right relative">
                                                <div className="flex justify-end relative">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => setOpenDropdownId(openDropdownId === u._id ? null : u._id)}
                                                        className="rounded-xl hover:bg-white hover:shadow-md h-10 w-10"
                                                    >
                                                        <MoreVertical className="w-4 h-4 text-slate-400" />
                                                    </Button>

                                                    {/* Dropdown Menu */}
                                                    <AnimatePresence>
                                                        {openDropdownId === u._id && (
                                                            <motion.div
                                                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                                                className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-neutral-100 p-2 z-[100]"
                                                            >
                                                                <button
                                                                    onClick={() => {
                                                                        setEditingUser(u);
                                                                        setOpenDropdownId(null);
                                                                    }}
                                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-slate-600 hover:bg-neutral-50 hover:text-primary transition-colors"
                                                                >
                                                                    <Edit2 className="w-4 h-4" /> Edit Profile
                                                                </button>
                                                                <div className="h-px bg-neutral-50 my-1" />
                                                                <button
                                                                    onClick={() => {
                                                                        handleUserDelete(u._id);
                                                                        setOpenDropdownId(null);
                                                                    }}
                                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-red-500 hover:bg-red-50 transition-colors"
                                                                >
                                                                    <Trash2 className="w-4 h-4" /> Banish User
                                                                </button>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}


                                    {/* {active === 'admins' && filteredAdmins.map(a => (
                                        <tr key={a._id} className="hover:bg-neutral-50 transition-colors group">
                                            <td className="p-8">
                                                <div className="flex items-center gap-4">
                                                    <UserAvatar user={a} size="md" />
                                                    <div>
                                                        <p className="font-bold text-primary">{a.name}</p>
                                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Joined {new Date(a.createdAt).toLocaleDateString()}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-8 text-sm font-medium text-slate-500">{a.email}</td>
                                            <td className="p-8">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${a.role === 'superadmin' ? 'bg-primary text-white' :
                                                    a.role === 'admin' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                                                    }`}>
                                                    {a.role}
                                                </span>
                                            </td>
                                            <td className="p-8 text-right relative">
                                                <div className="flex justify-end relative">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => setOpenDropdownId(openDropdownId === a._id ? null : a._id)}
                                                        className="rounded-xl hover:bg-white hover:shadow-md h-10 w-10"
                                                    >
                                                        <MoreVertical className="w-4 h-4 text-slate-400" />
                                                    </Button>

                                                    {/* Dropdown Menu }
                                                    <AnimatePresence>
                                                        {openDropdownId === a._id && (
                                                            <motion.div
                                                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                                                className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-neutral-100 p-2 z-[100]"
                                                            >
                                                                <button
                                                                    onClick={() => {
                                                                        setEditingUser(a);
                                                                        setOpenDropdownId(null);
                                                                    }}
                                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-slate-600 hover:bg-neutral-50 hover:text-primary transition-colors"
                                                                >
                                                                    <Edit2 className="w-4 h-4" /> Edit Profile
                                                                </button>
                                                                <div className="h-px bg-neutral-50 my-1" />
                                                                <button
                                                                    onClick={() => {
                                                                        handleUserDelete(a._id);
                                                                        setOpenDropdownId(null);
                                                                    }}
                                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-red-500 hover:bg-red-50 transition-colors"
                                                                >
                                                                    <Trash2 className="w-4 h-4" /> Banish User
                                                                </button>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </td>
                                        </tr>
                                    ))} */}


                                    {activeTab === 'admins' && filteredAdmins.map(a => (
                                        <tr key={a._id} className="hover:bg-neutral-50 transition-colors group">
                                            <td className="p-8">
                                                <div className="flex items-center gap-4">
                                                    <UserAvatar user={a} size="md" />
                                                    <div>
                                                        <p className="font-bold text-primary">{a.name}</p>
                                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Joined {new Date(a.createdAt).toLocaleDateString()}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-8 text-sm font-medium text-slate-500">{a.email}</td>
                                            <td className="p-8">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${a.role === 'superadmin' ? 'bg-primary text-white' :
                                                    a.role === 'admin' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                                                    }`}>
                                                    {a.role}
                                                </span>
                                            </td>
                                            <td className="p-8 text-right relative">
                                                <div className="flex justify-end relative">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => setOpenDropdownId(openDropdownId === a._id ? null : a._id)}
                                                        className="rounded-xl hover:bg-white hover:shadow-md h-10 w-10"
                                                    >
                                                        <MoreVertical className="w-4 h-4 text-slate-400" />
                                                    </Button>

                                                    {/* Dropdown Menu */}
                                                    <AnimatePresence>
                                                        {openDropdownId === a._id && (
                                                            <motion.div
                                                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                                                className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-neutral-100 p-2 z-[100]"
                                                            >
                                                                <button
                                                                    onClick={() => {
                                                                        setEditingUser(a);
                                                                        setOpenDropdownId(null);
                                                                    }}
                                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-slate-600 hover:bg-neutral-50 hover:text-primary transition-colors"
                                                                >
                                                                    <Edit2 className="w-4 h-4" /> Edit Profile
                                                                </button>
                                                                <div className="h-px bg-neutral-50 my-1" />
                                                                <button
                                                                    onClick={() => {
                                                                        handleUserDelete(a._id);
                                                                        setOpenDropdownId(null);
                                                                    }}
                                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-red-500 hover:bg-red-50 transition-colors"
                                                                >
                                                                    <Trash2 className="w-4 h-4" /> Banish User
                                                                </button>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}

                                    {/* Products and Orders tabs same as before... */}
                                    {activeTab === 'products' && filteredProducts.map(p => (
                                        <tr key={p._id} className="hover:bg-neutral-50 transition-colors group">
                                            <td className="p-8">
                                                <div className="flex items-center gap-4">
                                                    <img src={p.imageUrl} alt={p.name} className="w-12 h-12 rounded-xl object-cover shadow-sm" />
                                                    <div>
                                                        <p className="font-bold text-primary">{p.name}</p>
                                                        <p className="text-[10px] text-accent font-black uppercase tracking-widest">Rs. {p.price.toLocaleString()}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-8">
                                                <p className="text-sm font-bold text-slate-500">ID: {p.userId.slice(-6).toUpperCase()}</p>
                                            </td>
                                            <td className="p-8">
                                                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">Active</span>
                                            </td>
                                            <td className="p-8 text-right">
                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Link to={`/edit-product/${p._id}`}>
                                                        <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-white hover:shadow-md text-primary">
                                                            <Edit3 className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => handleProductDelete(p._id)}
                                                        className="w-10 h-10 rounded-xl hover:bg-red-50 hover:text-red-600 text-red-500"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {activeTab === 'orders' && filteredOrders.map(o => (
                                        <tr key={o._id} className="hover:bg-neutral-50 transition-colors group">
                                            <td className="p-8">
                                                <p className="font-bold text-primary">#{o._id.slice(-6).toUpperCase()}</p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(o.createdAt).toLocaleDateString()}</p>
                                            </td>
                                            <td className="p-8 text-sm font-bold text-slate-500">{o.buyerId?.name || "Anonymous"}</td>
                                            <td className="p-8 font-bold text-primary">Rs. {o.totalAmount.toLocaleString()}</td>
                                            <td className="p-8 text-right">
                                                <select
                                                    value={o.status}
                                                    onChange={(e) => orderStatusMutation.mutate({ id: o._id, status: e.target.value })}
                                                    className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-none outline-none cursor-pointer ${o.status === 'delivered' ? 'bg-primary text-white' :
                                                        o.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' :
                                                            o.status === 'processing' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
                                                        }`}
                                                >
                                                    <option value="pending">Pending</option>
                                                    <option value="confirmed">Confirmed</option>
                                                    <option value="processing">Processing</option>
                                                    <option value="shipped">Shipped</option>
                                                    <option value="delivered">Delivered</option>
                                                    <option value="cancelled">Cancelled</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Edit User Modal */}
            <AnimatePresence>
                {editingUser && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 sm:p-24 bg-primary/20 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-12 relative border border-white"
                        >
                            <button onClick={() => setEditingUser(null)} className="absolute top-8 right-8 p-3 rounded-2xl hover:bg-neutral-50 transition-colors">
                                <X className="w-6 h-6 text-slate-400" />
                            </button>

                            <h2 className="text-3xl font-display font-bold text-primary mb-12 italic">Edit User <span className="text-accent underline">Identity.</span></h2>

                            <div className="flex justify-center mb-10">
                                <UserAvatar user={editingUser} size="lg" />
                            </div>

                            <form onSubmit={handleUserUpdate} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Full Name</label>
                                    <Input
                                        value={editingUser.name}
                                        onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                                        className="h-14 rounded-2xl border-neutral-100 bg-neutral-50 font-bold focus:ring-accent"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Account Rank</label>
                                    <select
                                        value={editingUser.role}
                                        onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                                        className="w-full h-14 rounded-2xl border-none bg-neutral-50 font-bold px-4 outline-none focus:ring-2 focus:ring-accent transition-all"
                                    >
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                        {/* <option value="superadmin">Super Admin</option> */}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Icon URL</label>
                                    <Input
                                        value={editingUser.photoUrl}
                                        onChange={(e) => setEditingUser({ ...editingUser, photoUrl: e.target.value })}
                                        className="h-14 rounded-2xl border-neutral-100 bg-neutral-50 font-bold"
                                    />
                                </div>

                                <div className="pt-6 flex gap-4">
                                    <Button type="submit" className="flex-1 h-14 rounded-2xl bg-accent text-white font-bold shadow-xl shadow-accent/20 gap-3">
                                        <Save className="w-5 h-5" /> Save Changes
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
