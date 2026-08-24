import { NextRequest, NextResponse } from 'next/server';
import { leadSchema, formatPhoneForStorage } from '@/lib/validation';
import { getSupabaseServerClient } from '@/lib/supabase';
import { sendLeadNotificationEmail } from '@/lib/email';

export const runtime = 'nodejs';

// Minimum time (ms) a real human takes to fill the form. Bots that
// submit instantly are almost certainly automated.
const MIN_FILL_TIME_MS = 1500;

// Lightweight per-IP rate limit: blocks obvious scripted flooding
// without ever challenging a real visitor with a CAPTCHA. This is
// in-memory and best-effort — it resets on redeploy and isn't shared
// across serverless instances. For stricter protection at scale, swap
// in a durable store such as Upstash Redis.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (rateLimitHits.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  hits.push(now);
  rateLimitHits.set(ip, hits);
  return hits.length > RATE_LIMIT_MAX;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';

  if (isRateLimited(ip)) {
    // Generic message — never reveal that this was a rate-limit rejection.
    return NextResponse.json(
      { ok: false, error: 'Please try again in a few minutes.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request body.' },
      { status: 400 }
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message ?? 'Invalid submission.';
    return NextResponse.json({ ok: false, error: firstError }, { status: 400 });
  }

  const lead = parsed.data;

  // Honeypot: a filled hidden field means a bot.
  if (lead.company) {
    return NextResponse.json({ ok: true }); // Pretend success, drop silently.
  }

  // Minimum-fill-time spam check.
  if (lead.formRenderedAt && Date.now() - lead.formRenderedAt < MIN_FILL_TIME_MS) {
    return NextResponse.json({ ok: true }); // Pretend success, drop silently.
  }

  const formattedPhone = formatPhoneForStorage(lead.phone);
  const submittedAt = new Date();

  try {
    const supabase = getSupabaseServerClient();

    // Duplicate submission protection: same email within the last 5 minutes.
    const fiveMinutesAgo = new Date(submittedAt.getTime() - 5 * 60 * 1000).toISOString();
    const { data: recent } = await supabase
      .from('leads')
      .select('id')
      .eq('email', lead.email)
      .gte('created_at', fiveMinutesAgo)
      .limit(1);

    if (recent && recent.length > 0) {
      // Already captured — respond success without inserting again or
      // re-sending the notification email.
      return NextResponse.json({ ok: true });
    }

    const { error: insertError } = await supabase.from('leads').insert({
      full_name: lead.fullName,
      email: lead.email,
      phone: formattedPhone,
      source: 'TikTok',
      campaign: lead.campaign || null,
      utm_source: lead.utmSource || null,
      utm_medium: lead.utmMedium || null,
      utm_campaign: lead.utmCampaign || null,
      utm_content: lead.utmContent || null,
      utm_term: lead.utmTerm || null,
    });

    if (insertError) {
      console.error('Supabase insert failed:', insertError);
      return NextResponse.json(
        { ok: false, error: 'We could not save your information. Please try again.' },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error('Lead storage error:', err);
    return NextResponse.json(
      { ok: false, error: 'We could not save your information. Please try again.' },
      { status: 500 }
    );
  }

  // Email notification failures should never block the visitor's success state.
  try {
    await sendLeadNotificationEmail(
      { ...lead, phone: formattedPhone },
      submittedAt.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }) + ' PT'
    );
  } catch (err) {
    console.error('Email notification error:', err);
  }

  return NextResponse.json({ ok: true });
}
