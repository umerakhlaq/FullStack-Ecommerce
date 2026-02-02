import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, Search, LogOut, Package, Shield, X, PlusCircle } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';
import { useSelector, useDispatch } from 'react-redux';
import { logout as logoutAction } from '../features/userSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { UserAvatar } from './UserAvatar';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const cartItems = useSelector((state) => state.cart.items);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = React.useRef(null);

  const isHomePage = location.pathname === '/';
  const shouldShowSolid = !isHomePage || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    dispatch(logoutAction());
    setIsDropdownOpen(false);
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 py-3 md:px-8 md:py-4",
        shouldShowSolid
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-neutral-100/50"
          : "bg-transparent",
        "text-primary"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-xl transition-all duration-300 shadow-sm",
            shouldShowSolid ? "bg-primary text-white" : "bg-primary text-white"
          )}>
            M
          </div>
          <h1 className="text-2xl font-bold font-display tracking-tight hidden sm:block">
            MARKETPLACE
          </h1>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "relative py-2 transition-colors hover:text-accent",
                location.pathname === link.path && "text-accent after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <button className={cn(
            "p-2 rounded-full transition-colors",
            shouldShowSolid ? "hover:bg-slate-100" : "hover:bg-white/10"
          )}>
            <Search className="w-5 h-5" />
          </button>

          <Link to="/cart" className="relative p-2 hover:bg-primary/5 rounded-full transition-colors">
            <ShoppingCart className="w-5 h-5" />
            {cartItems.length > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 bg-accent text-white text-[10px] flex items-center justify-center rounded-full font-bold shadow-sm">
                {cartItems.length}
              </span>
            )}
          </Link>

          <div className="h-6 w-px bg-current opacity-20 mx-1 hidden sm:block"></div>

          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={cn(
                  "flex items-center gap-3 pl-3 pr-2 py-1.5 rounded-full border transition-all hover:shadow-md active:scale-95",
                  shouldShowSolid ? "border-slate-200 bg-white" : "border-white/20 bg-white/5"
                )}
              >
                <div className="flex flex-col items-end hidden md:flex">
                  <span className="text-[10px] uppercase font-black tracking-widest text-accent leading-none mb-0.5">{user.role}</span>
                  <span className="text-xs font-bold truncate max-w-[100px] text-primary">{user.name}</span>
                </div>
                <UserAvatar user={user} size="sm" />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-neutral-100 p-2 z-[60]"
                  >
                    <div className="px-4 py-3 mb-2 border-b border-neutral-50 md:hidden">
                      <p className="text-[10px] font-black uppercase tracking-widest text-accent">{user.role}</p>
                      <p className="text-sm font-bold text-primary truncate">{user.name}</p>
                    </div>

                    {user?.role === 'user' && (
                      <Link
                        to="/orders"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-neutral-50 hover:text-primary transition-colors"
                      >
                        <Package className="w-4 h-4" /> My Orders
                      </Link>
                    )}

                    {/* <Link
                      to="/orders"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-neutral-50 hover:text-primary transition-colors"
                    >
                      <Package className="w-4 h-4" /> My Orders
                    </Link> */}

                    <Link
                      to="/account"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-neutral-50 hover:text-primary transition-colors"
                    >
                      <User className="w-4 h-4" /> My Profile
                    </Link>

                    {(user.role === 'admin' || user.role === 'superadmin') && (
                      <Link
                        to={user.role === 'superadmin' ? "/superadmin/dashboard" : "/admin/dashboard"}
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-neutral-50 hover:text-primary transition-colors"
                      >
                        {user.role === 'superadmin' ? <Shield className="w-4 h-4" /> : <Package className="w-4 h-4" />}
                        {user.role === 'superadmin' ? "System Command" : "Merchant Dashboard"}
                      </Link>
                    )}

                    <div className="h-px bg-neutral-50 my-2" />

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="hidden sm:block">
                <Button variant="ghost" className="text-sm font-bold hover:bg-black/5">Login</Button>
              </Link>
              <Link to="/signup">
                <Button variant="accent" size="sm" className="font-bold shadow-lg shadow-accent/20 rounded-full px-6">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}

          <button
            className="md:hidden p-2 ml-1 text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white text-slate-900 absolute top-full left-0 right-0 shadow-2xl border-t border-slate-100 overflow-hidden"
          >
            <nav className="flex flex-col p-6 gap-4 font-bold">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} onClick={() => setIsMobileMenuOpen(false)}>
                  {link.name}
                </Link>
              ))}
              {user && (
                <Link to="/orders" onClick={() => setIsMobileMenuOpen(false)}>
                  My Orders
                </Link>
              )}
              {!user && (
                <Link to="/login" className="pt-4 border-t border-slate-100" onClick={() => setIsMobileMenuOpen(false)}>
                  Login
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header >
  );
}
