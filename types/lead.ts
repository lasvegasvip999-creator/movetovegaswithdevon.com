export interface LeadPayload {
  fullName: string;
  email: string;
  phone: string;
  campaign?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  utmTerm?: string | null;
  /** Honeypot field — real visitors never fill this in. */
  company?: string;
  /** Timestamp (ms) the form was rendered, used for a minimum-fill-time spam check. */
  formRenderedAt?: number;
}

export interface LeadRecord {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  source: string;
  campaign: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  utm_term: string | null;
  created_at: string;
}
