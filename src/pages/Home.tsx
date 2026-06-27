/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { useCart } from '../contexts/CartContext.js';
import { PortfolioService, TestimonialsService, ServicesService } from '../services/api.js';
import { PortfolioItem, TestimonialItem, ServicePackage } from '../types.js';
import { Camera, Calendar, ArrowRight, Star, Heart, Award, ShieldAlert, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'motion/react';

// Reusable animated count component
const AnimatedCounter: React.FC<{ value: number; suffix?: string }> = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 1200; // 1.2 seconds for animation
      const end = value;
      if (start === end) return;
      
      const totalSteps = 45;
      const stepTime = Math.abs(Math.floor(duration / totalSteps));
      const increment = (end - start) / totalSteps;
      
      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        if (currentStep >= totalSteps) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start + increment * currentStep));
        }
      }, stepTime);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={containerRef}>{count.toLocaleString()}{suffix}</span>;
};

export const Home: React.FC = () => {
  const { setCurrentTab } = useCart();
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [services, setServices] = useState<ServicePackage[]>([]);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  // Parallax Scroll Tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    async function loadData() {
      try {
        const [pData, sData, tData] = await Promise.all([
          PortfolioService.list(),
          ServicesService.list(),
          TestimonialsService.list()
        ]);
        setPortfolio(pData.slice(0, 4)); // Show top 4 for preview
        setServices(sData);
        setTestimonials(tData);
      } catch (err) {
        console.error("⚠️ Failed to load landing page dynamic API details:", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleNextTestimonial = () => {
    setActiveTestimonialIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const staggerItem = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div id="home-view" className="bg-[#FAFAFA] overflow-hidden">
      
      {/* 1. HERO SECTION (Artistic Flair high-fashion premium split layout with Parallax) */}
      <section className="relative min-h-[85vh] lg:h-[88vh] w-full flex flex-col lg:flex-row overflow-hidden bg-[#FAFAFA] border-b border-[#E5E7EB]">
        
        {/* Left Vertical Text Rail (Hides on smaller viewports) */}
        <div className="hidden lg:flex w-16 border-r border-[#E5E7EB] flex-col justify-end items-center pb-12 gap-12 shrink-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="rotate-[-90deg] whitespace-nowrap text-[10px] tracking-[0.4em] uppercase text-gray-400 font-bold"
          >
            Est. MMXXVI &mdash; Siri Photography
          </motion.div>
        </div>

        {/* Left Content Column */}
        <div className="flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative bg-white text-left z-10">
          
          {/* Subtitle slide down */}
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#D4AF37] font-serif italic text-lg sm:text-xl mb-4"
          >
            Premium Luxury Studio
          </motion.div>
          
          {/* Line by line reveal h1 */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif leading-[0.95] tracking-tighter mb-8 text-[#1F2937]">
            <div className="overflow-hidden block py-1">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="inline-block"
              >
                Capturing the
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                className="inline-block text-[#D4AF37] italic font-display"
              >
                Soul
              </motion.span>{" "}
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="inline-block"
              >
                of the
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
                className="inline-block"
              >
                Moment.
              </motion.span>
            </div>
          </h1>

          {/* Description Fade slide-up */}
          <motion.p 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md text-sm sm:text-base text-gray-500 leading-relaxed mb-10 border-l-2 border-[#D4AF37] pl-6 font-light"
          >
            Bespoke visual storytelling for high-end weddings, corporate landmarks, and the moments that define a lifetime. Curating beautiful physical legacy volumes.
          </motion.p>

          {/* Action buttons (scale on hover, animate upward on load) */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <motion.button
              onClick={() => setCurrentTab('services')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="px-8 py-4 bg-[#1F2937] hover:bg-[#D4AF37] text-white font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 rounded-none cursor-pointer shadow-md inline-block"
            >
              Book Photography
            </motion.button>
            <motion.button
              onClick={() => setCurrentTab('portfolio')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="px-8 py-4 bg-white hover:bg-[#1F2937] hover:text-white text-[#1F2937] border border-[#1F2937] font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 rounded-none cursor-pointer inline-block"
            >
              Explore Galleries
            </motion.button>
          </motion.div>

          {/* Core Metrics Banner with Animated Counters */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex items-center gap-6 sm:gap-8 text-[#1F2937]"
          >
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-serif font-light text-[#D4AF37]">
                <AnimatedCounter value={12} suffix="+" />
              </span>
              <span className="text-[9px] uppercase tracking-wider opacity-60 font-semibold font-sans">Years Experience</span>
            </div>
            <div className="w-px h-10 bg-[#E5E7EB]"></div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-serif font-light text-[#D4AF37]">
                <AnimatedCounter value={450} suffix="+" />
              </span>
              <span className="text-[9px] uppercase tracking-wider opacity-60 font-semibold font-sans">Events Covered</span>
            </div>
            <div className="w-px h-10 bg-[#E5E7EB]"></div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-serif font-light text-[#D4AF37]">
                <AnimatedCounter value={98} suffix="%" />
              </span>
              <span className="text-[9px] uppercase tracking-wider opacity-60 font-semibold font-sans">Client Happiness</span>
            </div>
          </motion.div>
        </div>

        {/* Right Visual Column (fades and zooms, plus Parallax displacement decoration) */}
        <div className="relative w-full lg:w-[480px] bg-[#F5F1E8] flex items-center justify-center p-8 sm:p-14 shrink-0 overflow-hidden min-h-[400px] lg:min-h-0">
          
          {/* Subtle Parallax background ambient circle */}
          <motion.div 
            style={{ y: scrollY * 0.15 }}
            className="absolute -top-12 -right-12 w-64 h-64 bg-white/40 rounded-full blur-2xl"
          />

          {/* Main Polar Frame (fades and scales up gracefully on first load) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.94, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            whileHover={{ rotate: 1 }}
            className="relative w-full h-[320px] sm:h-[450px] lg:h-full border-[12px] border-white shadow-2xl overflow-hidden bg-[#D1D5DB] z-10"
          >
            {/* Soft inner zoom on hover */}
            <motion.img 
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" 
              alt="Bespoke luxury wedding coverage" 
              className="w-full h-full object-cover object-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.9 }}
              referrerPolicy="no-referrer"
            />
            {/* Overlay badge inside polar frame */}
            <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-xs p-4 border-l-4 border-[#D4AF37] shadow-sm text-left">
              <span className="block text-[9px] font-bold uppercase tracking-widest text-[#1F2937] mb-1">Featured Category</span>
              <span className="block font-serif italic text-base text-[#D4AF37]">Haute Wedding MMXXVI</span>
            </div>
          </motion.div>
          
          {/* Overlapping small polaroid with responsive rotating layout decor and hover tilt */}
          <motion.div 
            initial={{ opacity: 0, x: -50, rotate: -8 }}
            animate={{ opacity: 1, x: 0, rotate: 3 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            whileHover={{ rotate: 6, scale: 1.05 }}
            style={{ y: scrollY * -0.06 }}
            className="absolute top-8 left-6 sm:left-12 lg:-left-8 w-32 h-32 sm:w-36 sm:h-36 bg-white shadow-xl p-2.5 z-20 cursor-all-scroll transition-transform duration-300"
          >
            <div className="w-full h-[85%] overflow-hidden bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=300&q=80" 
                alt="Mini candid visual preview" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="h-[15%] text-[7.5px] uppercase tracking-wider font-semibold text-center pt-1 font-mono text-gray-400">
              Captured Light
            </div>
          </motion.div>
          
        </div>
      </section>

      {/* 2. ABOUT MINI INTRODUCTION CHAPTER (Scroll Reveal with Parallax card) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="py-24 bg-offwhite border-b border-[#E5E7EB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Rich Image Layout (Subtle Hover Lift & Zoom) */}
            <div className="lg:col-span-5 relative">
              <motion.div 
                whileHover={{ y: -8 }}
                className="relative aspect-3/4 rounded-2xl overflow-hidden border border-gray-200 shadow-xl bg-white transition-all"
              >
                <motion.img 
                  src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=800&q=80" 
                  alt="Photography art directing couples session in morning sun" 
                  className="w-full h-full object-cover object-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7 }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </motion.div>
              
              {/* Overlap subtle frame (fades in slightly later with slide) */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="absolute -bottom-6 -right-6 hidden sm:block bg-white border border-gold-200/60 p-5 rounded-2xl shadow-lg max-w-xs"
              >
                <div className="flex gap-3 items-center">
                  <div className="p-2.5 rounded-full bg-gold-50 border border-gold-100">
                    <Heart className="w-5 h-5 text-gold-600" />
                  </div>
                  <div className="text-left">
                    <h5 className="font-sans font-semibold text-xs text-charcoal">Pure Authenticity</h5>
                    <p className="text-[10px] text-gray-500 mt-0.5">Capturing raw heartbeats rather than cold robotic poses.</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Typography Philosophical Content */}
            <div className="lg:col-span-7 lg:pl-8 text-left">
              <div className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold mb-3 block">
                The Siri Philosophy
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-charcoal tracking-tight leading-[1.15] mb-6">
                We do not simply document events; we compose <span className="font-serif italic text-gold-600">timeless visual records</span>.
              </h2>
              <div className="w-16 h-[2px] bg-gold-500 mb-8" />
              
              <p className="font-sans text-gray-600 text-sm sm:text-base leading-relaxed mb-6 font-light">
                Our team at Siri Portfolio has dedicated more than a decade to refining the fine-art approach of luxury storytelling. Inspired by high-fashion editorials, architectural symmetries, and classical light behavior, we paint photos that convey genuine depth.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                <motion.div 
                  whileHover={{ y: -4, borderColor: "#eadcb1" }}
                  className="p-5 rounded-xl bg-white border border-gray-100 transition-all text-left"
                >
                  <span className="font-display text-gold-600 font-medium text-lg block mb-1">Our Mission</span>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    To capture real human emotions and architectural scale, rendering each frame with our proprietary signature warm champagne undertones.
                  </p>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -4, borderColor: "#eadcb1" }}
                  className="p-5 rounded-xl bg-white border border-gray-100 transition-all text-left"
                >
                  <span className="font-display text-gold-600 font-medium text-lg block mb-1">Our Core Vision</span>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    To connect couples and organizers to high-end legacy art pieces, creating physical visual histories to be treasured across generations.
                  </p>
                </motion.div>
              </div>

              <div className="mt-10">
                <button 
                  onClick={() => setCurrentTab('about')}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-charcoal hover:text-gold-600 transition-colors cursor-pointer group"
                >
                  Learn More About Our Team
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </motion.section>

      {/* 3. SIGNATURE NICHES SECTION (Stagger reveal on viewport with cards lift hover effects) */}
      <section className="bg-white border-b border-[#E5E7EB]">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto pt-24 pb-12 px-4"
        >
          <span className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-2">Our Signature Niches</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1F2937] tracking-tight">
            Curated Event Focus Areas
          </h2>
          <p className="text-xs text-gray-400 mt-2 font-mono">EST. VENICE 2011 &bull; Bespoke visual design</p>
        </motion.div>

        {/* Niche grid animates when visible with staggering motion parameters */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#E5E7EB]"
        >
          
          {/* Card 1 */}
          <motion.div 
            variants={staggerItem}
            whileHover={{ y: -6, backgroundColor: "#FAFAFA" }}
            onClick={() => setCurrentTab('services')}
            className="border-b lg:border-b-0 sm:border-r border-[#E5E7EB] p-8 sm:p-12 flex flex-col justify-between min-h-[220px] bg-white transition-all duration-300 group cursor-pointer text-left"
          >
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#D4AF37] block">01. Service / Couture</span>
              <span className="text-2xl font-serif text-[#1F2937] block leading-tight">Wedding Stories</span>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Epic, emotional physical albums detailing your heritage wedding from sunset to late-night sparklers.
              </p>
            </div>
            <div className="w-full h-1 bg-[#F5F1E8] rounded-none overflow-hidden mt-6">
              <div className="w-1/2 h-full bg-[#D4AF37] transition-all group-hover:w-full duration-500"></div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            variants={staggerItem}
            whileHover={{ y: -6, backgroundColor: "#FAFAFA" }}
            onClick={() => setCurrentTab('services')}
            className="border-b lg:border-b-0 lg:border-r border-[#E5E7EB] p-8 sm:p-12 flex flex-col justify-between min-h-[220px] bg-[#F5F1E8]/30 transition-all duration-300 group cursor-pointer text-left"
          >
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#D4AF37] block">02. Service / Scenic</span>
              <span className="text-2xl font-serif text-[#1F2937] block leading-tight">Pre-Wedding Shoots</span>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Cinematic lifestyle sessions set in breathtaking scenic landscapes with high-end art guidance.
              </p>
            </div>
            <div className="w-full h-1 bg-[#E5E7EB] mt-6">
              <div className="w-1/4 h-full bg-[#D4AF37] transition-all group-hover:w-full duration-500"></div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            variants={staggerItem}
            whileHover={{ y: -6, backgroundColor: "#FAFAFA" }}
            onClick={() => setCurrentTab('services')}
            className="border-b sm:border-r border-[#E5E7EB] p-8 sm:p-12 flex flex-col justify-between min-h-[220px] bg-white transition-all duration-300 group cursor-pointer text-left"
          >
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 block">03. Service / Identity</span>
              <span className="text-2xl font-serif text-[#1F2937] block leading-tight">Corporate Galas</span>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Polished summits & dinners covered with high elegance for press-releases, PR and brand media.
              </p>
            </div>
            <div className="w-full h-1 bg-[#F5F1E8] mt-6">
              <div className="w-1/3 h-full bg-[#D4AF37] transition-all group-hover:w-full duration-500 font-mono"></div>
            </div>
          </motion.div>

          {/* Card 4 */}
          <motion.div 
            variants={staggerItem}
            whileHover={{ y: -6, backgroundColor: "#FAFAFA" }}
            onClick={() => setCurrentTab('services')}
            className="p-8 sm:p-12 flex flex-col justify-between min-h-[220px] bg-white transition-all duration-300 group cursor-pointer text-left"
          >
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 block">04. Service / Gala</span>
              <span className="text-2xl font-serif text-[#1F2937] block leading-tight">Grand Birthdays</span>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Vibrant capture of joy, customized cakes, layouts and close candid family connections.
              </p>
            </div>
            <div className="w-full h-1 bg-[#F5F1E8] mt-6">
              <div className="w-1/5 h-full bg-[#D4AF37] transition-all group-hover:w-full duration-500"></div>
            </div>
          </motion.div>

        </motion.div>
      </section>

      {/* 4. PORTFOLIO PREVIEW SHOWCASE (Stagger entrance of galleries and hover scale) */}
      <section className="py-24 bg-beigesoft/35 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
            <div className="text-left">
              <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-2">The Visual Archive</span>
              <h2 className="font-display text-3xl sm:text-4xl text-charcoal font-light tracking-tight">Featured Masterpieces</h2>
              <p className="text-xs text-gray-500 font-light mt-1.5 max-w-sm">
                A selection of highly stylized scenes captured recently.
              </p>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentTab('portfolio')}
              className="mt-6 sm:mt-0 inline-flex items-center gap-2 group text-xs uppercase tracking-[0.2em] font-bold px-6 py-3 border border-charcoal rounded-full hover:bg-charcoal hover:text-white transition-all duration-300 cursor-pointer"
            >
              Open Full Galleries
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, idx) => (
                <div key={idx} className="bg-white rounded-xl border border-gray-200 h-[320px] animate-pulse flex flex-col justify-end p-6">
                  <div className="w-1/3 h-3 bg-gray-200 rounded mb-2" />
                  <div className="w-2/3 h-5 bg-gray-200 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {portfolio.map((item) => (
                <motion.div 
                  key={item._id}
                  variants={staggerItem}
                  onClick={() => setCurrentTab('portfolio')}
                  whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
                  className="group relative h-[380px] rounded-xl overflow-hidden cursor-pointer shadow-md bg-charcoal border border-gray-100 transition-all"
                >
                  <motion.img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.8 }}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  
                  <div className="absolute bottom-0 left-0 p-6 w-full text-white text-left">
                    <span className="text-[9px] font-sans font-semibold tracking-widest text-gold-300 uppercase px-2 py-0.5 rounded bg-black/30 border border-white/10">
                      {item.category}
                    </span>
                    <h4 className="font-display text-lg font-medium text-white tracking-wide mt-2.5 leading-tight group-hover:text-gold-100 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-gray-300 font-light mt-1.5 opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-500 ease-out">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Quick Stats banner (counters animate securely when visible) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.8 }}
            className="mt-20 bg-white rounded-2xl border border-gray-100 p-8 sm:p-12 block shadow-xs"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-100 text-center">
              
              <div className="sm:px-4">
                <span className="font-display text-4xl md:text-5xl font-light text-gold-600 block mb-2 tracking-tight">
                  <AnimatedCounter value={500} suffix="+" />
                </span>
                <span className="font-sans text-[10px] font-bold text-gray-500 uppercase tracking-widest">Happy Clients</span>
                <p className="text-[11px] text-gray-400 mt-1 font-light">Elegantly served worldwide</p>
              </div>

              <div className="pt-8 sm:pt-0 sm:px-4">
                <span className="font-display text-4xl md:text-5xl font-light text-gold-600 block mb-2 tracking-tight">
                  <AnimatedCounter value={1200} suffix="+" />
                </span>
                <span className="font-sans text-[10px] font-bold text-gray-500 uppercase tracking-widest">Events Covered</span>
                <p className="text-[11px] text-gray-400 mt-1 font-light">Weddings, conferences and celebrations</p>
              </div>

              <div className="pt-8 sm:pt-0 sm:px-4">
                <span className="font-display text-4xl md:text-5xl font-light text-gold-600 block mb-2 tracking-tight">
                  <AnimatedCounter value={15} suffix="+" />
                </span>
                <span className="font-sans text-[10px] font-bold text-gray-500 uppercase tracking-widest">Years Experience</span>
                <p className="text-[11px] text-gray-400 mt-1 font-light">Fine arts professional heritage</p>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* 5. TESTIMONIALS SLIDER SECTION (Testimonials fade and slide on Index Shift) */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          
          <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-2">Guest Appreciations</span>
          <h2 className="font-display text-3xl sm:text-4xl text-charcoal font-light tracking-tight mb-12">Client Diaries</h2>

          {testimonials.length > 0 ? (
            <div className="relative bg-offwhite border border-gray-100 p-8 sm:p-14 rounded-2xl shadow-xs overflow-hidden">
              
              {/* AnimatePresence enables gorgeous fading + sliding card transitions */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonialIdx}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center"
                >
                  
                  {/* Star rating rendering */}
                  <div className="flex justify-center gap-1 text-gold-500 mb-6">
                    {[...Array(testimonials[activeTestimonialIdx].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>

                  <p className="font-display text-lg sm:text-2xl text-charcoal font-light italic leading-relaxed tracking-wide mb-8">
                    "{testimonials[activeTestimonialIdx].review}"
                  </p>

                  <div className="flex items-center justify-center gap-3">
                    <img 
                      src={testimonials[activeTestimonialIdx].image} 
                      alt={testimonials[activeTestimonialIdx].name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-gold-400 shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-left">
                      <h5 className="font-sans font-bold text-sm text-charcoal">
                        {testimonials[activeTestimonialIdx].name}
                      </h5>
                      <span className="text-[10px] text-gray-400 font-light tracking-wider font-sans">Verified Siri Client</span>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

              {/* Slider Navigation Buttons */}
              <div className="flex justify-center gap-4 mt-10 z-10 relative">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handlePrevTestimonial}
                  className="p-2 sm:p-3 rounded-full border border-gray-200 bg-white text-gray-500 hover:text-gold-600 hover:border-gold-300 transition-colors cursor-pointer block"
                  title="Previous testimonial"
                >
                  &larr;
                </motion.button>
                <span className="flex items-center font-mono text-xs text-gray-400 select-none">
                  {activeTestimonialIdx + 1} / {testimonials.length}
                </span>
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleNextTestimonial}
                  className="p-2 sm:p-3 rounded-full border border-gray-200 bg-white text-gray-500 hover:text-gold-600 hover:border-gold-300 transition-colors cursor-pointer block"
                  title="Next Testimonial"
                >
                  &rarr;
                </motion.button>
              </div>

            </div>
          ) : (
            <div className="bg-offwhite border border-dashed border-gray-200 p-8 rounded-xl text-center text-gray-400 text-sm">
              Authentic reviews loading securely from client servers...
            </div>
          )}

        </div>
      </section>

      {/* 6. IMMERSIVE LOWER CONTACT CTA BANNER */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-24 bg-beigesoft/40 text-center"
      >
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-3xl sm:text-5xl text-charcoal font-light tracking-tight leading-tight mb-5">
            Ready to Capture Your Story?
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-600 font-light mb-10 max-w-xl mx-auto leading-relaxed">
            Calendar openings for high-tier weddings and private summits are limited. Let's arrange a complimentary call to review styling, locations and timeline parameters.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentTab('services')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-charcoal text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold hover:bg-gold-600 transition-all cursor-pointer shadow-md"
            >
              Browse Packages
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentTab('contact')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-gray-200 text-charcoal font-sans text-xs uppercase tracking-[0.2em] font-semibold hover:border-gold-400 transition-all cursor-pointer shadow-xs"
            >
              Inquire Formally
            </motion.button>
          </div>
        </div>
      </motion.section>

    </div>
  );
};
