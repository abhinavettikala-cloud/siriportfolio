/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import Category from './models/Category.js';
import Service from './models/Service.js';
import Portfolio from './models/Portfolio.js';
import Testimonial from './models/Testimonial.js';

// Load environment variables
dotenv.config();
console.log("🔍 [SiriSeed Debug] CWD:", process.cwd(), "MONGODB_URI raw value:", JSON.stringify(process.env.MONGODB_URI));

console.log("⚡ [SiriSeed] Environment Loaded");

const categoriesData = [
  { name: 'Wedding', description: 'High-fashion exquisite palace or private estate weddings coverage' },
  { name: 'Pre-Wedding', description: 'Cinematic outdoors scenic couples portraits styling direction' },
  { name: 'Birthday', description: 'Vibrant high-contrast grand birthdays milestones coverages' },
  { name: 'Corporate', description: 'Prestigious public summits, board sessions, awards PR media' }
];

const portfolioData = [
  {
    title: "The Royal Udaipur Celebration",
    category: "Wedding",
    imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    description: "Capturing the pure grandeur, heritage ornaments, and emotional elements of a royal palace wedding."
  },
  {
    title: "Serenade in Florence",
    category: "Wedding",
    imageUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    description: "Ethereal sunset moments and classical vintage romance in Florence's gardens."
  },
  {
    title: "Dawn at the Taj Mahal",
    category: "Pre-Wedding",
    imageUrl: "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=1200&q=80",
    description: "A cinematic representation of symmetry and devotion silhouetted against the iconic white marble Taj Mahal."
  },
  {
    title: "Mist and Mountains",
    category: "Pre-Wedding",
    imageUrl: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80",
    description: "Intimate, warm candid movements framed by high alpine peaks and golden hour dew."
  },
  {
    title: "Golden Jubilee Banquet",
    category: "Birthday",
    imageUrl: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    description: "Elegantly curated details, champagne flutes, and laughing portraits of a milestone anniversary."
  },
  {
    title: "Whimsical First Birthday",
    category: "Birthday",
    imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    description: "Bright pastel balloons, pure laughter, and unforgettable candid cake smashing portraits."
  },
  {
    title: "Global Tech Summit 2026",
    category: "Corporate",
    imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    description: "High-definition coverage of engaging speakers, professional executive portraits, and crisp corporate branding."
  },
  {
    title: "Innovators Gala Dinner",
    category: "Corporate",
    imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80",
    description: "Atmospheric dim-lit evening coverage, networkings, and elegant luxury awards speeches."
  }
];

const servicesData = [
  {
    name: "Heritage Royal Collection",
    description: "Complete full-day premium photo coverage designed specifically for luxurious palace or heritage estate weddings.",
    price: 3500,
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
    features: [
      "Up to 12 Hours continuous coverage",
      "2 Lead Principal photographers",
      "400+ Exquisitely edited high-res digital photos",
      "1 Premium physical leather-bound photo book",
      "Complimentary standard pre-wedding photoshoot",
      "Private online delivery gallery & cloud back-up",
      "Drone photography for panoramic property scale"
    ],
    status: "active"
  },
  {
    name: "Cinematic Sunset Journey",
    description: "A styled on-location romantic story pre-wedding couples photography with professional art direction.",
    price: 1200,
    category: "Pre-Wedding",
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=600&q=80",
    features: [
      "4 Hours on-location session across 2 prime spots",
      "Creative wardrobe & location styling advice",
      "120+ Masterfully retouched image file collections",
      "Online portfolio client gallery with custom secure login",
      "Next-day select socials sneak peeks",
      "1 Printed canvas frame (size 20x30 inch) with premium grain"
    ],
    status: "active"
  },
  {
    name: "Luxe Celebration Package",
    description: "Vibrant high-contrast coverage of high-tier birthdays, anniversaries, and grand private parties.",
    price: 800,
    category: "Birthday",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80",
    features: [
      "3 Hours continuous event-space coverage",
      "1 Specialized candid event photographer",
      "80+ Color-graded digital images via portal download",
      "Premium photo booth setup with gold-foil background",
      "Interactive guests instant digital delivery",
      "Full digital rights for commercial and private prints"
    ],
    status: "active"
  },
  {
    name: "Executive Summit Suite",
    description: "Unparalleled corporate brand identity photography for symposiums, leadership boards, or company launches.",
    price: 1800,
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80",
    features: [
      "Up to 8 Hours event-day workspace coverage",
      "Dedicated corporate lead & portrait director",
      "Realtime delivery stream (first 20 select images in 4 Hours for PR)",
      "250+ High-definition fully corrected assets",
      "Sleek professional studio level headshots on black/white",
      "Standard intellectual property release for media & press kit"
    ],
    status: "active"
  }
];

const testimonialsData = [
  {
    name: "Aria & Rohan Malhotra",
    review: "Siri Photography did an absolutely breathtaking job for our heritage wedding in Udaipur! The champagne-gold color grading, the composition, and the attention to emotional details were sublime. Truly high art.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Vikram Sen (CEO, Apex Ventures)",
    review: "Our annual summit was documented with precision and elegance. The next-day express delivery for our PR kit saved our timeline, and the executive portrait suite was extremely polished.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Neha & Samit Deshmukh",
    review: "Doing our high-altitude pre-wedding session with Siri Portfolio felt so cozy. They didn't direct stiff poses; rather, they captured beautiful interactions. Will always recommend!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  }
];

const seedDB = async () => {
  try {
    const conn = await connectDB();
    if (!conn) {
      console.error("❌ MongoDB connection failed. Cannot complete database seeding.");
      process.exit(1);
    }
    
    console.log("🌱 Purging pre-existing collections in database...");
    await Category.deleteMany({});
    await Service.deleteMany({});
    await Portfolio.deleteMany({});
    await Testimonial.deleteMany({});
    
    console.log("🌱 Inserting Seed dataset into MongoDB...");
    await Category.insertMany(categoriesData as any);
    console.log("✅ Seeded Categories successfully!");
    
    await Service.insertMany(servicesData as any);
    console.log("✅ Seeded Services successfully!");
    
    await Portfolio.insertMany(portfolioData as any);
    console.log("✅ Seeded Portfolio items successfully!");
    
    await Testimonial.insertMany(testimonialsData as any);
    console.log("✅ Seeded Testimonials successfully!");

    console.log("🚀 [SiriSeed] Database seeding completed successfully!");
    process.exit(0);
  } catch (error: any) {
    console.error("❌ [SiriSeed] Seeding exception encountered:", error.message);
    process.exit(1);
  }
};

seedDB();
