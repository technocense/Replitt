import { type ConsultationRequest } from "@shared/schema";

/**
 * Email notification service for consultation requests
 * In production, this would use a service like Nodemailer, SendGrid, AWS SES, etc.
 * For development, we simulate email sending with console logs
 */
export class EmailService {
  async sendConsultationNotification(consultation: ConsultationRequest): Promise<void> {
    try {
      // In production, replace this with actual email sending logic
      // Example with Nodemailer:
      // await transporter.sendMail({
      //   from: 'no-reply@globalvisa.com',
      //   to: 'admin@globalvisa.com',
      //   subject: `New Consultation Request from ${consultation.name}`,
      //   html: this.buildEmailTemplate(consultation)
      // });

      // For development, we simulate email sending
      console.log('\n[EMAIL] NOTIFICATION SENT TO ADMIN');
      console.log('===================================================');
      console.log(`To: admin@globalvisa.com`);
      console.log(`Subject: New Consultation Request from ${consultation.name}`);
      console.log('---------------------------------------------------');
      console.log(`Name: ${consultation.name}`);
      console.log(`Email: ${consultation.email}`);
      console.log(`Company: ${consultation.company || 'N/A'}`);
      console.log(`Phone: ${consultation.phone}`);
      console.log(`Service Interest: ${consultation.serviceInterest}`);
      console.log(`Message: ${consultation.message || 'N/A'}`);
      console.log(`Submitted at: ${consultation.createdAt.toISOString()}`);
      console.log('===================================================\n');

      // Also send confirmation email to customer
      console.log('[EMAIL] CONFIRMATION SENT TO CUSTOMER');
      console.log('===================================================');
      console.log(`To: ${consultation.email}`);
      console.log(`Subject: Thank you for contacting GlobalVisa`);
      console.log('---------------------------------------------------');
      console.log(`Dear ${consultation.name},`);
      console.log('');
      console.log('Thank you for your consultation request. Our team will review');
      console.log('your inquiry and get back to you within 24 hours.');
      console.log('');
      console.log('Best regards,');
      console.log('GlobalVisa Team');
      console.log('===================================================\n');
    } catch (error) {
      console.error('Failed to send email notification:', error);
      throw new Error('Email notification failed');
    }
  }

  private buildEmailTemplate(consultation: ConsultationRequest): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(to right, #0ea5e9, #06b6d4); color: white; padding: 20px; border-radius: 8px; }
            .content { background: #f9fafb; padding: 20px; margin-top: 20px; border-radius: 8px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #374151; }
            .value { color: #1f2937; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Consultation Request</h1>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">Name:</div>
                <div class="value">${consultation.name}</div>
              </div>
              <div class="field">
                <div class="label">Email:</div>
                <div class="value">${consultation.email}</div>
              </div>
              <div class="field">
                <div class="label">Company:</div>
                <div class="value">${consultation.company || 'N/A'}</div>
              </div>
              <div class="field">
                <div class="label">Phone:</div>
                <div class="value">${consultation.phone}</div>
              </div>
              <div class="field">
                <div class="label">Service Interest:</div>
                <div class="value">${consultation.serviceInterest}</div>
              </div>
              <div class="field">
                <div class="label">Message:</div>
                <div class="value">${consultation.message || 'N/A'}</div>
              </div>
              <div class="field">
                <div class="label">Submitted at:</div>
                <div class="value">${consultation.createdAt.toISOString()}</div>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;
  }
}

export const emailService = new EmailService();
