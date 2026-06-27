/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useCart } from '../contexts/CartContext.tsx';
import { useAuth } from '../contexts/AuthContext.tsx';
import { Trash2, AlertCircle, Sparkles, ArrowRight, ShoppingBag, FileText } from 'lucide-react';

export const Cart: React.FC = () => {
  const { cartItems, removeFromCart, totalPrice, setCurrentTab } = useCart();
  const { user } = useAuth();

  const handleProceedToCheckout = () => {
    if (!user) {
      setCurrentTab('login');
      return;
    }
    setCurrentTab('booking');
  };

  return (
    <div id="cart-view" className="py-16 md:py-24 bg-offwhite min-h-[90vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center mb-12">
          <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-1">Your Retainer Summary</span>
          <h1 className="font-display text-3xl sm:text-4xl text-charcoal font-light">Custom Commission Selections</h1>
          <p className="text-xs text-gray-400 mt-2 font-light">Review your customized event specifications and checkout to lock down scheduling locks.</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-xs">
            <div className="w-14 h-14 bg-gold-50 rounded-full flex items-center justify-center mx-auto text-gold-500 mb-6">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="font-display font-medium text-lg text-charcoal">Your booking reservation cart is empty</h3>
            <p className="text-xs text-gray-400 mt-1.5 max-w-sm mx-auto font-light leading-relaxed">
              Explore our photography niches and customizable packages to add dynamic wedding, pre-wedding, or summit sessions.
            </p>
            <button
              onClick={() => setCurrentTab('services')}
              className="mt-6 text-xs uppercase tracking-widest font-bold px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white rounded-full transition-all cursor-pointer shadow-md"
            >
              Browse Packages menu
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* List items block */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 space-y-6 shadow-xs divide-y divide-gray-100">
              {cartItems.map((item, idx) => (
                <div 
                  key={`${item.service._id}_${idx}`}
                  className={`pt-6 first:pt-0 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between`}
                >
                  
                  {/* Package Core Details */}
                  <div className="flex gap-4 items-center">
                    <img 
                      src={item.service.image} 
                      alt={item.service.name} 
                      className="w-14 sm:w-20 h-14 sm:h-20 object-cover rounded-xl border border-gray-100 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-left">
                      <span className="text-[9px] uppercase font-bold text-gold-600 tracking-wider bg-gold-50 px-2 py-0.5 rounded">
                        {item.service.category} Category
                      </span>
                      <h4 className="font-display font-medium text-base text-charcoal mt-1.5">
                        {item.service.name}
                      </h4>
                      
                      {item.customizationNotes ? (
                        <div className="mt-2 text-[10px] text-gray-500 bg-offwhite p-2.5 rounded-lg border border-gray-100 font-mono flex items-start gap-1 max-w-[280px] sm:max-w-[420px]">
                          <FileText className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" />
                          <span className="whitespace-pre-line leading-relaxed">{item.customizationNotes}</span>
                        </div>
                      ) : (
                        <span className="text-[10px] text-gray-400 font-normal mt-1 block">Standard Layout (No dynamic Addons)</span>
                      )}
                    </div>
                  </div>

                  {/* Pricing and Action Removal */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-0 border-gray-50">
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Estimated Quote</span>
                      <span className="font-display text-lg font-bold text-gold-600">
                        Rs. {item.service.price.toLocaleString()}
                      </span>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.service._id)}
                      className="p-2.5 rounded-xl border border-gray-100 text-gray-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50/50 transition-all cursor-pointer"
                      title="Remove from Cart"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* Price compute summary card block */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-xs space-y-6">
              
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-display text-xl text-charcoal font-medium">Grand Consolidated Sum</h3>
                  <p className="text-[10.5px] text-gray-400 font-light mt-0.5">Calculated based on standard commissions and custom additions.</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-bold leading-none">Quote Total</span>
                  <span className="font-display text-2xl sm:text-3xl font-bold text-gold-600 mt-1 block leading-none">
                    Rs. {totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Informative text checklist */}
              <div className="p-4 rounded-xl bg-orange-50/30 border border-gold-200/20 text-orange-800/80 text-xs leading-relaxed flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <p className="font-light">
                  <strong className="font-semibold text-charcoal">Pre-Reservation Policy:</strong> Submitting this selection commits zero immediate deposits. Siri Studio coordinates calendar lockouts inside 24 hours. A legal 30% retainer confirms your eventual reserved date.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentTab('services')}
                  className="px-6 py-4 rounded-xl border border-gray-200 hover:bg-gray-50 text-charcoal font-sans text-xs uppercase tracking-widest font-bold text-center cursor-pointer transition-colors"
                >
                  Add More Sessions
                </button>
                <button
                  onClick={handleProceedToCheckout}
                  className="flex-1 px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white font-sans text-xs uppercase tracking-widest font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  Proceed to Event Reservation Form
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
