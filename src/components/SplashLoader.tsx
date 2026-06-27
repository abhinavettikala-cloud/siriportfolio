/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Word-by-word fade animation parameters
const sentenceVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1], // Apple elegant cubic bezier
    },
  },
};

export const SplashLoader: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Elegant timing to mimic secure assets assembly loading
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 18);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-neutral-950 text-white overflow-hidden select-none">
      
      {/* 1. Dramatic Cinema Lighting Flare */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)] pointer-events-none"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 2. Abstract Shutter Aperture lines revolving in absolute precision */}
      <div className="relative mb-10 w-28 h-28 flex items-center justify-center">
        
        {/* Revolving Aperture Chamber Outer Ring */}
        <motion.div
          className="absolute inset-0 rounded-full border border-gold-500/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />

        {/* Shutter Blade SVG with drawing strokes */}
        <svg className="w-16 h-16 text-gold-500/90" viewBox="0 0 100 100" fill="none">
          {/* Inner glass reflection circle */}
          <motion.circle 
            cx="50" 
            cy="50" 
            r="16" 
            stroke="currentColor" 
            strokeWidth="1" 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Blade 1 */}
          <motion.path 
            d="M 50 15 L 75 40 L 60 50 Z" 
            stroke="currentColor" 
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          {/* Blade 2 */}
          <motion.path 
            d="M 85 50 L 60 75 L 50 60 Z" 
            stroke="currentColor" 
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.2, ease: "easeInOut" }}
          />
          {/* Blade 3 */}
          <motion.path 
            d="M 50 85 L 25 60 L 40 50 Z" 
            stroke="currentColor" 
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.4, ease: "easeInOut" }}
          />
          {/* Blade 4 */}
          <motion.path 
            d="M 15 50 L 40 25 L 50 40 Z" 
            stroke="currentColor" 
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.6, ease: "easeInOut" }}
          />
        </svg>

        {/* Center Monogram Glowing "S" */}
        <motion.div
          className="absolute font-serif text-2xl font-bold italic text-gold-400"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          S
        </motion.div>
      </div>

      {/* 3. Luxury Brands Typography */}
      <div className="text-center z-10">
        
        {/* Brand Name with Broad tracking */}
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.2em", y: 15 }}
          animate={{ opacity: 1, letterSpacing: "0.38em", y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-3xl sm:text-4xl text-neutral-100 uppercase font-light tracking-[0.38em] leading-none mb-1.5"
        >
          SIRI
        </motion.div>

        {/* Photography Sublabel */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.6, y: 0 }}
          transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-[10px] text-gold-500 uppercase tracking-[0.55em] font-medium block mb-8 pl-1.5"
        >
          FINE ART PHOTOGRAPHY
        </motion.div>

        {/* Animated Philosophy Text: "Capturing Moments, Creating Memories" */}
        <motion.div 
          className="flex flex-wrap items-center justify-center gap-x-2 px-6 max-w-lg mx-auto"
          variants={sentenceVariants}
          initial="hidden"
          animate="visible"
        >
          {["Capturing", "Moments,", "Creating", "Memories"].map((word, wordIndex) => (
            <motion.span
              key={wordIndex}
              variants={wordVariants}
              className={`font-display text-sm sm:text-base font-light ${
                wordIndex === 1 || wordIndex === 3 ? "text-gold-400 italic font-serif" : "text-neutral-300"
              }`}
            >
              {word}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* 4. Elegant Minimal Base Loader Line */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 space-y-2">
        <div className="h-[1px] bg-neutral-800/80 w-full overflow-hidden relative">
          <motion.div 
            className="absolute left-0 top-0 h-full bg-gold-500"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>
        <div className="flex justify-between items-center text-[8.5px] font-mono text-neutral-500 tracking-wider">
          <span>ORCHESTRATING CORE</span>
          <span>{progress}%</span>
        </div>
      </div>

    </div>
  );
};
