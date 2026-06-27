/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import mongoose from 'mongoose';
import { connectToDatabase } from '../db.js';

/**
 * Connect to MongoDB Atlas with auto-reconnect configurations
 */
export async function connectDB(): Promise<typeof mongoose | null> {
  const connected = await connectToDatabase();
  if (connected) {
    return mongoose;
  }
  return null;
}

// Register connection listeners for robustness & auto reconnect support
mongoose.connection.on('disconnected', () => {
  console.warn('⚠️ MongoDB connection lost. Attempting to reconnect...');
});

mongoose.connection.on('reconnected', () => {
  console.log('✅ MongoDB connection successfully re-established.');
});

mongoose.connection.on('error', (err) => {
  console.error(`❌ MongoDB Runtime Error: ${err.message}`);
});
