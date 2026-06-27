/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { PortfolioItem, ServicePackage, TestimonialItem, BookingData, Customer } from '../src/types.js';

// Seed data constants
const SEED_PORTFOLIO: Omit<PortfolioItem, '_id'>[] = [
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

const SEED_SERVICES: Omit<ServicePackage, '_id'>[] = [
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

const SEED_TESTIMONIALS: Omit<TestimonialItem, '_id'>[] = [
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

// Definitions for Mongoose Schemas (used if connected)
const PortfolioSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  imageUrl: { type: String, required: true },
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const ServicePackageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  features: { type: [String], required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  status: { type: String, default: 'active' }
});

const BookingSchema = new mongoose.Schema({
  customerId: { type: String },
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  eventDate: { type: String, required: true },
  eventType: { type: String, required: true },
  selectedServices: { type: mongoose.Schema.Types.Mixed, required: true },
  totalAmount: { type: Number, required: true },
  requirements: { type: String },
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  password: { type: String, required: true },
  role: { type: String, default: 'customer' },
  createdAt: { type: Date, default: Date.now }
});

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  bookings: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Booking' }]
});

const TestimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  review: { type: String, required: true },
  rating: { type: Number, required: true, default: 5 },
  image: { type: String }
});

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true }
});

// Create Mongoose models lazily or safely
let PortfolioModel: any;
let ServiceModel: any;
let BookingModel: any;
let CustomerModel: any;
let TestimonialModel: any;
let CategoryModel: any;
export let UserModel: any;

try {
  PortfolioModel = mongoose.model('Portfolio', PortfolioSchema);
  ServiceModel = mongoose.model('Service', ServicePackageSchema);
  BookingModel = mongoose.model('Booking', BookingSchema);
  CustomerModel = mongoose.model('Customer', CustomerSchema);
  TestimonialModel = mongoose.model('Testimonial', TestimonialSchema);
  CategoryModel = mongoose.model('Category', CategorySchema);
  UserModel = mongoose.model('User', UserSchema);
} catch (e) {
  // Gracefully reference existing if hot-reloaded
  PortfolioModel = mongoose.model('Portfolio');
  ServiceModel = mongoose.model('Service');
  BookingModel = mongoose.model('Booking');
  CustomerModel = mongoose.model('Customer');
  TestimonialModel = mongoose.model('Testimonial');
  CategoryModel = mongoose.model('Category');
  UserModel = mongoose.model('User');
}

// Memory-based local storage cache (so the app works 100% stable out-of-the-box!)
let localPortfolio: PortfolioItem[] = SEED_PORTFOLIO.map((p, idx) => ({ ...p, _id: `local_p_${idx + 1}` }));
let localServices: ServicePackage[] = SEED_SERVICES.map((s, idx) => ({ ...s, _id: `local_s_${idx + 1}` }));
let localTestimonials: TestimonialItem[] = SEED_TESTIMONIALS.map((t, idx) => ({ ...t, _id: `local_t_${idx + 1}` }));
let localBookings: BookingData[] = [];
let localCustomers: Customer[] = [];
export let localUsers: any[] = [];

export let isMongoConnected = false;

// Connect to database safely
export async function connectToDatabase() {
  let uri = process.env.MONGODB_URI;

  // Clean prefix if injected incorrectly by platforms or copy-pastes
  if (uri) {
    uri = uri.trim();
    if (uri.startsWith('MONGODB_URI=')) {
      uri = uri.substring('MONGODB_URI='.length).trim();
    }
    // strip starting/ending quotes if any
    uri = uri.replace(/^["']|["']$/g, '').trim();
  }

  // If uri contains YOUR_PASSWORD / placeholders, try reading .env file directly
  if (!uri || uri.includes("YOUR_PASSWORD") || uri.includes("YOUR_MONGODB_ATLAS") || (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://"))) {
    try {
      const envPath = path.join(process.cwd(), '.env');
      if (fs.existsSync(envPath)) {
        const envContent = fs.readFileSync(envPath, 'utf8');
        const match = envContent.match(/MONGODB_URI\s*=\s*["']?([^"'\r\n]+)["']?/);
        if (match && match[1]) {
          let testUri = match[1].trim();
          if (testUri.startsWith('MONGODB_URI=')) {
            testUri = testUri.substring('MONGODB_URI='.length).trim();
          }
          testUri = testUri.replace(/^["']|["']$/g, '').trim();
          if (testUri && !testUri.includes("YOUR_PASSWORD") && !testUri.includes("YOUR_MONGODB_ATLAS") && (testUri.startsWith("mongodb://") || testUri.startsWith("mongodb+srv://"))) {
            uri = testUri;
            console.log("📝 Resiliently loaded valid MONGODB_URI directly from local .env file");
          }
        }
      }
    } catch (fsErr: any) {
      console.warn("⚠️ Error reading local .env file directly:", fsErr.message);
    }
  }

  if (!uri || uri.includes("YOUR_PASSWORD") || uri.includes("YOUR_MONGODB_ATLAS") || (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://"))) {
    console.warn("⚠️ MONGODB_URI is not set or is an invalid scheme/password. SiriPortfolio is running using an in-memory secure fallback database.");
    isMongoConnected = false;
    return false;
  }

  try {
    console.log("🔌 Attempting to connect to MongoDB Atlas...");
    // 3 seconds timeout to avoid freezing dev server
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    isMongoConnected = true;
    console.log("✅ Successfully connected to MongoDB Atlas!");

    // Seed database if clear
    await seedMongooseIfEmpty();
    return true;
  } catch (err: any) {
    console.error("❌ Failed to connect to MongoDB Atlas:", err.message);
    console.warn("⚠️ SiriPortfolio is continuing to operate gracefully using an in-memory resilient fallback database.");
    isMongoConnected = false;
    return false;
  }
}

async function seedMongooseIfEmpty() {
  try {
    const portfolioCount = await PortfolioModel.countDocuments();
    if (portfolioCount === 0) {
      console.log("🌱 Seeding portfolio items...");
      await PortfolioModel.insertMany(SEED_PORTFOLIO);
    }

    const servicesCount = await ServiceModel.countDocuments();
    if (servicesCount === 0) {
      console.log("🌱 Seeding photography packages...");
      await ServiceModel.insertMany(SEED_SERVICES);
    }

    const testimonialsCount = await TestimonialModel.countDocuments();
    if (testimonialsCount === 0) {
      console.log("🌱 Seeding premium user testimonials...");
      await TestimonialModel.insertMany(SEED_TESTIMONIALS);
    }
  } catch (err) {
    console.error("❌ Error while seeding Mongoose items:", err);
  }
}

// Wrap all database service functions with dual-mode handlers
export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  if (isMongoConnected) {
    try {
      const items = await PortfolioModel.find().lean();
      return items.map((i: any) => ({ ...i, _id: i._id.toString() }));
    } catch {
      return localPortfolio;
    }
  }
  return localPortfolio;
}

export async function createPortfolioItem(data: Omit<PortfolioItem, '_id'>): Promise<PortfolioItem> {
  if (isMongoConnected) {
    try {
      const newItem = new PortfolioModel(data);
      const saved = await newItem.save();
      return { ...saved.toObject(), _id: saved._id.toString() } as PortfolioItem;
    } catch (e) {
      const backup: PortfolioItem = { ...data, _id: `local_p_${Date.now()}` };
      localPortfolio.unshift(backup);
      return backup;
    }
  }
  const backup: PortfolioItem = { ...data, _id: `local_p_${Date.now()}` };
  localPortfolio.unshift(backup);
  return backup;
}

export async function getServices(): Promise<ServicePackage[]> {
  if (isMongoConnected) {
    try {
      const items = await ServiceModel.find().lean();
      return items.map((i: any) => ({ ...i, _id: i._id.toString() }));
    } catch {
      return localServices;
    }
  }
  return localServices;
}

export async function createService(data: Omit<ServicePackage, '_id'>): Promise<ServicePackage> {
  if (isMongoConnected) {
    try {
      const newItem = new ServiceModel(data);
      const saved = await newItem.save();
      return { ...saved.toObject(), _id: saved._id.toString() } as ServicePackage;
    } catch {
      const backup: ServicePackage = { ...data, _id: `local_s_${Date.now()}` };
      localServices.push(backup);
      return backup;
    }
  }
  const backup: ServicePackage = { ...data, _id: `local_s_${Date.now()}` };
  localServices.push(backup);
  return backup;
}

export async function getBookings(): Promise<BookingData[]> {
  if (isMongoConnected) {
    try {
      const items = await BookingModel.find().sort({ createdAt: -1 }).lean();
      return items.map((i: any) => ({
        ...i,
        _id: i._id.toString(),
        createdAt: i.createdAt?.toISOString() || new Date().toISOString()
      }));
    } catch {
      return localBookings;
    }
  }
  return localBookings;
}

export async function createBooking(data: Omit<BookingData, '_id' | 'status' | 'createdAt'>): Promise<BookingData> {
  const finalBooking: Omit<BookingData, '_id'> = {
    ...data,
    status: 'Pending',
    createdAt: new Date().toISOString()
  };

  if (isMongoConnected) {
    try {
      const newItem = new BookingModel({
        ...finalBooking,
        createdAt: new Date(finalBooking.createdAt)
      });
      const saved = await newItem.save();
      const returnVal = { ...saved.toObject(), _id: saved._id.toString(), createdAt: finalBooking.createdAt } as BookingData;

      // Update or Create Customer Model lazily
      try {
        let customer = await CustomerModel.findOne({ email: data.email });
        if (!customer) {
          customer = new CustomerModel({
            name: data.customerName,
            email: data.email,
            phone: data.phone,
            bookings: [saved._id]
          });
        } else {
          customer.bookings.push(saved._id);
        }
        await customer.save();
      } catch (errCust) {
        console.error("⚠️ Lazy customer update failed:", errCust);
      }

      return returnVal;
    } catch (err) {
      console.error("⚠️ Saved booking to in-memory due to:", err);
    }
  }

  // Backup in local database lists
  const backup: BookingData = { ...finalBooking, _id: `local_b_${Date.now()}` };
  localBookings.unshift(backup);

  // Sync to localCustomers
  let customer = localCustomers.find(c => c.email.toLowerCase() === data.email.toLowerCase());
  if (!customer) {
    customer = {
      _id: `local_c_${Date.now()}`,
      name: data.customerName,
      email: data.email,
      phone: data.phone,
      bookings: [backup._id]
    };
    localCustomers.push(customer);
  } else {
    customer.bookings.push(backup._id);
  }

  return backup;
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  if (isMongoConnected) {
    try {
      const items = await TestimonialModel.find().lean();
      return items.map((i: any) => ({ ...i, _id: i._id.toString() }));
    } catch {
      return localTestimonials;
    }
  }
  return localTestimonials;
}

// Memory-based categories fallback list
let localCategories = [
  { _id: 'local_c1', name: 'Wedding', description: 'Curated premium service options for elite, royal estate celebrations.' },
  { _id: 'local_c2', name: 'Pre-Wedding', description: 'Styled portraits, lifestyle styling direction, and majestic backdrops.' },
  { _id: 'local_c3', name: 'Birthday', description: 'Modern, high-energy candid snaps of landmarks, jubilees and anniversaries.' },
  { _id: 'local_c4', name: 'Corporate', description: 'Professional leadership workspace panels, ceremonies, summits and PR coverage.' }
];

export async function getCategories(): Promise<any[]> {
  if (isMongoConnected) {
    try {
      const items = await CategoryModel.find().lean();
      return items.map((i: any) => ({ ...i, _id: i._id.toString() }));
    } catch {
      return localCategories;
    }
  }
  return localCategories;
}

export async function updatePortfolioItem(id: string, data: Partial<PortfolioItem>): Promise<PortfolioItem | null> {
  if (isMongoConnected) {
    try {
      const updated = await PortfolioModel.findByIdAndUpdate(id, data, { new: true }).lean();
      if (updated) {
        return { ...updated, _id: updated._id.toString() } as PortfolioItem;
      }
    } catch (err) {
      console.error("⚠️ Mongo edit failed, trying local edit:", err);
    }
  }
  const idx = localPortfolio.findIndex(i => i._id === id);
  if (idx !== -1) {
    localPortfolio[idx] = { ...localPortfolio[idx], ...data };
    return localPortfolio[idx];
  }
  return null;
}

export async function deletePortfolioItem(id: string): Promise<boolean> {
  if (isMongoConnected) {
    try {
      const result = await PortfolioModel.findByIdAndDelete(id);
      if (result) return true;
    } catch (err) {
      console.error("⚠️ Mongo delete failed, trying local delete:", err);
    }
  }
  const idx = localPortfolio.findIndex(i => i._id === id);
  if (idx !== -1) {
    localPortfolio.splice(idx, 1);
    return true;
  }
  return false;
}

export async function updateServiceItem(id: string, data: Partial<ServicePackage>): Promise<ServicePackage | null> {
  if (isMongoConnected) {
    try {
      const updated = await ServiceModel.findByIdAndUpdate(id, data, { new: true }).lean();
      if (updated) {
        return { ...updated, _id: updated._id.toString() } as ServicePackage;
      }
    } catch (err) {
      console.error("⚠️ Mongo service update failed, trying local update:", err);
    }
  }
  const idx = localServices.findIndex(i => i._id === id);
  if (idx !== -1) {
    localServices[idx] = { ...localServices[idx], ...data };
    return localServices[idx];
  }
  return null;
}

export async function deleteServiceItem(id: string): Promise<boolean> {
  if (isMongoConnected) {
    try {
      const result = await ServiceModel.findByIdAndDelete(id);
      if (result) return true;
    } catch (err) {
      console.error("⚠️ Mongo service delete failed, trying local delete:", err);
    }
  }
  const idx = localServices.findIndex(i => i._id === id);
  if (idx !== -1) {
    localServices.splice(idx, 1);
    return true;
  }
  return false;
}

export async function updateBookingItem(id: string, data: Partial<BookingData>): Promise<BookingData | null> {
  if (isMongoConnected) {
    try {
      const updated = await BookingModel.findByIdAndUpdate(id, data, { new: true }).lean();
      if (updated) {
        return {
          ...updated,
          _id: updated._id.toString(),
          createdAt: updated.createdAt?.toISOString() || new Date().toISOString()
        } as BookingData;
      }
    } catch (err) {
      console.error("⚠️ Mongo booking update failed, trying local update:", err);
    }
  }
  const idx = localBookings.findIndex(i => i._id === id);
  if (idx !== -1) {
    localBookings[idx] = { ...localBookings[idx], ...data };
    return localBookings[idx];
  }
  return null;
}

export async function deleteBookingItem(id: string): Promise<boolean> {
  if (isMongoConnected) {
    try {
      const result = await BookingModel.findByIdAndDelete(id);
      if (result) return true;
    } catch (err) {
      console.error("⚠️ Mongo booking delete failed, trying local delete:", err);
    }
  }
  const idx = localBookings.findIndex(i => i._id === id);
  if (idx !== -1) {
    localBookings.splice(idx, 1);
    return true;
  }
  return false;
}

export function isUsingMock(): boolean {
  return !isMongoConnected;
}

// User Authentication Helpers
export async function findUserByEmail(email: string) {
  if (isMongoConnected) {
    try {
      const user = await UserModel.findOne({ email }).lean();
      return user ? { ...user, _id: user._id.toString() } : null;
    } catch (err) {
      console.error("⚠️ Mongo findUserByEmail failed:", err);
    }
  }
  return localUsers.find(u => u.email === email) || null;
}

export async function findUserById(id: string) {
  if (isMongoConnected) {
    try {
      const user = await UserModel.findById(id).lean();
      return user ? { ...user, _id: user._id.toString() } : null;
    } catch (err) {
      console.error("⚠️ Mongo findUserById failed:", err);
    }
  }
  return localUsers.find(u => u._id === id) || null;
}

export async function createUser(userData: any) {
  if (isMongoConnected) {
    try {
      const newUser = new UserModel(userData);
      const saved = await newUser.save();
      return { ...saved.toObject(), _id: saved._id.toString() };
    } catch (err) {
      console.error("⚠️ Mongo createUser failed, trying local:", err);
    }
  }
  const backup = { ...userData, _id: `local_u_${Date.now()}`, createdAt: new Date().toISOString() };
  localUsers.push(backup);
  return backup;
}
