/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Define ESModule-compatible dirname if not bundled as CommonJS
let __filenameVar = '';
let __dirnameVar = '';
try {
  __filenameVar = fileURLToPath(import.meta.url);
  __dirnameVar = path.dirname(__filenameVar);
} catch (e) {
  __filenameVar = __filename;
  __dirnameVar = __dirname;
}

// 1. Logging Helper
function logEmailEvent(event: 'Email Sent' | 'Email Failed' | 'SMTP Connected' | 'SMTP Error', detail: string) {
  const timestamp = new Date().toISOString();
  console.log(`✉️ [EMAIL SYSTEM] ${timestamp} - [${event}] ${detail}`);
}

// 2. Fetch Environment Variables
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587');
const SMTP_USER = process.env.SMTP_USER || 'abhinavettikala@gmail.com';
const SMTP_PASS = process.env.SMTP_PASS || '';
const CONTACT_RECEIVER_EMAIL = process.env.CONTACT_RECEIVER_EMAIL || 'abhinavettikala@gmail.com';

// 3. Create Nodemailer SMTP Transporter
let transporter: nodemailer.Transporter | null = null;
let isSmtpConfigured = false;

if (SMTP_USER && SMTP_PASS) {
  try {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465, // True for 465, false for 587
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS
      },
      tls: {
        rejectUnauthorized: false // Avoid SSL handshake rejection errors
      },
      family: 4 // Force IPv4 resolution to prevent ENETUNREACH on IPv6 networks like Render
    } as any);
    isSmtpConfigured = true;
  } catch (err: any) {
    logEmailEvent('SMTP Error', `Failed to create Nodemailer transporter: ${err.message}`);
  }
} else {
  console.log("ℹ️ [SiriServer] SMTP credentials not fully provided. Running in high-fidelity mock/console mode.");
}

// 4. Startup Verification Function
export async function verifySmtpConnection(): Promise<boolean> {
  if (!transporter || !isSmtpConfigured) {
    console.warn("⚠️ [SiriServer] SMTP Transporter not fully configured. Keeping server running with custom log fallback.");
    return false;
  }

  return new Promise((resolve) => {
    transporter!.verify((error, success) => {
      if (error) {
        logEmailEvent('SMTP Error', `Verification failed: ${error.message}`);
        console.log("✗ SMTP Connection Failed. Falling back to high-fidelity mock mode.");
        isSmtpConfigured = false;
        resolve(false);
      } else {
        logEmailEvent('SMTP Connected', `SMTP Handshake established successfully with ${SMTP_HOST}`);
        console.log("✓ SMTP Connected Successfully");
        resolve(true);
      }
    });
  });
}

// 4.1 Export SMTP configurations status
export function getSmtpStatus() {
  return {
    configured: isSmtpConfigured,
    host: SMTP_HOST,
    port: SMTP_PORT,
    user: SMTP_USER,
    receiver: CONTACT_RECEIVER_EMAIL,
    hasPass: !!SMTP_PASS
  };
}

// 5. High-Fidelity Resilient File Template Loader
function loadTemplate(filename: string, fallbackContent: string): string {
  const pathsToTry = [
    path.join(process.cwd(), 'server', 'templates', filename),
    path.join(__dirnameVar, '..', 'templates', filename),
    path.join(__dirnameVar, 'templates', filename),
    path.join(process.cwd(), 'templates', filename)
  ];

  for (const p of pathsToTry) {
    try {
      if (fs.existsSync(p)) {
        const content = fs.readFileSync(p, 'utf8');
        if (content && content.trim().length > 0) {
          return content;
        }
      }
    } catch (e) {
      // silence error and test alternative paths
    }
  }

  return fallbackContent;
}

// 6. Inline HTML templates as fallback constants for double reassurance
const FALLBACK_STUDIO_HTML = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="font-family:sans-serif; background:#f9f9f9; padding:20px; color:#333;"><div style="max-width:600px; margin:0 auto; background:#fff; border-top:4px solid #D4AF37; padding:30px; border-radius:8px; border:1px solid #ddd;"><h2>New Booking Inquiry Received</h2><hr style="border:0; border-top:1px solid #eee; margin:20px 0;"><table style="width:100%; border-collapse:collapse;"><tr><td style="padding:8px 0; color:#666;">Customer Name:</td><td style="padding:8px 0; font-weight:bold; text-align:right;">{{customerName}}</td></tr><tr><td style="padding:8px 0; color:#666;">Email:</td><td style="padding:8px 0; font-weight:bold; text-align:right;">{{email}}</td></tr><tr><td style="padding:8px 0; color:#666;">Phone:</td><td style="padding:8px 0; font-weight:bold; text-align:right;">{{phone}}</td></tr><tr><td style="padding:8px 0; color:#666;">Event Type:</td><td style="padding:8px 0; font-weight:bold; text-align:right;">{{eventType}}</td></tr><tr><td style="padding:8px 0; color:#666;">Event Date:</td><td style="padding:8px 0; font-weight:bold; text-align:right; color:#D4AF37;">{{eventDate}}</td></tr><tr><td style="padding:8px 0; color:#666;">Venue:</td><td style="padding:8px 0; font-weight:bold; text-align:right;">{{venue}}</td></tr></table><h3 style="margin-top:30px; border-bottom:1px solid #eee; padding-bottom:8px;">Selected Packages</h3><table style="width:100%; border-collapse:collapse;">{{selectedServices}}<tr style="font-weight:bold; font-size:16px;"><td>Total Quote Price</td><td style="text-align:right; color:#D4AF37;">\${{totalAmount}}</td></tr></table>{{notesSection}}<div style="text-align:center; margin-top:30px;"><a href="{{appUrl}}" style="background:#1F2937; color:#fff; padding:12px 24px; text-decoration:none; border-radius:4px; font-weight:bold;">Manage Bookings</a></div></div></body></html>`;

const FALLBACK_CUSTOMER_HTML = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="font-family:sans-serif; background:#f9f9f9; padding:20px; color:#333;"><div style="max-width:600px; margin:0 auto; background:#fff; border-top:4px solid #D4AF37; padding:30px; border-radius:8px; border:1px solid #ddd;"><div style="text-align:center;"><h2>SIRI PHOTOGRAPHY</h2><h4 style="color:#D4AF37; margin:0 0 20px 0;">Booking Request Received</h4></div><p>Dear {{customerName}}, thank you for choosing Siri Photography. We have received your booking request, and our creative team is already reviewing calendar configurations.</p><div style="background:#FCFBF9; padding:20px; border:1px solid #F5F1E8; margin:25px 0; border-radius:6px;"><h3>My Reservaton Details</h3><tr style="height:10px;"></tr><table style="width:100%"><tr><td>Date:</td><td style="text-align:right; font-weight:bold; color:#D4AF37;">{{eventDate}}</td></tr><tr><td>Occasion:</td><td style="text-align:right; font-weight:bold;">{{eventType}}</td></tr><tr><td>Venue:</td><td style="text-align:right;">{{venue}}</td></tr></table><h3 style="border-top:1px solid #EEE; padding-top:10px; margin-top:20px;">Financial Quote</h3><table style="width:100%;">{{selectedServices}}<tr style="font-weight:bold; font-size:15px;"><td>Estimated Total Code</td><td style="text-align:right; color:#D4AF37;">\${{totalAmount}}</td></tr></table></div><p style="text-align:center; color:#666; font-size:13px;">Our team will contact you via phone or email shortly to finalize your visual layout parameters!</p></div></body></html>`;

// 7. Render Service List for Emails
function renderSelectedServicesHtml(services: any[]): string {
  if (!services || !Array.isArray(services) || services.length === 0) {
    return `
      <tr>
        <td style="padding: 10px 0; font-size: 14px; color: #1F2937;">No custom packages listed</td>
        <td style="padding: 10px 0; text-align: right; font-size: 14px; color: #1F2937;">$0</td>
      </tr>
    `;
  }

  return services.map(srv => `
    <tr style="border-bottom: 1px solid #F3F4F6;">
      <td style="padding: 12px 0; font-size: 14px; color: #1F2937;">
        <strong>${srv.packageName || srv.name || 'Core Photography Block'}</strong><br/>
        <span style="font-size: 11px; color: #9CA3AF;">${srv.notes || 'Fine-art signature color profiles included'}</span>
      </td>
      <td style="padding: 12px 0; text-align: right; font-size: 14px; color: #1F2937; font-weight: 500;">
        $${(srv.price || 0).toLocaleString()}
      </td>
    </tr>
  `).join('');
}

// 8. Reusable function to send booking notification to Studio Coordinator
export async function sendBookingNotification(booking: any): Promise<boolean> {
  const customerName = booking.customerName || 'Premium Client';
  const phone = booking.phone || 'N/A';
  const email = booking.email || 'N/A';
  const eventType = booking.eventType || 'Custom Session';
  const eventDate = booking.eventDate || 'TBD';
  const venue = booking.venue || 'To Be Nominated';
  const totalAmount = (booking.totalAmount || 0).toLocaleString();
  const notes = booking.notes || booking.requirements || '';

  // Render Services table rows
  const selectedServicesHtml = renderSelectedServicesHtml(booking.selectedServices);

  // Notes section conditional rendering
  const notesSectionHtml = notes ? `
    <div class="notes-box">
      <p>Special Notes / Custom Requirements</p>
      <div>${notes}</div>
    </div>
  ` : '';

  // Load and populate template
  let htmlBody = loadTemplate('bookingNotification.html', FALLBACK_STUDIO_HTML);
  htmlBody = htmlBody
    .replace(/\{\{customerName\}\}/g, customerName)
    .replace(/\{\{phone\}\}/g, phone)
    .replace(/\{\{email\}\}/g, email)
    .replace(/\{\{eventType\}\}/g, eventType)
    .replace(/\{\{eventDate\}\}/g, eventDate)
    .replace(/\{\{venue\}\}/g, venue)
    .replace(/\{\{selectedServices\}\}/g, selectedServicesHtml)
    .replace(/\{\{totalAmount\}\}/g, totalAmount)
    .replace(/\{\{notesSection\}\}/g, notesSectionHtml)
    .replace(/\{\{appUrl\}\}/g, process.env.APP_URL || 'https://ai.studio/build');

  if (isSmtpConfigured && transporter) {
    try {
      await transporter.sendMail({
        from: `"Siri Studio Desk" <${SMTP_USER}>`,
        to: CONTACT_RECEIVER_EMAIL,
        subject: `New Booking Inquiry Received: ${customerName} - ${eventType}`,
        html: htmlBody,
        replyTo: email
      });
      logEmailEvent('Email Sent', `Notification alert successfully sent to ${CONTACT_RECEIVER_EMAIL}`);
      return true;
    } catch (err: any) {
      logEmailEvent('Email Failed', `Notification alert failed to dispatch to ${CONTACT_RECEIVER_EMAIL}: ${err.message}`);
      return false;
    }
  } else {
    // console log fallback simulation
    console.log("================================================================================");
    console.log(`📡 [CONSOLE MAIL DISPATCH] Studio Coordinator Notification`);
    console.log(`   TO: ${CONTACT_RECEIVER_EMAIL}`);
    console.log(`   SUBJECT: New Booking Inquiry Received: ${customerName} - ${eventType}`);
    console.log(`   BODY PREVIEW: Ref No. ${booking._id || 'Pending'}`);
    console.log("================================================================================");
    logEmailEvent('Email Sent', `Console simulation sent to ${CONTACT_RECEIVER_EMAIL}`);
    return true;
  }
}

// 9. Reusable function to send booking confirmation to Customer
export async function sendCustomerConfirmation(booking: any): Promise<boolean> {
  const customerName = booking.customerName || 'Valued Guest';
  const email = booking.email || '';
  const eventType = booking.eventType || 'Custom Session';
  const eventDate = booking.eventDate || 'Selected Date';
  const venue = booking.venue || 'To Be Nominated';
  const totalAmount = (booking.totalAmount || 0).toLocaleString();

  if (!email) {
    logEmailEvent('Email Failed', 'Cannot dispatch confirmation email without recipient destination.');
    return false;
  }

  // Render Services table rows
  const selectedServicesHtml = renderSelectedServicesHtml(booking.selectedServices);

  // Load and populate template
  let htmlBody = loadTemplate('customerConfirmation.html', FALLBACK_CUSTOMER_HTML);
  htmlBody = htmlBody
    .replace(/\{\{customerName\}\}/g, customerName)
    .replace(/\{\{eventType\}\}/g, eventType)
    .replace(/\{\{eventDate\}\}/g, eventDate)
    .replace(/\{\{venue\}\}/g, venue)
    .replace(/\{\{selectedServices\}\}/g, selectedServicesHtml)
    .replace(/\{\{totalAmount\}\}/g, totalAmount);

  if (isSmtpConfigured && transporter) {
    try {
      await transporter.sendMail({
        from: `"Siri Photography" <${SMTP_USER}>`,
        to: email,
        subject: `Booking Request Received - Siri Photography`,
        html: htmlBody
      });
      logEmailEvent('Email Sent', `Confirmation message successfully dispatched to ${email}`);
      return true;
    } catch (err: any) {
      logEmailEvent('Email Failed', `Confirmation message failed to list destination ${email}: ${err.message}`);
      return false;
    }
  } else {
    // console log fallback simulation
    console.log("================================================================================");
    console.log(`📡 [CONSOLE MAIL DISPATCH] Customer Reservation Confirmation`);
    console.log(`   TO: ${email}`);
    console.log(`   SUBJECT: Booking Request Received - Siri Photography`);
    console.log(`   BODY PREVIEW: Dear ${customerName}, registered for ${eventDate}`);
    console.log("================================================================================");
    logEmailEvent('Email Sent', `Console confirmation code simulated to customer ${email}`);
    return true;
  }
}

// 10. Status Update Notification functions
async function sendCustomerStatusEmail(booking: any, status: 'Accepted' | 'Rejected' | 'Completed'): Promise<boolean> {
  const customerName = booking.customerName || 'Valued Guest';
  const email = booking.email || '';
  const eventDate = booking.eventDate || 'Selected Date';
  
  if (!email) {
    logEmailEvent('Email Failed', 'Cannot dispatch status email without recipient destination.');
    return false;
  }

  let statusMessage = '';
  let color = '#D4AF37'; // Gold
  let subject = '';

  if (status === 'Accepted') {
    statusMessage = 'Great news! Your booking request has been formally accepted. We are thrilled to cover your upcoming event.';
    color = '#10B981'; // Green
    subject = 'Booking Accepted - Siri Photography';
  } else if (status === 'Rejected') {
    statusMessage = 'Unfortunately, we are unable to accept your booking request at this time due to calendar availability or scheduling conflicts.';
    color = '#EF4444'; // Red
    subject = 'Booking Update - Siri Photography';
  } else if (status === 'Completed') {
    statusMessage = 'Your event coverage is officially completed! It was an honor to document your moments. Final media processing is underway.';
    color = '#3B82F6'; // Blue
    subject = 'Event Completed - Siri Photography';
  }

  let htmlBody = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="font-family:sans-serif; background:#f9f9f9; padding:20px; color:#333;"><div style="max-width:600px; margin:0 auto; background:#fff; border-top:4px solid ${color}; padding:30px; border-radius:8px; border:1px solid #ddd;"><div style="text-align:center;"><h2>SIRI PHOTOGRAPHY</h2><h4 style="color:${color}; margin:0 0 20px 0;">Booking Status: ${status}</h4></div><p>Dear ${customerName},</p><p>${statusMessage}</p><p><strong>Event Date:</strong> ${eventDate}</p><p style="text-align:center; color:#666; font-size:13px; margin-top:30px;">Thank you for considering Siri Photography.</p></div></body></html>`;

  if (isSmtpConfigured && transporter) {
    try {
      await transporter.sendMail({
        from: `"Siri Photography" <${SMTP_USER}>`,
        to: email,
        subject: subject,
        html: htmlBody
      });
      logEmailEvent('Email Sent', `Status update (${status}) successfully dispatched to ${email}`);
      return true;
    } catch (err: any) {
      logEmailEvent('Email Failed', `Status update (${status}) failed to dispatch to ${email}: ${err.message}`);
      return false;
    }
  } else {
    console.log("================================================================================");
    console.log(`📡 [CONSOLE MAIL DISPATCH] Customer Status Update: ${status}`);
    console.log(`   TO: ${email}`);
    console.log(`   SUBJECT: ${subject}`);
    console.log(`   BODY PREVIEW: Dear ${customerName}, ${statusMessage}`);
    console.log("================================================================================");
    logEmailEvent('Email Sent', `Console status update (${status}) simulated to customer ${email}`);
    return true;
  }
}

export async function sendBookingAccepted(booking: any) {
  return sendCustomerStatusEmail(booking, 'Accepted');
}

export async function sendBookingRejected(booking: any) {
  return sendCustomerStatusEmail(booking, 'Rejected');
}

export async function sendBookingCompleted(booking: any) {
  return sendCustomerStatusEmail(booking, 'Completed');
}
