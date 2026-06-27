/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CartProvider, useCart } from './contexts/CartContext.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Home } from './pages/Home.tsx';
import { Portfolio } from './pages/Portfolio.tsx';
import { Services } from './pages/Services.tsx';
import { Cart } from './pages/Cart.tsx';
import { Booking } from './pages/Booking.tsx';
import { About } from './pages/About.tsx';
import { Contact } from './pages/Contact.tsx';
import { Login } from './pages/Login.tsx';
import { Register } from './pages/Register.tsx';
import { ForgotPassword } from './pages/ForgotPassword.tsx';
import { ResetPassword } from './pages/ResetPassword.tsx';
import { MyOrders } from './pages/MyOrders.tsx';
import { DatabaseService } from './services/api.js';
import { AuthProvider } from './contexts/AuthContext.tsx';
import { Info, HelpCircle, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SplashLoader } from './components/SplashLoader.tsx';

function AppContent() {
  const { currentTab, setCurrentTab } = useCart();
  const [dbProvider, setDbProvider] = useState<string>('Detecting cache channels...');
  const [isDbMock, setIsDbMock] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // 2.8 seconds beautiful loading screen on first load
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2800);

    async function queryDbStatus() {
      try {
        const stats = await DatabaseService.status();
        setDbProvider(stats.provider);
        setIsDbMock(stats.isMock);
      } catch (err) {
        console.warn("⚠️ API status ping logged offline.");
      }
    }
    queryDbStatus();

    return () => clearTimeout(timer);
  }, []);

  // Map state to corresponding views
  const renderView = () => {
    switch (currentTab) {
      case 'portfolio':
        return <Portfolio />;
      case 'services':
        return <Services />;
      case 'cart':
        return <Cart />;
      case 'booking':
        return <Booking />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'login':
        return <Login />;
      case 'register':
        return <Register />;
      case 'forgot-password':
        return <ForgotPassword />;
      case 'reset-password':
        return <ResetPassword />;
      case 'my-orders':
        return <MyOrders />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      {showSplash ? (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-50 h-screen w-screen overflow-hidden"
        >
          <SplashLoader />
        </motion.div>
      ) : (
        <motion.div
          key="app-main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col min-h-screen bg-offwhite selection:bg-gold-200 selection:text-gold-900"
        >
          
          {/* 1. Header Navigation */}
          <Navbar />

          {/* 2. Database Status strip (Subtle, sleek bar in the page margins) */}
          {isDbMock && (
            <div className="bg-gold-50/70 border-b border-gold-200/20 py-2.5 px-4 text-center text-[10px] text-gold-700 tracking-wider font-mono flex items-center justify-center gap-2">
              <Info className="w-3.5 h-3.5 text-gold-500 shrink-0" />
              <span>Siri Portfolio running on a fully operational, pre-seeded local database. Connect your MONGODB_URI to store logs permanently.</span>
            </div>
          )}

          {/* 3. Main Scenic Viewport Content with animated page transition */}
          <main className="flex-grow overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* 4. Luxury Footer Layout (Airbnb / Apple elegant vibe) */}
          <footer className="bg-charcoal text-white pt-16 pb-12 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-gray-800 pb-12">
                
                {/* Branding Column */}
                <div className="md:col-span-5 space-y-4">
                  <div onClick={() => setCurrentTab('home')} className="flex items-center gap-2.5 cursor-pointer">
                    <div className="flex flex-col">
                      <span className="font-display text-2xl font-light text-white tracking-[0.18em] uppercase">Siri</span>
                      <span className="text-[10px] text-gold-500 font-sans tracking-[0.38em] uppercase font-medium">Photography</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 font-light max-w-sm leading-relaxed">
                    Upscale fine-art lens crafts and physical bound photo albums documenting weddings, summits, and pre-wedding journeys globally since 2011.
                  </p>
                </div>

                {/* Links Column 1 */}
                <div className="md:col-span-3 text-left">
                  <h5 className="font-sans text-[10px] uppercase font-bold text-gold-500 tracking-widest mb-4">The Studio Collection</h5>
                  <ul className="space-y-2.5 text-xs text-gray-400">
                    <li><button onClick={() => setCurrentTab('portfolio')} className="hover:text-gold-300 transition-colors cursor-pointer">Portfolios & Lightbox</button></li>
                    <li><button onClick={() => setCurrentTab('services')} className="hover:text-gold-300 transition-colors cursor-pointer">Photography Packages</button></li>
                    <li><button onClick={() => setCurrentTab('about')} className="hover:text-gold-300 transition-colors cursor-pointer">Story & Craft Philosophy</button></li>
                  </ul>
                </div>

                {/* Links Column 2 */}
                <div className="md:col-span-4 text-left">
                  <h5 className="font-sans text-[10px] uppercase font-bold text-gold-500 tracking-widest mb-4">Pre-Reservations</h5>
                  <ul className="space-y-2.5 text-xs text-gray-400">
                    <li><button onClick={() => setCurrentTab('booking')} className="hover:text-gold-300 transition-colors cursor-pointer">Interactive Booking Sheet</button></li>
                    <li><button onClick={() => setCurrentTab('cart')} className="hover:text-gold-300 transition-colors cursor-pointer">View Selected Services</button></li>
                    <li><button onClick={() => setCurrentTab('contact')} className="hover:text-gold-300 transition-colors cursor-pointer">Inquiries & Contact Pins</button></li>
                  </ul>
                </div>

              </div>

              <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-500 gap-4">
                <div>
                  &copy; {new Date().getFullYear()} Siri Portfolio &bull; Fine Art Visuals. All rights reserved.
                </div>
                
                <div className="flex items-center gap-4 text-gray-400">
                  <span className="font-mono text-[9.5px]">PROVIDER: {dbProvider}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  <span>EST. Venice 2011</span>
                </div>
              </div>

            </div>
          </footer>

        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
