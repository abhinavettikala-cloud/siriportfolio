/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';
import { Award, Camera, ShieldCheck, Waves, Target, BookOpen, Quote } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div id="about-studio-view" className="py-16 md:py-24 bg-offwhite min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-1">Behind the Lens</span>
          <h1 className="font-display text-4xl md:text-5xl font-light text-charcoal tracking-tight">Our Story & Craft</h1>
          <p className="text-sm text-gray-500 mt-2 font-light leading-relaxed max-w-sm mx-auto">
            Refining the subtle art of light control, legacy physical albums and luxury memories orchestration.
          </p>
        </div>

        {/* 1. STUDIO HISTORY BLOCK */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6 text-left">
            <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-[#D4AF37] border border-[#D4AF37] bg-white px-3 py-1.5 rounded-none">Established in 2011</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-light leading-tight">
              A Decade of Fine Art Photography
            </h2>
            <div className="w-12 h-[2px] bg-gold-500" />
            <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
              Siri Photography conceptualized as a small bespoke portrait space in Venice. Guided by a desire to challenge the hyper-exposed, saturated, artificial trends of digital consumer cameras, our founder Siri set out to restore painterly dynamics, soft contrast, and architectural discipline.
            </p>
            <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
              Over the standard timeline, our studio grew into a multi-disciplinary legacy service managing palace weddings, private summits, editorial columns, and physical galleries. We treat each photobook as a curated book.
            </p>

            <div className="p-5.5 rounded-none border border-[#E5E7EB] bg-white flex gap-4 items-start shadow-xs">
              <Quote className="w-8 h-8 text-gold-300 shrink-0 mt-1" />
              <p className="font-serif text-sm text-gray-600 italic leading-relaxed">
                "Photography is not about matching focus points of dynamic eyes. It is about waiting for the absolute microsecond where structural composition, soft golden shadow and biological truth intersect." — Siri
              </p>
            </div>
          </div>

          <div className="relative aspect-4/3 rounded-none overflow-hidden border border-[#E5E7EB] shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80" 
              alt="Art direction and focus adjustments at high-end sunset wedding" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* 2. THE TEAM BIOGRAPHIES */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-1">Our Artists Team</span>
            <h3 className="font-display text-2xl sm:text-3xl text-charcoal font-light">The Creative Directors</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Biography 1 */}
            <div className="bg-white rounded-none border border-[#E5E7EB] p-6 sm:p-8 text-center hover:border-[#D4AF37] transition-all">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" 
                alt="Siri portrait founder" 
                className="w-24 h-24 rounded-none object-cover object-center border-2 border-[#D4AF37] mx-auto mb-6 shadow-sm"
                referrerPolicy="no-referrer"
              />
              <span className="text-[9px] uppercase tracking-widest font-bold text-gold-600">Founder & Managing Artist</span>
              <h4 className="font-serif font-semibold text-lg text-charcoal mt-1">Siri</h4>
              <p className="text-xs text-gray-500 font-light mt-2 max-w-xs mx-auto leading-relaxed">
                Alumna of the Paris Fine Arts Academy. Leverages 15+ years of experience art directing high-end editorials and palace heritage wedding commissions worldwide.
              </p>
            </div>

            {/* Biography 2 */}
            <div className="bg-white rounded-none border border-[#E5E7EB] p-6 sm:p-8 text-center hover:border-[#D4AF37] transition-all">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" 
                alt="Rohan associate director" 
                className="w-24 h-24 rounded-none object-cover object-center border-2 border-[#D4AF37] mx-auto mb-6 shadow-sm"
                referrerPolicy="no-referrer"
              />
              <span className="text-[9px] uppercase tracking-widest font-bold text-gold-600">Associate Technical Director</span>
              <h4 className="font-serif font-semibold text-lg text-charcoal mt-1">Rohan Malhotra</h4>
              <p className="text-xs text-gray-500 font-light mt-2 max-w-xs mx-auto leading-relaxed">
                Pre-eminent specialized event photographer and certified landscape commercial drone pilot. Refines custom color grading presets for metallic physical outputs.
              </p>
            </div>

          </div>
        </div>

        {/* 3. MILESTONE AWARDS */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-1">Affiliations & Accolades</span>
            <h3 className="font-display text-2xl sm:text-3xl text-charcoal font-light">Studio Merits</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            
            <div className="bg-white border border-[#E5E7EB] p-6.5 rounded-none hover:border-[#D4AF37] transition-all text-center">
              <Award className="w-8 h-8 text-[#D4AF37] mx-auto mb-4" />
              <span className="text-[10px] font-mono text-gray-400">ANNUAL PHOTO SUMMIT</span>
              <h5 className="font-serif font-semibold text-charcoal text-base mt-1.5">Best Bridal Portrait 2024</h5>
              <p className="text-xs text-gray-500 font-light mt-1.5">Recognized for unparalleled composition at our Lake Como collection.</p>
            </div>

            <div className="bg-white border border-[#E5E7EB] p-6.5 rounded-none hover:border-[#D4AF37] transition-all text-center">
              <ShieldCheck className="w-8 h-8 text-[#D4AF37] mx-auto mb-4" />
              <span className="text-[10px] font-mono text-gray-400">FINE ARTS GUILD</span>
              <h5 className="font-serif font-semibold text-charcoal text-base mt-1.5">National Heritage Award 2025</h5>
              <p className="text-xs text-gray-500 font-light mt-1.5">Granted for exceptional architectural integration in royal palace coverages.</p>
            </div>

            <div className="bg-white border border-[#E5E7EB] p-6.5 rounded-none hover:border-[#D4AF37] transition-all text-center">
              <Waves className="w-8 h-8 text-[#D4AF37] mx-auto mb-4" />
              <span className="text-[10px] font-mono text-gray-400">PRESTIGE LUXURY ORG</span>
              <h5 className="font-serif font-semibold text-charcoal text-base mt-1.5">Vogue Wedding Wire Gold 2026</h5>
              <p className="text-xs text-gray-500 font-light mt-1.5">Secured maximum client satisfaction rankings in upscale photography categories.</p>
            </div>

          </div>
        </div>

        {/* 4. PROFESSIONAL CAMERA HARDWARE SHOWCASE */}
        <div>
          <div className="text-center mb-10">
            <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-1">Our Studio Instruments</span>
            <h3 className="font-display text-2xl sm:text-3xl text-charcoal font-light">Legacy Equipment Suite</h3>
            <p className="text-xs text-gray-400 font-light max-w-sm mx-auto mt-1.5">The elite glass and sensory grids powering Siri fine art deliverables.</p>
          </div>

          <div className="bg-white rounded-none border border-[#E5E7EB] p-6 sm:p-8 max-w-4xl mx-auto shadow-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
              
              <div className="pt-4 sm:pt-0 sm:px-4 text-center">
                <span className="w-8 h-8 rounded-none bg-[#F5F1E8] flex items-center justify-center text-[#D4AF37] mx-auto mb-3 font-sans font-bold text-xs">1</span>
                <span className="font-serif text-charcoal font-semibold block text-sm">Hasselblad H6D</span>
                <p className="text-[10.5px] text-gray-400 font-mono mt-1 leading-relaxed">100-Megapixel Medium Format Camera system for absolute print precision.</p>
              </div>

              <div className="pt-6 sm:pt-0 sm:px-4 text-center">
                <span className="w-8 h-8 rounded-none bg-[#F5F1E8] flex items-center justify-center text-[#D4AF37] mx-auto mb-3 font-sans font-bold text-xs">2</span>
                <span className="font-serif text-charcoal font-semibold block text-sm">Leica SL2-S</span>
                <p className="text-[10.5px] text-gray-400 font-mono mt-1 leading-relaxed">Premium full-frame high dynamic sensor with Summilux F1.4 prime lens kits.</p>
              </div>

              <div className="pt-6 sm:pt-0 sm:px-4 text-center">
                <span className="w-8 h-8 rounded-none bg-[#F5F1E8] flex items-center justify-center text-[#D4AF37] mx-auto mb-3 font-sans font-bold text-xs">3</span>
                <span className="font-serif text-charcoal font-semibold block text-sm">DJI Inspire 3</span>
                <p className="text-[10.5px] text-gray-400 font-mono mt-1 leading-relaxed">Zenmuse X9-8K full-frame camera aerial cinema drone platform system.</p>
              </div>

              <div className="pt-6 sm:pt-0 sm:px-4 text-center">
                <span className="w-8 h-8 rounded-none bg-[#F5F1E8] flex items-center justify-center text-[#D4AF37] mx-auto mb-3 font-sans font-bold text-xs">4</span>
                <span className="font-serif text-charcoal font-semibold block text-sm">Profoto Air Pro</span>
                <p className="text-[10.5px] text-gray-400 font-mono mt-1 leading-relaxed">Pro-11 Studio generator and battery speedlights for optimal flash modeling.</p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
