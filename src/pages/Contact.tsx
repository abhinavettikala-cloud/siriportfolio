/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, Instagram, MessageSquare, Loader2, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding');
  const [message, setMessage] = useState('');

  // Status
  const [loading, setLoading] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setErrorText('Please supply your name, email address, and messaging details.');
      return;
    }

    setLoading(true);
    setErrorText('');

    // Simulate sending client message
    try {
      await new Promise(resolve => setTimeout(resolve, 1200));
      setSentSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setErrorText('Communications channel experienced lag. Please submit again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="contact-view" className="py-16 md:py-24 bg-offwhite min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Area */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-1">Formal Channels</span>
          <h1 className="font-display text-4xl md:text-5xl font-light text-charcoal tracking-tight">Connect With Us</h1>
          <p className="text-sm text-gray-500 mt-2 font-light leading-relaxed max-w-sm mx-auto">
            Ready to secure your reservations or inquire about destination schedules? Get in touch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* LEFT COLUMN: Contacts info and custom Vector map */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="text-left space-y-6">
              <h3 className="font-display text-2xl text-charcoal font-light leading-tight">Studio Coordinates</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Our main office and editing atelier sits within the historic courtyard of the Heritage Boulevard. Consultations are arranged strictly via pre-secured timeslots.
              </p>
            </div>

            <div className="space-y-4">
              
              <div className="flex gap-4 items-center bg-white p-4.5 rounded-xl border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600 shrink-0">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-gray-400 font-mono tracking-wider block">PHYSICAL BOULEVARD</span>
                  <span className="text-xs font-semibold text-charcoal block mt-0.5">14/B Heritage Boulevard, Udaipur 313001, IN</span>
                </div>
              </div>

              <div className="flex gap-4 items-center bg-white p-4.5 rounded-xl border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600 shrink-0">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-gray-400 font-mono tracking-wider block">INQUIRIES MAIL</span>
                  <a href="mailto:mailtoettikala1978@gmail.com" className="text-xs font-semibold text-charcoal hover:text-gold-600 select-all block mt-0.5">
                    mailtoettikala1978@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-center bg-white p-4.5 rounded-xl border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600 shrink-0">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-gray-400 font-mono tracking-wider block">STUDIO CALL PATH</span>
                  <span className="text-xs font-semibold text-charcoal block mt-0.5">+91 (294) 843-2210</span>
                </div>
              </div>

            </div>

            {/* DESIGNER VECTOR MAP ILLUSTRATION FOR RELIABILITY */}
            <div className="mt-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Heritage Court Locator</span>
                <span className="font-mono text-[9px] text-gold-600 font-bold">27.58° N, 73.72° E</span>
              </div>
              
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs relative overflow-hidden aspect-16/10 flex flex-col justify-between">
                
                {/* SVG Map Lines */}
                <svg className="absolute inset-0 w-full h-full text-gray-100/75 stroke-current" viewBox="0 0 400 250" fill="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="50" x2="400" y2="50" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="0" y1="150" x2="400" y2="150" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="100" y1="0" x2="100" y2="250" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="300" y1="0" x2="300" y2="250" strokeWidth="1" strokeDasharray="3 3" />
                  
                  {/* Styled roads/streets in light gold */}
                  <path d="M 0,100 Q 150,110 200,50 T 400,30" stroke="#f5eed8" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 200,0 L 200,250" stroke="#f5eed8" strokeWidth="8" strokeLinecap="round" />
                  <path d="M 50,250 L 350,0" stroke="#f5eed8" strokeWidth="6" strokeLinecap="round" />
                  
                  {/* Surrounding Landmark text */}
                  <text x="30" y="40" fill="#9ca3af" fontSize="8" fontFamily="sans-serif">Lake Palace Courtyard</text>
                  <text x="270" y="210" fill="#9ca3af" fontSize="8" fontFamily="sans-serif">City Palace Gardens</text>
                  <text x="220" y="80" fill="#cd9f46" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Heritage Boulevard</text>
                </svg>

                {/* Pulsing Studio Ring Indicator */}
                <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10 select-none">
                  <div className="relative">
                    <span className="absolute animate-ping inline-flex h-7 w-7 rounded-full bg-gold-400 opacity-60" />
                    <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-gold-500 border-2 border-white shadow-md" />
                  </div>
                  <div className="mt-1.5 bg-charcoal text-white text-[8px] uppercase tracking-widest px-2 py-0.5 rounded shadow-lg font-bold border border-white/20 whitespace-nowrap">
                    Siri Atelier
                  </div>
                </div>

                <div className="z-10 text-left">
                  <span className="text-[9px] text-gray-400 block font-light">COMPLIMENTARY ACCESS</span>
                  <span className="text-[10px] font-semibold text-charcoal block">Valet secure parking is pre-arranged on boulevard entry points.</span>
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Contact email message form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-100 p-6 sm:p-10 shadow-xs">
            
            <div className="text-left mb-8">
              <span className="text-gold-500 font-sans text-[10px] uppercase tracking-[0.2em] font-bold block mb-1">Direct inquiries</span>
              <h3 className="font-display text-2xl text-charcoal font-light leading-snug">Let's Craft an Inquiry</h3>
              <p className="text-xs text-gray-400 mt-1.5 font-light">Submit your details and a lead director will connect with you via schedule arrangements.</p>
            </div>

            {sentSuccess ? (
              <div className="py-16 text-center space-y-4 animate-scale-up">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-display font-medium text-xl text-charcoal">Letter Dispatched Securely</h4>
                <p className="text-xs text-gray-500 max-w-sm mx-auto font-light leading-relaxed">
                  We have saved your styling notes and registered your target calendar. Check your inbox within 12 hours for followups.
                </p>
                <button
                  type="button"
                  onClick={() => setSentSuccess(false)}
                  className="mt-6 text-xs uppercase cursor-pointer tracking-widest font-bold px-5 py-2.5 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 transition-colors"
                >
                  Write Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-5 text-left">
                
                {errorText && (
                  <div className="p-3.5 rounded-lg bg-red-50 text-red-600 text-xs text-left">
                    ⚠️ {errorText}
                  </div>
                )}

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Amanda Sterling"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-offwhite px-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="amanda@prestige.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-offwhite px-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      placeholder="+91 91112 34567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-offwhite px-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Milestone Category interest</label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full bg-offwhite px-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white transition-all"
                  >
                    <option value="Wedding">Wedding Celebration</option>
                    <option value="Pre-Wedding">Scenic Pre-Wedding Session</option>
                    <option value="Birthday">Anniversary / Custom Birthdays</option>
                    <option value="Corporate">Corporate Summits / Galas</option>
                    <option value="Other">Landscape Commission Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5">Your Styling details</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="We'd love to know more. Detail your dates, venue styling parameters, or color preferences..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-offwhite px-4 py-3 border border-gray-100 rounded-xl text-xs text-charcoal focus:outline-none focus:border-gold-300 focus:bg-white resize-none transition-all"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white font-sans text-xs uppercase tracking-widest font-bold rounded-xl shadow-md cursor-pointer transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Transmitting Letter...
                      </>
                    ) : (
                      <>
                        Send Fine-Art Letter
                        <ArrowRight className="w-4 h-4 text-white" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
