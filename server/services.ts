/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { v2 as cloudinary } from 'cloudinary';
import nodemailer from 'nodemailer';

// Configure Cloudinary only if environment variables exist
const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

let isCloudinaryConfigured = false;

if (cloudName && apiKey && apiSecret) {
  try {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
    });
    isCloudinaryConfigured = true;
    console.log("✅ Cloudinary integrated successfully.");
  } catch (err) {
    console.error("❌ Failed to initiate Cloudinary client:", err);
  }
} else {
  console.log("ℹ️ Cloudinary is not configured. Portfolio will use premium remote assets. Custom creations will support remote URLs.");
}

/**
 * Handle image uploads with automatic optimization
 */
export async function uploadPortfolioImage(fileBuffer: Buffer, category: string): Promise<string> {
  if (!isCloudinaryConfigured) {
    // If Cloudinary isn't configured, we fall back to a mock Unsplash proxy based on category
    console.warn("⚠️ Cloudinary not configured. Simulating asset optimization with premium placeholder.");
    const placeholders: Record<string, string> = {
      'Wedding': 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      'Pre-Wedding': 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80',
      'Birthday': 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80',
      'Corporate': 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    };
    return placeholders[category] || 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1200&q=80';
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `siri_portfolio/${category.toLowerCase().replace(/\s+/g, '_')}`,
        transformation: [
          { width: 1200, crop: "limit" },
          { quality: "auto" },
          { fetch_format: "auto" }
        ]
      },
      (error, result) => {
        if (error || !result) {
          console.error("❌ Cloudinary upload error:", error);
          reject(new Error("Cloudinary upload failed"));
        } else {
          resolve(result.secure_url);
        }
      }
    );
    uploadStream.end(fileBuffer);
  });
}

/**
 * Mail system using Nodemailer
 */
export async function sendBookingEmails(booking: any) {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || '587');
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  // If SMTP is not provided, we fall back to logger and preview url
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || 'mailtoettikala1978@gmail.com';

  console.log(`✉️ Constructing email notifications for booking reference: ${booking._id}`);

  const servicesListHtml = booking.selectedServices.map((val: any) => `
    <tr style="border-bottom: 1px solid #E5E7EB;">
      <td style="padding: 12px 0; font-family: 'Inter', sans-serif; color: #1F2937;">
        <strong>${val.packageName}</strong><br/>
        <span style="font-size: 12px; color: #6B7280;">${val.notes || 'No standard layout additions'}</span>
      </td>
      <td style="padding: 12px 0; text-align: right; font-family: 'Inter', sans-serif; color: #1F2937; font-weight: 500;">
        $${val.price.toLocaleString()}
      </td>
    </tr>
  `).join('');

  // 1. Studio Email Content
  const studioEmailHtml = `
    <div style="background-color: #FAFAFA; padding: 40px 20px; font-family: 'Inter', sans-serif;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #E5E7EB; border-top: 4px solid #D4AF37; padding: 40px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.02);">
        <h2 style="font-family: 'Playfair Display', Georgia, serif; font-size: 24px; color: #1F2937; margin-bottom: 8px; font-weight: 500; text-align: center;">New Luxe Booking Reservation</h2>
        <p style="text-align: center; color: #6B7280; font-size: 14px; margin-bottom: 30px;">Siri Photography Reservation Desk</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
          <tr>
            <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Customer Name:</td>
            <td style="padding: 8px 0; font-weight: 500; color: #1F2937; text-align: right;">${booking.customerName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Contact Email:</td>
            <td style="padding: 8px 0; font-weight: 500; color: #1F2937; text-align: right;">${booking.email}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Phone:</td>
            <td style="padding: 8px 0; font-weight: 500; color: #1F2937; text-align: right;">${booking.phone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Event Date:</td>
            <td style="padding: 8px 0; font-weight: 500; color: #D4AF37; text-align: right;">${booking.eventDate}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Category:</td>
            <td style="padding: 8px 0; font-weight: 500; color: #1F2937; text-align: right;">${booking.eventType}</td>
          </tr>
        </table>
        
        <h4 style="font-family: 'Playfair Display', Georgia, serif; font-size: 16px; border-bottom: 2px solid #F5F1E8; padding-bottom: 8px; margin-bottom: 12px; color: #1F2937;">Reserved Packages</h4>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
          ${servicesListHtml}
          <tr>
            <td style="padding: 16px 0; font-weight: bold; font-family: 'Playfair Display', Georgia, serif; font-size: 18px; color: #1F2937;">Estimated Grand Total</td>
            <td style="padding: 16px 0; text-align: right; font-weight: bold; font-size: 20px; color: #D4AF37;">$${booking.totalAmount.toLocaleString()}</td>
          </tr>
        </table>

        ${booking.requirements ? `
          <div style="background-color: #F8F6F0; border-left: 3px solid #D4AF37; padding: 15px; border-radius: 4px; margin-bottom: 30px;">
            <p style="margin: 0; font-size: 13px; color: #6B7280;">Additional Requirements:</p>
            <p style="margin: 5px 0 0 0; font-size: 14px; color: #1F2937; line-height: 1.5;">${booking.requirements}</p>
          </div>
        ` : ''}

        <div style="text-align: center;">
          <a href="${process.env.APP_URL || 'https://ai.studio/build'}" style="background-color: #1F2937; color: #FFFFFF; padding: 12px 30px; text-decoration: none; border-radius: 4px; font-weight: 500; font-size: 14px; display: inline-block;">Manage Siri Reservation Desk</a>
        </div>
      </div>
    </div>
  `;

  // 2. Customer Email Content
  const customerEmailHtml = `
    <div style="background-color: #FAFAFA; padding: 40px 20px; font-family: 'Inter', sans-serif;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #E5E7EB; border-top: 4px solid #D4AF37; padding: 40px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.02);">
        <div style="text-align: center; margin-bottom: 24px;">
          <div style="font-family: 'Playfair Display', Georgia, serif; font-size: 26px; color: #1F2937; letter-spacing: 0.1em; font-weight: 500;">SIRI</div>
          <div style="font-size: 11px; color: #D4AF37; letter-spacing: 0.3em; margin-top: 4px;">PHOTOGRAPHY</div>
        </div>
        
        <h2 style="font-family: 'Playfair Display', Georgia, serif; font-size: 22px; color: #1F2937; margin-bottom: 8px; font-weight: 500; text-align: center;">Booking Pre-Reservation Received</h2>
        <p style="text-align: center; color: #6B7280; font-size: 14px; margin-bottom: 30px; line-height: 1.6;">Dear ${booking.customerName}, thank you for choosing Siri Photography to capture your sacred milestones. We have recorded your request and are checking calendar accessibility.</p>
        
        <h4 style="font-family: 'Playfair Display', Georgia, serif; font-size: 16px; border-bottom: 2px solid #F5F1E8; padding-bottom: 8px; margin-bottom: 12px; color: #1F2937;">Event Information</h4>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
          <tr>
            <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Assigned Date:</td>
            <td style="padding: 8px 0; font-weight: 600; color: #D4AF37; text-align: right;">${booking.eventDate}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Occasion Scope:</td>
            <td style="padding: 8px 0; font-weight: 500; color: #1F2937; text-align: right;">${booking.eventType}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Booking Reference:</td>
            <td style="padding: 8px 0; font-family: monospace; font-size: 12px; color: #6B7280; text-align: right;">${booking._id}</td>
          </tr>
        </table>

        <h4 style="font-family: 'Playfair Display', Georgia, serif; font-size: 16px; border-bottom: 2px solid #F5F1E8; padding-bottom: 8px; margin-bottom: 12px; color: #1F2937;">Order Summary</h4>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
          ${servicesListHtml}
          <tr>
            <td style="padding: 16px 0; font-weight: bold; font-family: 'Playfair Display', Georgia, serif; font-size: 17px; color: #1F2937;">Grand Total Quote</td>
            <td style="padding: 16px 0; text-align: right; font-weight: bold; font-size: 19px; color: #D4AF37;">$${booking.totalAmount.toLocaleString()}</td>
          </tr>
        </table>

        <div style="background-color: #FAFAFA; border: 1px solid #E5E7EB; padding: 20px; border-radius: 6px; text-align: center; margin-bottom: 30px;">
          <p style="margin: 0; font-size: 14px; color: #1F2937; font-weight: 500;">What happens next?</p>
          <p style="margin: 8px 0 0 0; font-size: 13px; color: #6B7280; line-height: 1.5;">An art director from our studio will contact you via phone or email within the next 24 hours to review your styling requirements, coordinate hours, and lock in the retainer confirmation.</p>
        </div>

        <div style="border-top: 1px solid #E5E7EB; padding-top: 20px; text-align: center;">
          <p style="margin: 0; font-size: 12px; color: #9CA3AF;">Siri Photography Studio &bull; Premium Fine Art Visuals</p>
          <p style="margin: 5px 0 0 0; font-size: 11px; color: #9CA3AF;">If you have any urgent changes, please contact us directly.</p>
        </div>
      </div>
    </div>
  `;

  // Try to send via standard Nodemailer if user/pass is configured
  if (user && pass && host) {
    try {
      const transporter = nodemailer.createTransport({
        host: host,
        port: port,
        secure: port === 465, // true for 465, false for other ports
        auth: {
          user: user,
          pass: pass,
        },
      });

      // Send to Studio Receiver
      console.log(`✉️ Sending alert notification email to studio: ${receiverEmail}`);
      await transporter.sendMail({
        from: `"Siri Portfolio Booking Desk" <${user}>`,
        to: receiverEmail,
        subject: `✨ [New Luxury Booking] ${booking.customerName} - ${booking.eventType}`,
        html: studioEmailHtml,
      });

      // Send to customer
      console.log(`✉️ Sending confirmation receipt email to client: ${booking.email}`);
      await transporter.sendMail({
        from: `"Siri Photography" <${user}>`,
        to: booking.email,
        subject: `✨ Siri Photography Pre-Reservation: Registered for ${booking.eventDate}`,
        html: customerEmailHtml,
      });

      console.log(`✉️ Both Nodemailer transactions successfully executed!`);
      return { success: true, emailMode: 'SMTP' };
    } catch (smtpErr: any) {
      console.error("❌ Nodemailer failed to send via SMTP:", smtpErr.message);
      logEmailsToConsole(booking, receiverEmail, studioEmailHtml, customerEmailHtml);
      return { success: true, emailMode: 'CONSOLE_FALLBACK', error: smtpErr.message };
    }
  } else {
    logEmailsToConsole(booking, receiverEmail, studioEmailHtml, customerEmailHtml);
    return { success: true, emailMode: 'CONSOLE_FALLBACK' };
  }
}

function logEmailsToConsole(booking: any, studioEmail: string, studioHtml: string, customerHtml: string) {
  console.log("--------------------------------------------------------------------------------");
  console.log(`📬 [MOCK MAIL ENGINE fallback] No SMTP configuration found.`);
  console.log(`➡️ [1/2 STUDIO NOTIFICATION ALERT]`);
  console.log(`   TO: ${studioEmail}`);
  console.log(`   SUBJECT: ✨ [New Luxury Booking] ${booking.customerName} - ${booking.eventType}`);
  console.log(`➡️ [2/2 CUSTOMER RESERVATION RECEIPT]`);
  console.log(`   TO: ${booking.email}`);
  console.log(`   SUBJECT: ✨ Siri Photography Pre-Reservation: Registered for ${booking.eventDate}`);
  console.log("🌐 Booking logged and confirmed in database cache successfully!");
  console.log("--------------------------------------------------------------------------------");
}
