import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Star, Truck, ShieldCheck, Heart, ArrowLeft, ShoppingBag, Share2, Award, Globe } from 'lucide-react';
import api from '../lib/axios';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cartSlice';
import { toast } from 'react-hot-toast';

const fetchProduct = async (id) => {
  const { data } = await api.get(`/products/getProduct/${id}`);
  return data.product;
};

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProduct(id),
  });

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to your private collection!`, {
      icon: '💎',
      style: {
        borderRadius: '20px',
        background: '#1e1b4b',
        color: '#fff',
        fontFamily: 'Inter, sans-serif',
        fontSize: '14px',
        fontWeight: '600'
      },
    });
  };

  if (isLoading) return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-4 bg-neutral-50">
      <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      <p className="text-primary font-bold animate-pulse">Consulting the artisans...</p>
    </div>
  );

  if (isError) return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4 text-center">
      <div className="p-12 bg-white rounded-3xl shadow-xl max-w-md border border-red-100">
        <h2 className="text-2xl font-display font-bold text-red-600 mb-4">Discovery Failed</h2>
        <p className="text-slate-500 mb-8">This particular masterpiece seems to be hidden from our view at the moment.</p>
        <Link to="/products">
          <Button className="w-full rounded-full">Back to Collection</Button>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50 pt-32 pb-24">
      <div className="container mx-auto px-6">
        {/* Breadcrumb / Back Navigation */}
        <Link to="/products" className="inline-flex items-center gap-2 text-slate-400 hover:text-primary transition-colors mb-12 font-bold text-sm uppercase tracking-widest group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Collection
        </Link>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Gallery Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="aspect-[4/5] bg-white rounded-[3rem] overflow-hidden shadow-2xl relative group">
              <img
                src={product.imageUrl || "https://placehold.co/600x600?text=Heritage+Masterpiece"}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute top-8 left-8">
                <span className="px-6 py-3 bg-white/80 backdrop-blur-md rounded-2xl text-[10px] font-black uppercase tracking-widest text-primary border border-white/50 shadow-lg">
                  {product.category}
                </span>
              </div>
              <Button variant="ghost" size="icon" className="absolute top-8 right-8 w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-red-500 transition-all">
                <Heart className="w-6 h-6" />
              </Button>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: <Award className="w-5 h-5" />, label: "Certificate" },
                { icon: <ShieldCheck className="w-5 h-5" />, label: "Inspected" },
                { icon: <Globe className="w-5 h-5" />, label: "Global Ship" }
              ].map((item, i) => (
                <div key={i} className="bg-white/50 p-4 rounded-3xl border border-neutral-100 flex flex-col items-center gap-3 text-center">
                  <div className="text-accent">{item.icon}</div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-accent font-bold text-xs uppercase tracking-[0.3em]">
                  <Star className="w-4 h-4 fill-accent" /> Featured Collection
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Vault Reference: #{product._id.slice(-6).toUpperCase()}</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-primary leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1 text-primary font-bold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn("w-4 h-4", i < 4 ? "fill-primary" : "fill-primary/20")} />
                  ))}
                  <span className="ml-2 text-sm text-slate-400 font-medium">(4.8 Curation Score)</span>
                </div>
                <div className="h-4 w-px bg-neutral-200"></div>
                <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Pristine Condition
                </span>
              </div>
            </div>

            <div className="p-8 bg-white rounded-[2.5rem] shadow-xl shadow-primary/5 border border-neutral-100 space-y-8">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest underline decoration-accent decoration-2 underline-offset-4">Valuation</span>
                <p className="text-4xl font-bold text-primary">Rs. {product.price?.toLocaleString()}</p>
              </div>

              <div className="space-y-4">
                <p className="text-slate-500 leading-relaxed font-medium">
                  {product.description}
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 h-16 rounded-2xl bg-primary hover:bg-primary/95 text-white font-bold text-lg shadow-xl shadow-primary/20 gap-3 group"
                >
                  Add to Private Collection <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </Button>
                <Button variant="ghost" size="icon" className="h-16 w-16 rounded-2xl border border-neutral-100 hover:bg-neutral-50 transition-all shrink-0">
                  <Share2 className="w-6 h-6 text-slate-400" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="flex items-center gap-4 bg-white/40 p-6 rounded-3xl border border-neutral-100">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm">Priority Shipping</h4>
                  <p className="text-xs text-slate-400 font-medium">Insured global delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/40 p-6 rounded-3xl border border-neutral-100">
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm">Authenticity Promise</h4>
                  <p className="text-xs text-slate-400 font-medium">Guaranteed artisan craft</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
