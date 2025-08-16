import { z } from 'zod';

/**
 * @fileoverview Defines the schema for the contact form.
 * 
 * - ContactFormInputSchema - The Zod schema for contact form input.
 * - ContactFormInput - The TypeScript type for the contact form input.
 */

export const ContactFormInputSchema = z.object({
  name: z.string().describe('The name of the person sending the message.'),
  email: z.string().email().describe('The email address of the person.'),
  message: z.string().describe('The message content.'),
});
export type ContactFormInput = z.infer<typeof ContactFormInputSchema>;
