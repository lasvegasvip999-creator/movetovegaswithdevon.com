import { z } from 'zod';

// Accepts US-style numbers with optional country code, spaces, dashes,
// dots, or parentheses. Requires 10 significant digits.
const PHONE_REGEX = /^\+?1?[\s.-]?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;

export const leadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(120, 'Name is too long.')
    .regex(/^[a-zA-Z\s'.\-À-ÿ]+$/, 'Please enter a valid name.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(254),
  phone: z
    .string()
    .trim()
    .regex(PHONE_REGEX, 'Please enter a valid phone number.'),
  campaign: z.string().trim().max(120).optional().nullable(),
  utmSource: z.string().trim().max(120).optional().nullable(),
  utmMedium: z.string().trim().max(120).optional().nullable(),
  utmCampaign: z.string().trim().max(120).optional().nullable(),
  utmContent: z.string().trim().max(120).optional().nullable(),
  utmTerm: z.string().trim().max(120).optional().nullable(),
  // Honeypot: must arrive empty.
  company: z.string().max(0).optional().or(z.literal('')),
  formRenderedAt: z.number().optional(),
});

export type ValidatedLead = z.infer<typeof leadSchema>;

/** Normalizes a validated phone number to (XXX) XXX-XXXX for storage/display. */
export function formatPhoneForStorage(raw: string): string {
  const digits = raw.replace(/\D/g, '').replace(/^1/, '').slice(0, 10);
  if (digits.length !== 10) return raw.trim();
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}
