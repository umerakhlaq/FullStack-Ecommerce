import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Section */}
          <div className="space-y-8">
            <Link to="/" className="inline-flex items-center gap-2 group">
              <div className="w-12 h-12 rounded-2xl bg-white text-primary flex items-center justify-center font-display font-bold text-2xl group-hover:bg-accent group-hover:text-white transition-all">
                M
              </div>
              <span className="text-3xl font-bold font-display tracking-tight">MARKETPLACE</span>
            </Link>
            <p className="text-white/60 leading-relaxed font-medium">
              A curated platform dedicated to bringing you the world's most exceptional handcrafted artifacts, celebrating the souls of artisans from across the globe.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-xl font-display font-bold">Curations</h4>
            <ul className="space-y-4">
              {['Home', 'Full Collection', 'Our Story', 'Artisans', 'Journal'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Full Collection' ? '/products' : '/'} className="text-white/50 hover:text-accent font-medium flex items-center gap-2 transition-colors">
                    {item} <ArrowUpRight className="w-3 h-3 opacity-0 hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-8">
            <h4 className="text-xl font-display font-bold">Collections</h4>
            <ul className="space-y-4">
              {['Handwoven Textiles', 'Ceramics & Pottery', 'Heritage Jewelry', 'Home Decor', 'Traditional Crafts'].map((item) => (
                <li key={item}>
                  <Link to="/products" className="text-white/50 hover:text-accent font-medium transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h4 className="text-xl font-display font-bold">The Studio</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <p className="text-white/60 text-sm font-medium pt-1">
                  Heritage Lane, Arts District<br />Islamabad, Pakistan
                </p>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <p className="text-white/60 text-sm font-medium pt-2">
                  hello@marketplace.com
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-sm font-bold tracking-widest uppercase text-white/30">
          <p>© {currentYear} MarketPlace Heritage Curator. All rights reserved.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sustainability</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
