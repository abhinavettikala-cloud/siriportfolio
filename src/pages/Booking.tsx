/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useCart } from '../contexts/CartContext.js';
import { BookingsService } from '../services/api.js';
import { BookingPayload } from '../types.js';
import { Calendar, User, ShoppingBag, Check, ClipboardList, Loader2, Sparkles, Phone, Mail, FileCheck } from 'lucide-react';

export const Booking: React.FC = () => {
  const { cartItems, totalPrice, clearCart, setCurrentTab } = useCart();

  // Multi-step core index state (1, 2, 3)
  const [step, setStep] = useState(1);

  // Form Field States
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventType, setEventType] = useState('Wedding');
  const [requirements, setRequirements] = useState('');

  // Submission Status
  const [submittedBooking, setSubmittedBooking] = useState<any>(null);
  const [errorText, setErrorText] = useState('');

  // Autofill eventType if cart has items
  useEffect(() => {
    if (cartItems.length > 0) {
      setEventType(cartItems[0].service.category);
    }
  }, [cartItems]);

  const validateStep1 = () => {
    if (!eventDate) {
      setErrorText('Please select an event calendar date.');
      return false;
    }
    setErrorText('');
    return true;
  };

  const validateStep2 = () => {
    const cleanEmail = email.trim();
    if (!customerName.trim()) {
      setErrorText('Please supply your professional client name.');
      return false;
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorText('Please specify a valid transactional contact email.');
      return false;
    }
    if (!phone.trim() || phone.length < 8) {
      setErrorText('Please supply a reachable telephone path (minimum 8 digits).');
      return false;
    }
    setErrorText('');
    return true;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateStep1()) setStep(2);
    } else if (step === 2) {
      if (validateStep2()) setStep(3);
    }
  };

  const handlePrevStep = () => {
    setErrorText('');
    setStep(prev => Math.max(prev - 1, 1));
  };

  // Submit booking mutation using React Query
  const submitBookingMutation = useMutation({
    mutationFn: (payload: BookingPayload) => BookingsService.create(payload),
    onSuccess: (data) => {
      setSubmittedBooking(data);
      clearCart(); // Clear cart state on successful creation
    },
    onError: (err: any) => {
      console.error("❌ Submission process triggered exception:", err);
      setErrorText(err.response?.data?.message || 'Transaction could not finish. Try locking cache parameters manually.');
    }
  });

  const isSubmitting = submitBookingMutation.isPending;

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (cartItems.length === 0) {
      setErrorText('Your cart is empty. Please select a service package first.');
      return;
    }

    setErrorText('');

    // Format selected services array for Backend payload compliance
    const selectedServicesFormatted = cartItems.map(item => ({
      packageId: item.service._id,
      packageName: item.service.name,
      price: item.service.price,
      notes: item.customizationNotes || ''
    }));

    const payload: BookingPayload = {
      customerName: customerName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      eventDate,
      eventType,
      selectedServices: selectedServicesFormatted,
      totalAmount: totalPrice,
      requirements: requirements.trim()
    };

    submitBookingMutation.mutate(payload);
  };

  // SUCCESS LAYOUT PAGE
  if (submittedBooking) {
    return (
      <div id="booking-success" className="py-20 md:py-28 bg-offwhite min-h-[90vh] flex items-center justify-center animate-fade-in-up">
        <div className="max-w-xl w-full mx-auto px-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden">
            
            {/* Top decorative badge */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-700" />

            <div className="w-14 h-14 bg-gold-50 border border-gold-200 rounded-full flex items-center justify-center mx-auto text-gold-600 mb-6">
              <FileCheck className="w-6 h-6 animate-pulse text-gold-500" />
            </div>

            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold-600 block mb-1">
              Pre-Reservation Logged
            </span>
            <h1 className="font-display text-2xl sm:text-3xl text-charcoal font-medium leading-tight mb-4">
              Milestone Calendar Scheduled!
            </h1>
            
            <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed mb-8">
              Congratulations <strong className="font-semibold text-charcoal">{customerName}</strong>, your reservation reference <span className="font-mono text-xs text-gold-600 bg-gold-50 px-2 py-0.5 rounded border border-gold-200">{submittedBooking._id}</span> is securely on queue. We have dispatched two confirmation invoices.
            </p>

            {/* Recapitulation Block */}
            <div className="bg-offwhite border border-gray-100 rounded-xl p-5 mb-8 text-left space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="text-gray-400 font-light">Client name:</span>
                <span className="font-semibold text-charcoal">{customerName}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400 font-light">Contact Email:</span>
                <span className="font-semibold text-charcoal">{email}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400 font-light">Event date:</span>
                <span className="font-semibold text-gold-600 font-mono text-[11px] bg-gold-100/30 px-2 py-0.5 rounded">{eventDate}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400 font-light">Target category:</span>
                <span className="font-semibold text-charcoal">{eventType}</span>
              </div>
              <div className="pt-2 border-t border-gray-200 flex justify-between text-xs">
                <span className="text-gray-500 font-semibold">Consolidated Quote total:</span>
                <span className="font-bold text-gold-600 font-display text-base">Rs. {totalPrice.toLocaleString()}</span>
              </div>
            </div>

            {/* Instruction next step panel */}
            <div className="p-4 rounded-xl border border-dashed border-gold-200/50 bg-gold-50/20 text-center mb-10">
              <span className="font-sans text-[11px] font-bold text-gold-600 uppercase block mb-1">What Happens Next?</span>
              <p className="text-[11px] text-gray-400 font-light leading-relaxed">
                Check <span className="font-semibold text-charcoal">{email}</span> for your physical receipt packet. An art director will call you shortly to locked-in parameters.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setCurrentTab('home')}
                className="flex-1 px-5 py-3 rounded-lg border border-gray-200 text-charcoal hover:bg-gray-50 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Go back Home
              </button>
              <button
                onClick={() => { setSubmittedBooking(null); setStep(1); setCustomerName(''); setEmail(''); setPhone(''); setEventDate(''); setRequirements(''); }}
                className="flex-1 px-5 py-3 bg-gold-500 hover:bg-gold-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Make Another Booking
              </button>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // WIZARD REGULAR STEPS
  return (
    <div id="booking-wizard-view" className="py-16 md:py-24 bg-offwhite min-h-[90vh]">
      <div className="max-w-2xl mx-auto px-4">
        
        {/* Step Indicator top bubble progress */}
        <div className="flex justify-between items-center mb-10 max-w-sm mx-auto">
          <div className="flex flex-col items-center">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold border transition-all ${
              step >= 1 ? 'bg-gold-500 border-gold-500 text-white shadow-md' : 'bg-white border-gray-100 text-gray-400'
            }`}>1</span>
            <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400 mt-2">Duration</span>
          </div>
          <div className={`flex-1 h-0.5 mx-3 transition-colors ${step >= 2 ? 'bg-gold-500' : 'bg-gray-200'}`} />
          
          <div className="flex flex-col items-center">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold border transition-all ${
              step >= 2 ? 'bg-gold-500 border-gold-500 text-white shadow-md' : 'bg-white border-gray-100 text-gray-400'
            }`}>2</span>
            <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400 mt-2">Personal info</span>
          </div>
          <div className={`flex-1 h-0.5 mx-3 transition-colors ${step >= 3 ? 'bg-gold-500' : 'bg-gray-200'}`} />
          
          <div className="flex flex-col items-center">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold border transition-all ${
              step >= 3 ? 'bg-gold-500 border-gold-500 text-white shadow-md' : 'bg-white border-gray-100 text-gray-400'
            }`}>3</span>
            <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400 mt-2">Confirm</span>
          </div>
        </div>

        {/* Wizard Panel */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-10 shadow-xs relative">
          
          {errorText && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-xs mb-6 text-left">
              ⚠️ {errorText}
            </div>
          )}

          {cartItems.length === 0 && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-100 text-amber-800 text-xs mb-6 text-left flex items-start gap-2.5">
              <span className="text-base leading-none shrink-0">💡</span>
              <p className="font-light">
                No photography packages have been added to your session cache yet. You may complete this reservation form, but we highly recommend <button onClick={() => setCurrentTab('services')} className="font-bold underline text-gold-600">browsing available package commissions first</button> to secure an accurate price quote.
              </p>
            </div>
          )}

          {/* STEP 1: Date & Occasion */}
          {step === 1 && (
            <div className="space-y-6 text-left animate-fade-in-up">
              <div>
                <h3 className="font-display text-xl text-charcoal font-medium">Select Calendar Space</h3>
                <p className="text-[11px] text-gray-400 font-light">Determine your photography timeline and celebration occasion.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Select Event Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500" />
                    <input
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]} // prevent booking past dates
                      className="w-full bg-offwhite pl-11 pr-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Aesthetic Occasion Class</label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full bg-offwhite px-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white"
                  >
                    <option value="Wedding">Wedding Celebration</option>
                    <option value="Pre-Wedding">Pre-Wedding Shoot</option>
                    <option value="Birthday">Anniversary / Birthday Event</option>
                    <option value="Corporate">Corporate Summit / Gala</option>
                    <option value="Editorial">Other Specialized Fine Art Niche</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white font-sans text-xs uppercase tracking-widest font-bold rounded-lg shadow-md cursor-pointer transition-colors"
                >
                  Proceed to personal contact
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Client Profile information */}
          {step === 2 && (
            <div className="space-y-6 text-left animate-fade-in-up">
              <div>
                <h3 className="font-display text-xl text-charcoal font-medium">Coordinate Client Information</h3>
                <p className="text-[11px] text-gray-400 font-light">Supply reachable communication targets so we can dispatch physical print proofs.</p>
              </div>

              <div className="space-y-4">
                
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Full Professional Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Elena Rostova"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-offwhite pl-11 pr-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Contact Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500" />
                      <input
                        type="email"
                        required
                        placeholder="elena@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-offwhite pl-11 pr-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Cellular Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-offwhite pl-11 pr-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Describe event logistics or styling parameters</label>
                  <textarea
                    rows={2}
                    placeholder="Provide dress code details, specific venue constraints, or key focal targets you want covered..."
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    className="w-full bg-offwhite px-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white resize-none"
                  />
                </div>

              </div>

              <div className="pt-4 border-t border-gray-50 flex justify-between">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-5 py-3 rounded-lg border border-gray-200 text-gray-500 text-xs font-bold uppercase hover:bg-gray-50 cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white font-sans text-xs uppercase tracking-widest font-bold rounded-lg shadow-md cursor-pointer"
                >
                  Review Order details
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Complete Review & Submit */}
          {step === 3 && (
            <form onSubmit={handleSubmitBooking} className="space-y-6 text-left animate-fade-in-up">
              <div>
                <h3 className="font-display text-xl text-charcoal font-medium">Verify Pre-Reservation Proposal</h3>
                <p className="text-[11px] text-gray-400 font-light">Audit your date coordinates, contacts and estimates before dispatching.</p>
              </div>

              <div className="border border-gray-100 rounded-xl p-5 bg-offwhite space-y-4">
                <div className="grid grid-cols-2 gap-4 divide-x divide-gray-150">
                  <div className="text-left">
                    <span className="text-[9px] uppercase font-bold text-gray-400 block tracking-wider">Scheduled Date</span>
                    <span className="text-xs font-semibold text-gold-600 block mt-1 font-mono">{eventDate}</span>
                  </div>
                  <div className="text-left pl-4">
                    <span className="text-[9px] uppercase font-bold text-gray-400 block tracking-wider">Occasion Class</span>
                    <span className="text-xs font-semibold text-charcoal block mt-1">{eventType}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider block">Assigned Customer Contact</span>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 mt-1.5 text-xs text-gray-600">
                    <span>👤 {customerName}</span>
                    <span>✉️ {email}</span>
                    <span>📞 {phone}</span>
                  </div>
                </div>

                {requirements && (
                  <div className="pt-3 border-t border-gray-100">
                    <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider block">Special requests notes</span>
                    <p className="text-xs text-gray-500 leading-relaxed italic mt-1 bg-white p-3 rounded border border-gray-100">
                      "{requirements}"
                    </p>
                  </div>
                )}
              </div>

              {/* Shopping cart summary breakdown */}
              <div>
                <h5 className="font-sans text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2">Reserved Services:</h5>
                
                {cartItems.length > 0 ? (
                  <div className="space-y-2 max-h-[140px] overflow-y-auto pr-2">
                    {cartItems.map((item, keyIdx) => (
                      <div key={keyIdx} className="flex justify-between items-center text-xs p-3 bg-gray-50 border border-gray-100 rounded-lg">
                        <div className="text-left">
                          <span className="font-semibold text-charcoal block">{item.service.name}</span>
                          <span className="text-[9px] text-gray-400 block">Category: {item.service.category}</span>
                        </div>
                        <span className="font-bold text-gold-600 font-mono">Rs. {item.service.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-100">
                    No service package has been reserved. You must go back or select a template to submit!
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center bg-gold-50/30 p-4 rounded-xl border border-gold-200/10">
                  <span className="text-xs font-bold text-charcoal">Sum Estimated Commission:</span>
                  <span className="font-display text-xl font-bold text-gold-600">Rs. {totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50 flex justify-between">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-5 py-3 rounded-lg border border-gray-200 text-gray-500 text-xs font-bold uppercase hover:bg-gray-50 cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || cartItems.length === 0}
                  className="px-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-white font-sans text-xs uppercase tracking-widest font-bold rounded-lg shadow-md cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Securing database lock...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      Submit Pre-Reservation Now
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
