'use server';
/**
 * @fileOverview A flow for handling contact form submissions.
 * 
 * - sendMessage - A function that handles the contact form submission.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { ContactFormInputSchema, type ContactFormInput } from '@/ai/schema/contact-us-schema';

export async function sendMessage(input: ContactFormInput): Promise<void> {
  return contactUsFlow(input);
}

const contactUsFlow = ai.defineFlow(
  {
    name: 'contactUsFlow',
    inputSchema: ContactFormInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    // In a real application, you would integrate an email service here
    // to send the message to the store owner.
    // For now, we will just log the message to the console.
    console.log('New contact form submission:');
    console.log('Name:', input.name);
    console.log('Email:', input.email);
    console.log('Message:', input.message);
    
    // You can add your email sending logic here, for example using a service
    // like Nodemailer, SendGrid, or Mailgun.
  }
);
