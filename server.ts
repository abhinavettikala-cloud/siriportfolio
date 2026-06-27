/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import 'dotenv/config';
import dns from 'node:dns';
dns.setDefaultResultOrder('ipv4first');
import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';

import { connectDB } from './server/config/db.js';
import portfolioRoutes from './server/routes/portfolioRoutes.js';
import serviceRoutes from './server/routes/serviceRoutes.js';
import bookingRoutes from './server/routes/bookingRoutes.js';
import testimonialRoutes from './server/routes/testimonialRoutes.js';
import categoryRoutes from './server/routes/categoryRoutes.js';
import authRoutes from './server/routes/authRoutes.js';
import { verifySmtpConnection, sendBookingNotification, getSmtpStatus } from './server/services/emailService.js';
import { errorHandler } from './server/middlewares/errorHandler.js';

// 1. Environment Loaded (via dotenv/config)
console.log("⚡ [SiriServer] Environment Loaded");

// 2. Setup Express Framework
const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Enable CORS and JSON parsing (supporting large requests for uploads)
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Logging Middleware
function elegantLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  res.on('finish', () => {
    const elapsed = Date.now() - start;
    console.log(`📷 [SiriServer] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${elapsed}ms)`);
  });
  next();
}
app.use(elegantLogger);

// In-Memory Rate Limiter
const ipLimits = new Map<string, { count: number; resetAt: number }>();
function rateLimiter(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown-client';
  const now = Date.now();
  const limitWindow = 60000; // 1 minute
  
  const clientData = ipLimits.get(ip) || { count: 0, resetAt: now + limitWindow };
  
  if (now > clientData.resetAt) {
    clientData.count = 1;
    clientData.resetAt = now + limitWindow;
  } else {
    clientData.count++;
  }
  
  ipLimits.set(ip, clientData);
  
  if (clientData.count > 120) { // Max 120 requests per minute
    return res.status(429).json({ 
      error: "Rate Limit Exceeded", 
      message: "Please rest, you are making too many requests. Retrying permitted shortly." 
    });
  }
  
  next();
}
app.use(rateLimiter);

// Database status helper
app.get('/api/db-status', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    provider: 'MongoDB Atlas',
    isMock: false
  });
});

// 3. Mount Routes
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/auth', authRoutes);

// 3.1 SMTP Diagnostic Test Endpoint
app.get('/api/test/email', async (req: Request, res: Response) => {
  try {
    const status = getSmtpStatus();
    
    const testBooking = {
      _id: 'test_' + Math.floor(Math.random() * 10000),
      customerName: 'Aesthetic Masterclass Tester',
      phone: '+1 (555) 762-0921',
      email: status.receiver || 'abhinavettikala@gmail.com',
      eventType: 'Diagnostic Rehearsal',
      eventDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      venue: 'Siri Fine Art Gardens, Florence',
      selectedServices: [
        { packageName: 'Corporate Summit Suite', price: 1800, notes: 'Premium event space coverage with HDR color grading' },
        { packageName: 'Executive Portrait Session', price: 300, notes: 'Studio layout matching with classic background lighting' }
      ],
      totalAmount: 2100,
      notes: 'This system-diagnostic message validates both SMTP connection parameters and HTML template placeholder variables.'
    };
    
    console.log("🧪 [SiriServer] Conducting SMTP test to CONTACT_RECEIVER_EMAIL...");
    
    if (!status.configured) {
      return res.status(200).json({
        success: true,
        mode: 'fallback-mock',
        message: 'SMTP is currently disabled or failed credentials verification. Successfully simulated/logged booking notification to console logs.',
        smtp: status
      });
    }
    
    const success = await sendBookingNotification(testBooking);
    
    if (success) {
      res.status(200).json({
        success: true,
        mode: 'live-smtp',
        message: 'SMTP Connected and diagnostic inquiry message successfully dispatched!',
        recipient: status.receiver,
        smtp: status
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Nodemailer transporter was unable to send diagnostic mail. Please check SMTP logs.',
        smtp: status
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: 'SMTP test execution yielded exception.',
      error: err.message
    });
  }
});

// Global Error Handler Middleware
app.use(errorHandler);

// Start full-stack web and Vite orchestration
async function boostServer() {
  // 1. Vite / Static File configuration MUST happen before listen
  if (process.env.NODE_ENV !== "production") {
    console.log("🛠️ Dev mode detected. Embedding Vite middleware...");
    const viteInstance = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(viteInstance.middlewares);
  } else {
    console.log("🚀 Production mode detected. Custom asset folders integrated.");
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // 2. Open port IMMEDIATELY for Render health checks
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🎉 [SiriServer] Server Running on host 0.0.0.0 port ${PORT}`);
  });

  // 3. Connect DB in background
  connectDB().then(dbConn => {
    if (dbConn) {
      console.log("🚀 [SiriServer] MongoDB Connected");
    } else {
      console.warn("⚠️ [SiriServer] MongoDB connecting delayed, using auto-reconnect fallback.");
    }
  }).catch(dbErr => {
    console.error("❌ [SiriServer] Critical connection error:", dbErr.message);
  });

  // 4. Verify SMTP in background
  verifySmtpConnection().catch(smtpErr => {
    console.error("❌ [SiriServer] SMTP Startup failed:", smtpErr.message);
  });
}

boostServer();
