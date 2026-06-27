/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useCart } from '../contexts/CartContext.js';
import { useAuth } from '../contexts/AuthContext.js';
import { ServicesService } from '../services/api.js';
import { ServicePackage } from '../types.js';
import { Check, Info, CalendarRange, ShoppingCart, HelpCircle, Loader2, Sparkles, Sliders, RotateCw } from 'lucide-react';

export const Services: React.FC = () => {
  const { addToCart, cartItems, setCurrentTab } = useCart();
  const { user } = useAuth();

  const { data: services = [], isLoading, isError, error, refetch } = useQuery<ServicePackage[]>({
    queryKey: ['services'],
    queryFn: () => ServicesService.list(),
  });

  // Package Customizer State
  const [customizingService, setCustomizingService] = useState<ServicePackage | null>(null);
  const [customAddonPrints, setCustomAddonPrints] = useState(false);
  const [customAddonDrone, setCustomAddonDrone] = useState(false);
  const [customAddonHours, setCustomAddonHours] = useState(0); // extra hours
  const [customNotes, setCustomNotes] = useState('');

  // Cart animation overlay confirmation
  const [successBadgeId, setSuccessBadgeId] = useState<string | null>(null);

  const openCustomizer = (service: ServicePackage) => {
    if (!user) {
      setCurrentTab('login');
      return;
    }
    setCustomizingService(service);
    setCustomAddonPrints(false);
    setCustomAddonDrone(false);
    setCustomAddonHours(0);
    setCustomNotes('');
  };

  const submitCustomizationToCart = () => {
    if (!customizingService) return;

    // Calculate dynamic additional pricing/custom aspects
    let compiledNotesList: string[] = [];
    let priceCalculatedAdjustment = 0;

    if (customAddonPrints) {
      compiledNotesList.push("+ Custom Metallic Prints Album Set (Rs. 250)");
      priceCalculatedAdjustment += 250;
    }
    if (customAddonDrone) {
      compiledNotesList.push("+ Cinematic Private Drone Assistance (Rs. 400)");
      priceCalculatedAdjustment += 400;
    }
    if (customAddonHours > 0) {
      compiledNotesList.push(`+ ${customAddonHours} Additional Event Hours (Rs. ${customAddonHours * 150})`);
      priceCalculatedAdjustment += customAddonHours * 150;
    }
    if (customNotes.trim()) {
      compiledNotesList.push(`Client Request: ${customNotes.trim()}`);
    }

    const modifiedService: ServicePackage = {
      ...customizingService,
      price: customizingService.price + priceCalculatedAdjustment,
    };

    addToCart(modifiedService, compiledNotesList.join('\n'));
    setSuccessBadgeId(customizingService._id);
    setCustomizingService(null);

    setTimeout(() => {
      setSuccessBadgeId(null);
    }, 2500);
  };

  const handleAddToCartDirect = (service: ServicePackage, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      setCurrentTab('login');
      return;
    }
    addToCart(service, "Standard configuration, no additional custom modifications.");
    setSuccessBadgeId(service._id);
    setTimeout(() => {
      setSuccessBadgeId(null);
    }, 2500);
  };

  return (
    <div id="services-view" className="py-16 md:py-24 bg-offwhite min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-2">Art Commission Details</span>
          <h1 className="font-display text-4xl md:text-5xl font-light text-charcoal tracking-tight">Luxury Photography Commissions</h1>
          <p className="text-sm text-gray-500 mt-2 font-light leading-relaxed max-w-xl mx-auto">
            Choose from our pre-packaged portfolios or customize hour scopes, prints, and multi-angle drone captures. Add items to your cart to lock down event coordinates.
          </p>
        </div>

        {/* Connection Failure Error Block */}
        {isError && (
          <div className="bg-white rounded-none border border-red-100 p-12 text-center max-w-md mx-auto my-12 shadow-sm">
            <span className="text-red-500 text-4xl block mb-3">⚠️</span>
            <h3 className="font-display text-base text-charcoal font-semibold">Failed to load luxury packages</h3>
            <p className="text-xs text-gray-500 mt-2 font-light leading-relaxed">
              {error instanceof Error ? error.message : 'An error occurred during network transfer. Please try again.'}
            </p>
            <button
              onClick={() => refetch()}
              className="mt-6 inline-flex items-center gap-2 cursor-pointer bg-gold-50 px-5 py-3 rounded-full border border-gold-200 text-gold-600 hover:bg-gold-100 font-sans text-xs uppercase font-bold tracking-widest transition-all"
            >
              <RotateCw className="w-3.5 h-3.5" />
              Retry Connection
            </button>
          </div>
        )}

        {/* Skeleton Box Loaders */}
        {isLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[1, 2].map((num) => (
              <div key={num} className="bg-white rounded-none border border-gray-100 shadow-xs overflow-hidden h-[450px] flex flex-col justify-between p-8 space-y-4 animate-pulse">
                <div className="h-44 bg-gray-100 w-full rounded-md"></div>
                <div className="h-6 bg-gray-100 w-2/3 rounded-md"></div>
                <div className="h-4 bg-gray-100 w-full rounded-md"></div>
                <div className="h-10 bg-gray-100 w-1/3 rounded-md"></div>
              </div>
            ))}
          </div>
        )}

        {/* Dynamic packages container */}
        {!isLoading && !isError && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {services.map((service) => {
              const insideCart = cartItems.some(i => i.service._id === service._id);
              const showingSucceedBadge = successBadgeId === service._id;

              return (
                <div 
                  key={service._id}
                  className="bg-white rounded-none border border-[#E5E7EB] hover:border-[#D4AF37] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                >
                  
                  {/* Card upper image and header */}
                  <div>
                    <div className="h-60 relative overflow-hidden bg-charcoal">
                      <img 
                        src={service.image} 
                        alt={service.name} 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6" />
                      
                      {/* Price pill */}
                      <div className="absolute top-6 right-6 bg-white border border-[#D4AF37] px-4 py-2 rounded-none shadow-xs text-center">
                        <span className="text-[10px] text-gray-400 font-sans uppercase font-bold block leading-none">Standard Rate</span>
                        <span className="font-serif text-xl font-semibold text-[#D4AF37] mt-1 block leading-none">
                          Rs. {service.price.toLocaleString()}
                        </span>
                      </div>
                      
                      {/* Tag Category */}
                      <span className="absolute bottom-6 left-6 px-3 py-1 rounded-none text-[10px] uppercase font-bold tracking-widest text-white bg-[#1F2937]/90 border border-[#D4AF37]">
                        {service.category} Category
                      </span>
                    </div>

                    {/* Features checklist layout */}
                    <div className="p-6 sm:p-8">
                      <h3 className="font-display font-medium text-2xl text-charcoal mb-3">{service.name}</h3>
                      <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <h5 className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-3">Standard Layout inclusions:</h5>
                      <ul className="space-y-3">
                        {service.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2.5 text-xs text-gray-600">
                            <Check className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                            <span className="font-light">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions footer wrapper */}
                  <div className="p-6 sm:p-8 border-t border-[#E5E7EB] bg-[#FAFAFA] flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => openCustomizer(service)}
                      className="flex-1 px-5 py-3.5 rounded-none border border-[#D4AF37] text-[#D4AF37] hover:bg-[#F5F1E8] bg-white font-sans text-xs uppercase font-bold tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all"
                    >
                      <Sliders className="w-4 h-4 text-[#D4AF37]" />
                      Addons & Customize
                    </button>
                    
                    <button
                      onClick={(e) => handleAddToCartDirect(service, e)}
                      disabled={showingSucceedBadge}
                      className={`flex-1 px-5 py-3.5 rounded-none font-sans text-xs uppercase font-bold tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all ${
                        showingSucceedBadge
                          ? 'bg-emerald-600 text-white animate-pulse'
                          : insideCart
                          ? 'bg-[#1F2937] hover:bg-[#D4AF37] text-white'
                          : 'bg-[#D4AF37] hover:bg-[#1F2937] text-white'
                      }`}
                    >
                      {showingSucceedBadge ? (
                        <>✓ Package in Cart</>
                      ) : insideCart ? (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          Add Duplicate
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          Reserve Standard
                        </>
                      )}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* SERVICE FEATURE SPECIFICATION COMPARATIVE MATRIX (Apple style) */}
        {!isLoading && (
          <div className="mt-24">
            <div className="text-center mb-10 max-w-xl mx-auto">
              <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-1">Specifications Check</span>
              <h3 className="font-display text-2xl text-charcoal font-light">Package Comparison Matrix</h3>
            </div>
            
            <div className="bg-white rounded-none border border-[#E5E7EB] shadow-xs overflow-hidden overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-[#F5F1E8] border-b border-[#E5E7EB]">
                    <th className="p-6 text-xs uppercase font-bold text-gray-500 tracking-wider">Features Suite</th>
                    <th className="p-6 text-xs uppercase font-bold text-gray-700 tracking-wider">Heritage Royal</th>
                    <th className="p-6 text-xs uppercase font-bold text-gray-700 tracking-wider">Cinematic Sunset</th>
                    <th className="p-6 text-xs uppercase font-bold text-gray-700 tracking-wider">Luxe Birthday</th>
                    <th className="p-6 text-xs uppercase font-bold text-gray-700 tracking-wider">Executive Summit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs text-gray-600">
                  <tr>
                    <td className="p-6 font-semibold text-charcoal">Typical Coverage Time</td>
                    <td className="p-6">12 Hours (Full Day)</td>
                    <td className="p-6">4 Hours</td>
                    <td className="p-6">3 Hours</td>
                    <td className="p-6">8 Hours</td>
                  </tr>
                  <tr>
                    <td className="p-6 font-semibold text-charcoal">Assigned Crew Size</td>
                    <td className="p-6">2 Lead Photographers</td>
                    <td className="p-6">1 Lead Artist</td>
                    <td className="p-6">1 Candid Lead</td>
                    <td className="p-6">1 Chief director</td>
                  </tr>
                  <tr>
                    <td className="p-6 font-semibold text-charcoal">Raw & Edited Count</td>
                    <td className="p-6">400+ Exquisite Digital Assets</td>
                    <td className="p-6">120+ Digital Assets</td>
                    <td className="p-6">80+ Colors Assets</td>
                    <td className="p-6">250+ Professional Assets</td>
                  </tr>
                  <tr>
                    <td className="p-6 font-semibold text-charcoal">Physical Leather Album</td>
                    <td className="p-6"><Check className="w-4 h-4 text-gold-500" /></td>
                    <td className="p-6">1 Printed Canvas Frame</td>
                    <td className="p-6">Optional Addon</td>
                    <td className="p-6">Optional Addon</td>
                  </tr>
                  <tr>
                    <td className="p-6 font-semibold text-charcoal">Licensed Drone Flights</td>
                    <td className="p-6"><Check className="w-4 h-4 text-gold-500" /></td>
                    <td className="p-6">—</td>
                    <td className="p-6">—</td>
                    <td className="p-6">Optional</td>
                  </tr>
                  <tr>
                    <td className="p-6 font-semibold text-charcoal">Select Social Sneaks</td>
                    <td className="p-6">Same-day (first 10)</td>
                    <td className="p-6">Next-day previews</td>
                    <td className="p-6">Within 3 Days</td>
                    <td className="p-6">Next-day (Express PR check)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* PACKAGE CUSTOMIZATION ADDONS MODIFY WINDOW DRAWER */}
      {customizingService && (
        <div className="fixed inset-0 z-50 bg-[#1F2937]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-none w-full max-w-lg shadow-2xl border border-[#E5E7EB] overflow-hidden transform animate-scale-up">
            
            {/* Header */}
            <div className="px-6 py-5 bg-[#F5F1E8] border-b border-[#E5E7EB] flex justify-between items-center text-left">
              <div>
                <span className="text-[9px] font-sans font-semibold uppercase tracking-widest text-[#D4AF37] bg-white border border-[#E5E7EB] px-2.5 py-0.5 rounded-none">
                  Interactive Calibrate Drawer
                </span>
                <h3 className="font-serif text-xl font-medium text-charcoal mt-2">Configure {customizingService.name}</h3>
              </div>
              <button 
                onClick={() => setCustomizingService(null)}
                className="p-1 text-2xl text-gray-400 hover:text-[#1F2937] cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Custom checkboxes body */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              
              <div className="bg-[#FAFAFA] border border-[#E5E7EB] p-4 rounded-none text-center">
                <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Standard Flat base price</span>
                <span className="font-serif text-2xl font-semibold text-[#D4AF37]">Rs. {customizingService.price.toLocaleString()}</span>
              </div>

              <div className="space-y-4">
                <h4 className="font-sans text-xs uppercase font-bold text-gray-400 tracking-wider">Premium Custom Additions:</h4>
                
                {/* Addon Pack 1 */}
                <label className="flex items-center justify-between p-4 rounded-none border border-[#E5E7EB] hover:border-[#D4AF37] bg-[#FAFAFA] cursor-pointer select-none transition-colors">
                  <div className="flex gap-3 items-center">
                    <input 
                     type="checkbox" 
                      checked={customAddonPrints}
                      onChange={(e) => setCustomAddonPrints(e.target.checked)}
                      className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
                    />
                    <div className="text-left">
                      <span className="font-sans text-xs font-bold text-charcoal block">Premium Physical Canvas Album</span>
                      <span className="text-[10px] text-gray-400 font-light block">Leather-bound layflat prints collection (10x12 size)</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#D4AF37] shrink-0">+Rs. 250</span>
                </label>

                {/* Addon Pack 2 */}
                <label className="flex items-center justify-between p-4 rounded-none border border-[#E5E7EB] hover:border-[#D4AF37] bg-[#FAFAFA] cursor-pointer select-none transition-colors">
                  <div className="flex gap-3 items-center">
                    <input 
                      type="checkbox" 
                      checked={customAddonDrone}
                      onChange={(e) => setCustomAddonDrone(e.target.checked)}
                      className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
                    />
                    <div className="text-left">
                      <span className="font-sans text-xs font-bold text-charcoal block">Licensed Drone Aerial Support</span>
                      <span className="text-[10px] text-gray-400 font-light block">Dynamic 4K drone videography and panoramic photos</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#D4AF37] shrink-0">+Rs. 400</span>
                </label>

                {/* Addon Slider Hours */}
                <div className="p-4 rounded-none border border-[#E5E7EB] bg-[#FAFAFA]">
                  <div className="flex justify-between items-center mb-2">
                    <dt className="text-xs font-sans font-bold text-charcoal">Extend Coverage Duration</dt>
                    <span className="text-xs font-mono font-bold text-[#D4AF37] shrink-0">
                      {customAddonHours} Hours (+Rs. {customAddonHours * 150})
                    </span>
                  </div>
                  <input 
                    type="range"
                    min={0}
                    max={6}
                    step={1}
                    value={customAddonHours}
                    onChange={(e) => setCustomAddonHours(Number(e.target.value))}
                    className="w-full accent-[#D4AF37] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-1">
                    <span>Base hours</span>
                    <span>+3h (+Rs. 450)</span>
                    <span>+6h (+Rs. 900)</span>
                  </div>
                </div>

                {/* Textbox for special requests */}
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Special Styling Instructions</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Include extra black and white portraits of maternal grandparents, or coordinate pastel wardrobe themes."
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    className="w-full bg-[#FAFAFA] px-4 py-3 border border-[#E5E7EB] rounded-none text-xs text-charcoal focus:outline-none focus:border-[#D4AF37] focus:bg-white resize-none"
                  />
                </div>

              </div>

              {/* Live pricing breakdown */}
              <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-left">
                <div>
                  <span className="text-[10px] font-sans text-gray-400 block font-semibold">TENTATIVE ESTIMATED COMMISSION RATE</span>
                  <span className="font-serif text-2xl font-bold text-charcoal">
                    Rs. {(customizingService.price + (customAddonPrints ? 250 : 0) + (customAddonDrone ? 400 : 0) + (customAddonHours * 150)).toLocaleString()}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setCustomizingService(null)}
                    className="px-4 py-2.5 rounded-none border border-gray-200 text-gray-500 text-xs hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitCustomizationToCart}
                    className="px-5 py-2.5 bg-[#D4AF37] hover:bg-[#1F2937] text-white rounded-none text-xs font-bold shrink-0 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    Lock & Reserve
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
