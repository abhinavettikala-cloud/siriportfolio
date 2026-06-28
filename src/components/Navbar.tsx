/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext.js';
import { useAuth } from '../contexts/AuthContext.js';
import { ShoppingBag, Menu, X, Camera, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { currentTab, setCurrentTab, cartItems } = useCart();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationLinks = [
    { id: 'home', label: 'Home' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Studio' },
    { id: 'contact', label: 'Contact' },
    ...(user 
      ? [
          { id: 'my-orders', label: 'My Orders' },
          { id: 'logout', label: 'Logout' }
        ]
      : [
          { id: 'login', label: 'Client Login' }
        ]
    )
  ];

  const totalCartCount = cartItems.length;

  return (
    <motion.nav
      id="app-navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Elegant Gold Logo in Artistic Flair Monogram */}
          <motion.div 
            onClick={() => setCurrentTab('home')} 
            className="flex items-center gap-3 cursor-pointer group text-charcoal font-sans"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-white font-serif text-2xl font-bold italic shadow-xs">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-[0.1em] text-charcoal uppercase leading-[1.1]">
                Siri<span className="font-bold text-[#D4AF37]">Portfolio</span>
              </span>
              <span className="text-[8px] font-sans font-medium tracking-[0.38em] text-gold-600 uppercase">
                Premium Luxury Studio
              </span>
            </div>
          </motion.div>

          {/* Desktop Links (Artistic Flair high-fashion minimal) */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  if (link.id === 'logout') {
                    logout();
                    setCurrentTab('home');
                  } else {
                    setCurrentTab(link.id);
                  }
                }}
                className={`relative py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-all hover:text-[#D4AF37] cursor-pointer ${
                  currentTab === link.id ? 'text-[#D4AF37]' : 'text-[#1F2937]'
                }`}
              >
                {link.label}
                {currentTab === link.id && (
                  <motion.span 
                    layoutId="navbarActiveUnderline"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4AF37]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
            
            <motion.button
              onClick={() => setCurrentTab('booking')}
              whileHover={{ scale: 1.03, backgroundColor: "#D4AF37", color: "#ffffff" }}
              whileTap={{ scale: 0.98 }}
              className={`bg-[#1F2937] text-white px-5 py-2.5 rounded-none transition-colors text-xs uppercase tracking-widest font-semibold cursor-pointer ${
                currentTab === 'booking' ? 'bg-[#D4AF37]' : ''
              }`}
            >
              Book a Session
            </motion.button>
          </div>

          {/* Right Utilities (User, Cart Bag and Mobile Menu Toggle) */}
          <div className="flex items-center gap-4">
            
            {/* User Account Access */}
            <button
              onClick={() => setCurrentTab(user ? 'my-orders' : 'login')}
              className="p-2.5 rounded-full border border-gray-100 bg-white shadow-xs transition-all hover:border-gold-300 hover:bg-gray-50 cursor-pointer"
              title={user ? 'My Orders' : 'Login'}
            >
              <User className="w-4 h-4 text-gray-600 hover:text-gold-600" />
            </button>

            {/* Elegant Cart bag */}
            <motion.button
              onClick={() => setCurrentTab('cart')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative p-2.5 rounded-full border border-gray-100 bg-white shadow-xs transition-all hover:border-gold-300 group cursor-pointer ${
                currentTab === 'cart' ? 'border-gold-400 bg-gold-50' : 'hover:bg-gray-50'
              }`}
              title="View Bookings Cart"
            >
              <ShoppingBag className={`w-4 h-4 transition-colors ${
                currentTab === 'cart' ? 'text-gold-600' : 'text-gray-600 group-hover:text-gold-600'
              }`} />
              <AnimatePresence mode="popLayout">
                {totalCartCount > 0 && (
                  <motion.span 
                    key={totalCartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 12 }}
                    className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-gold-500 text-[9px] font-bold text-white shadow-xs border border-white"
                  >
                    {totalCartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full border border-gray-100 bg-white md:hidden text-gray-600 hover:text-gold-600 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-t border-gray-100 bg-white overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navigationLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    if (link.id === 'logout') {
                      logout();
                      setCurrentTab('home');
                    } else {
                      setCurrentTab(link.id);
                    }
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium uppercase tracking-wider transition-all cursor-pointer ${
                    currentTab === link.id
                      ? 'bg-gold-50 text-gold-600 font-semibold pl-6 border-l-4 border-gold-500'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gold-500'
                  }`}
                >
                  {link.label}
                </button>
              ))}


              <button
                onClick={() => {
                  setCurrentTab('cart');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between w-full px-4 py-3 rounded-lg text-sm font-medium uppercase tracking-wider transition-all cursor-pointer ${
                  currentTab === 'cart'
                    ? 'bg-gold-50 text-gold-600 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gold-500'
                }`}
              >
                <span>Review Bookings Cart</span>
                <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-gold-500 text-white">
                  {totalCartCount} selected
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
