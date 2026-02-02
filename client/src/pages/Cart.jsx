import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShoppingCart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { removeFromCart, updateQuantity } from '../features/cartSlice';
import { cn } from '../lib/utils';

export default function Cart() {
  const { items: cartItems } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 5000 ? 0 : 250;
  const total = subtotal + shipping;

  const handleQuantityChange = (id, newQty) => {
    if (newQty < 1) return;
    dispatch(updateQuantity({ id, quantity: newQty }));
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 pt-32 pb-24 flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[3rem] p-12 text-center shadow-2xl shadow-primary/5 border border-neutral-100"
        >
          <div className="w-24 h-24 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-300">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-display font-bold text-primary mb-4">Your Vault is Empty</h2>
          <p className="text-slate-500 mb-10 leading-relaxed font-medium">It seems you haven't selected any masterpieces for your collection yet. Exploration awaits.</p>
          <Link to="/products">
            <Button className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/95 text-white font-bold shadow-xl shadow-primary/20 gap-2">
              Start Collection <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="space-y-2">
            <span className="text-accent font-bold text-sm uppercase tracking-widest flex items-center gap-2">
              Secure Procurement
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary">Your Private <span className="italic text-accent">Collection.</span></h1>
          </div>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">{cartItems.length} Artifacts Selected</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-primary/5 border border-neutral-100 flex flex-col sm:flex-row items-center gap-8 group"
                >
                  <div className="w-32 h-32 rounded-3xl overflow-hidden shrink-0 shadow-sm border border-neutral-100">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 space-y-1 text-center sm:text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-1">{item.category}</p>
                    <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">{item.name}</h3>
                    <p className="text-sm font-medium text-slate-400 line-clamp-1">{item.description}</p>
                  </div>

                  <div className="flex flex-col items-center sm:items-end gap-4">
                    <p className="font-bold text-primary">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                    <div className="flex items-center gap-2 bg-neutral-50 p-1 rounded-2xl border border-neutral-100">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 rounded-xl p-0"
                        onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 rounded-xl p-0"
                        onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <button
                      onClick={() => dispatch(removeFromCart(item._id))}
                      className="text-xs font-bold text-red-400 hover:text-red-500 transition-colors uppercase tracking-tighter"
                    >
                      Release Item
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="space-y-8">
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-primary/5 border border-neutral-100 sticky top-32">
              <h3 className="text-2xl font-display font-bold text-primary mb-8 pb-6 border-b border-neutral-50">Collection Summary</h3>

              <div className="space-y-5 mb-10">
                <div className="flex justify-between items-center text-sm font-medium text-slate-500">
                  <span>Artifact Valuation</span>
                  <span className="text-primary font-bold">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-medium text-slate-500">
                  <span>Secure Logistics</span>
                  <span className={cn("font-bold", shipping === 0 ? "text-emerald-500" : "text-primary")}>
                    {shipping === 0 ? "Complimentary" : `Rs. ${shipping}`}
                  </span>
                </div>
                <div className="pt-5 border-t border-neutral-50 flex justify-between items-center">
                  <span className="text-lg font-bold text-primary">Total Investment</span>
                  <span className="text-2xl font-bold text-accent">Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              <Button
                onClick={() => user ? navigate('/checkout') : navigate('/login')}
                className="w-full h-16 rounded-2xl bg-primary hover:bg-primary/95 text-white font-bold text-lg shadow-xl shadow-primary/20 gap-3 group"
              >
                Procedural Checkout <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <p className="mt-6 text-[10px] text-center text-slate-400 font-bold uppercase tracking-[0.2em] leading-relaxed">
                Fully insured and authenticated transactions by the Bazaar Trade Guild.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
